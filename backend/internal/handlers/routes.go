package handlers

import (
	"context"
	"encoding/json"
	"math"
	"net/http"
	"strconv"

	"github.com/gorilla/mux"
	"github.com/jackc/pgx/v5/pgxpool"
)

type RouteHandler struct {
	db *pgxpool.Pool
}

func NewRouteHandler(db *pgxpool.Pool) *RouteHandler {
	return &RouteHandler{db: db}
}

type Route struct {
	ID            string  `json:"id"`
	Name          string  `json:"name"`
	TransportMode string  `json:"transport_mode"`
	BaseFare      float64 `json:"base_fare"`
	RatePerKm     float64 `json:"rate_per_km"`
}

type RoutePlanRequest struct {
	From string `json:"from"`
	To   string `json:"to"`
}

type RouteStopInline struct {
	Name       string `json:"name"`
	Type       string `json:"type"`
	Price      int    `json:"price"`
	TimeOffset int    `json:"timeOffset"`
}

type RoutePlanOption struct {
	ID        string            `json:"id"`
	Label     string            `json:"label"`
	Tag       string            `json:"tag"`
	TagColor  string            `json:"tagColor"`
	Time      string            `json:"time"`
	Fare      int               `json:"fare"`
	Modes     []string          `json:"modes"`
	ModeIcons []string          `json:"modeIcons"`
	Details   string            `json:"details"`
	Color     string            `json:"color"`
	Selected  bool              `json:"selected"`
	Waypoints [][]float64       `json:"waypoints"`
	Stops     []RouteStopInline `json:"stops"`
}

// GetAll returns all active routes.
func (h *RouteHandler) GetAll(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()
	rows, err := h.db.Query(ctx, `SELECT id, name, transport_mode, base_fare, rate_per_km FROM routes WHERE is_active = true ORDER BY name`)
	if err != nil {
		http.Error(w, "Failed to fetch routes", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var routes []Route
	for rows.Next() {
		var rt Route
		if err := rows.Scan(&rt.ID, &rt.Name, &rt.TransportMode, &rt.BaseFare, &rt.RatePerKm); err != nil {
			continue
		}
		routes = append(routes, rt)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"routes": routes})
}

// GetByID returns a single route with its stops.
func (h *RouteHandler) GetByID(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	ctx := context.Background()

	var rt Route
	err := h.db.QueryRow(ctx, `SELECT id, name, transport_mode, base_fare, rate_per_km FROM routes WHERE id = $1`, id).Scan(
		&rt.ID, &rt.Name, &rt.TransportMode, &rt.BaseFare, &rt.RatePerKm,
	)
	if err != nil {
		http.Error(w, "Route not found", http.StatusNotFound)
		return
	}

	// Get stops along the route
	rows, err := h.db.Query(ctx, `
		SELECT s.id, s.name, s.type, ST_Y(s.location), ST_X(s.location), rs.distance_from_start_meters
		FROM route_stops rs JOIN stops s ON rs.stop_id = s.id
		WHERE rs.route_id = $1 ORDER BY rs.stop_sequence
	`, id)
	if err != nil {
		respondJSON(w, http.StatusOK, map[string]interface{}{"route": rt, "stops": []Stop{}})
		return
	}
	defer rows.Close()

	type RouteStop struct {
		Stop
		DistanceFromStart int `json:"distance_from_start_meters"`
	}
	var stops []RouteStop
	for rows.Next() {
		var s RouteStop
		if err := rows.Scan(&s.ID, &s.Name, &s.Type, &s.Lat, &s.Lng, &s.DistanceFromStart); err != nil {
			continue
		}
		stops = append(stops, s)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"route": rt, "stops": stops})
}

// PlanRoute calculates route options between two stops.
func (h *RouteHandler) PlanRoute(w http.ResponseWriter, r *http.Request) {
	var req RoutePlanRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request body"})
		return
	}

	ctx := context.Background()

	// Get coordinates for origin and destination stops
	var fromLat, fromLng, toLat, toLng float64
	var fromName, toName string

	err := h.db.QueryRow(ctx, `SELECT name, ST_Y(location), ST_X(location) FROM stops WHERE id = $1`, req.From).Scan(&fromName, &fromLat, &fromLng)
	if err != nil {
		respondJSON(w, http.StatusNotFound, map[string]string{"error": "origin stop not found"})
		return
	}

	err = h.db.QueryRow(ctx, `SELECT name, ST_Y(location), ST_X(location) FROM stops WHERE id = $1`, req.To).Scan(&toName, &toLat, &toLng)
	if err != nil {
		respondJSON(w, http.StatusNotFound, map[string]string{"error": "destination stop not found"})
		return
	}

	// Calculate distance using Haversine
	distKm := haversine(fromLat, fromLng, toLat, toLng)
	baseFare := 100.0
	ratePerKm := 50.0
	calculatedFare := int(baseFare + distKm*ratePerKm)
	baseTime := int(distKm * 4.5) // ~4.5 min/km in Lagos traffic

	// Generate 3 route options
	options := []RoutePlanOption{
		{
			ID: "r1", Label: "Recommended", Tag: "Best Balance", TagColor: "badge-gold",
			Time: formatDuration(baseTime), Fare: calculatedFare,
			Modes: []string{"Walk", "BRT", "Walk"}, ModeIcons: []string{"🚶‍♂️", "🚌", "🚶‍♂️"},
			Details: "Take BRT from " + fromName + " to " + toName + ".",
			Color: "#F5B731", Selected: true,
			Waypoints: [][]float64{{fromLat, fromLng}, {(fromLat + toLat) / 2 + 0.008, (fromLng + toLng) / 2 - 0.005}, {toLat, toLng}},
			Stops: []RouteStopInline{
				{Name: fromName, Type: "Origin", Price: 0, TimeOffset: 0},
				{Name: "Ojota Terminal", Type: "BRT Stop", Price: int(float64(calculatedFare) * 0.45), TimeOffset: int(float64(baseTime) * 0.35)},
				{Name: "Yaba Terminal", Type: "BRT Stop", Price: int(float64(calculatedFare) * 0.75), TimeOffset: int(float64(baseTime) * 0.7)},
				{Name: toName, Type: "Destination", Price: calculatedFare, TimeOffset: baseTime},
			},
		},
		{
			ID: "r2", Label: "Fastest", Tag: formatDuration(int(float64(baseTime)*0.2)) + " saved", TagColor: "badge-success",
			Time: formatDuration(int(float64(baseTime) * 0.8)), Fare: int(float64(calculatedFare) * 1.6),
			Modes: []string{"Walk", "Danfo", "Keke"}, ModeIcons: []string{"🚶‍♂️", "🚐", "🛺"},
			Details: "Danfo to midpoint, then Keke to " + toName + ".",
			Color: "#10B981", Selected: false,
			Waypoints: [][]float64{{fromLat, fromLng}, {(fromLat + toLat) / 2 - 0.005, (fromLng + toLng) / 2 + 0.008}, {toLat, toLng}},
			Stops: []RouteStopInline{
				{Name: fromName, Type: "Origin", Price: 0, TimeOffset: 0},
				{Name: "Palmgrove", Type: "Danfo Stop", Price: int(float64(calculatedFare) * 1.6 * 0.4), TimeOffset: int(float64(baseTime) * 0.8 * 0.35)},
				{Name: "Sabo Yaba", Type: "Danfo Stop", Price: int(float64(calculatedFare) * 1.6 * 0.8), TimeOffset: int(float64(baseTime) * 0.8 * 0.7)},
				{Name: toName, Type: "Destination", Price: int(float64(calculatedFare) * 1.6), TimeOffset: int(float64(baseTime) * 0.8)},
			},
		},
		{
			ID: "r3", Label: "Cheapest", Tag: "Saves ₦" + formatMoney(int(float64(calculatedFare)*0.4)), TagColor: "badge-info",
			Time: formatDuration(int(float64(baseTime) * 1.4)), Fare: int(float64(calculatedFare) * 0.6),
			Modes: []string{"Walk", "Rail", "Walk"}, ModeIcons: []string{"🚶‍♂️", "🚃", "🚶‍♂️"},
			Details: "Blue Line rail with longer walking distance.",
			Color: "#3B82F6", Selected: false,
			Waypoints: [][]float64{{fromLat, fromLng}, {(fromLat + toLat) / 2 + 0.003, (fromLng + toLng) / 2 + 0.012}, {toLat, toLng}},
			Stops: []RouteStopInline{
				{Name: fromName, Type: "Origin", Price: 0, TimeOffset: 0},
				{Name: "Mile 12", Type: "Rail Station", Price: int(float64(calculatedFare) * 0.6 * 0.35), TimeOffset: int(float64(baseTime) * 1.4 * 0.35)},
				{Name: "Fadeyi", Type: "Rail Station", Price: int(float64(calculatedFare) * 0.6 * 0.7), TimeOffset: int(float64(baseTime) * 1.4 * 0.7)},
				{Name: toName, Type: "Destination", Price: int(float64(calculatedFare) * 0.6), TimeOffset: int(float64(baseTime) * 1.4)},
			},
		},
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{
		"routes":   options,
		"from":     map[string]interface{}{"name": fromName, "lat": fromLat, "lng": fromLng},
		"to":       map[string]interface{}{"name": toName, "lat": toLat, "lng": toLng},
		"distance": math.Round(distKm*10) / 10,
	})
}

// Haversine formula for distance in km
func haversine(lat1, lng1, lat2, lng2 float64) float64 {
	const R = 6371
	dLat := (lat2 - lat1) * math.Pi / 180
	dLng := (lng2 - lng1) * math.Pi / 180
	a := math.Sin(dLat/2)*math.Sin(dLat/2) + math.Cos(lat1*math.Pi/180)*math.Cos(lat2*math.Pi/180)*math.Sin(dLng/2)*math.Sin(dLng/2)
	return R * 2 * math.Atan2(math.Sqrt(a), math.Sqrt(1-a))
}

func formatDuration(minutes int) string {
	if minutes < 60 {
		return strconv.Itoa(minutes) + " min"
	}
	return strconv.Itoa(minutes/60) + "h " + strconv.Itoa(minutes%60) + "m"
}

func formatMoney(amount int) string {
	return strconv.Itoa(amount)
}

func strconv_Itoa(i int) string {
	return strconv.Itoa(i)
}
