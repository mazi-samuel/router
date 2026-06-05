package handlers

import (
	"context"
	"encoding/json"
	"math"
	"net/http"
	"strconv"

	"github.com/jackc/pgx/v5/pgxpool"
)

type StopHandler struct {
	db *pgxpool.Pool
}

func NewStopHandler(db *pgxpool.Pool) *StopHandler {
	return &StopHandler{db: db}
}

type Stop struct {
	ID      string  `json:"id"`
	Name    string  `json:"name"`
	Type    string  `json:"type"`
	Lat     float64 `json:"lat"`
	Lng     float64 `json:"lng"`
	Zone    string  `json:"zone,omitempty"`
	Address string  `json:"address,omitempty"`
}

// GetAll returns all active stops.
func (h *StopHandler) GetAll(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()

	rows, err := h.db.Query(ctx, `
		SELECT id, name, type, ST_Y(location) as lat, ST_X(location) as lng, COALESCE(zone, ''), COALESCE(address, '')
		FROM stops WHERE is_active = true ORDER BY name
	`)
	if err != nil {
		http.Error(w, "Failed to fetch stops", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var stops []Stop
	for rows.Next() {
		var s Stop
		if err := rows.Scan(&s.ID, &s.Name, &s.Type, &s.Lat, &s.Lng, &s.Zone, &s.Address); err != nil {
			continue
		}
		stops = append(stops, s)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"stops": stops})
}

// Search finds stops matching a query string.
func (h *StopHandler) Search(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	if query == "" {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "query parameter 'q' is required"})
		return
	}

	ctx := context.Background()
	rows, err := h.db.Query(ctx, `
		SELECT id, name, type, ST_Y(location) as lat, ST_X(location) as lng, COALESCE(zone, ''), COALESCE(address, '')
		FROM stops WHERE is_active = true AND name ILIKE '%' || $1 || '%' ORDER BY name LIMIT 10
	`, query)
	if err != nil {
		http.Error(w, "Search failed", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var stops []Stop
	for rows.Next() {
		var s Stop
		if err := rows.Scan(&s.ID, &s.Name, &s.Type, &s.Lat, &s.Lng, &s.Zone, &s.Address); err != nil {
			continue
		}
		stops = append(stops, s)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"stops": stops})
}

// Nearby returns stops within a radius (meters) of a given lat/lng using PostGIS.
func (h *StopHandler) Nearby(w http.ResponseWriter, r *http.Request) {
	latStr := r.URL.Query().Get("lat")
	lngStr := r.URL.Query().Get("lng")
	radiusStr := r.URL.Query().Get("radius")

	lat, err1 := strconv.ParseFloat(latStr, 64)
	lng, err2 := strconv.ParseFloat(lngStr, 64)
	radius, err3 := strconv.ParseFloat(radiusStr, 64)

	if err1 != nil || err2 != nil {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "lat and lng are required"})
		return
	}
	if err3 != nil || radius <= 0 {
		radius = 1000 // default 1km
	}

	ctx := context.Background()
	rows, err := h.db.Query(ctx, `
		SELECT id, name, type, ST_Y(location) as lat, ST_X(location) as lng,
			   COALESCE(zone, ''), COALESCE(address, ''),
			   ST_Distance(location::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography) as distance
		FROM stops
		WHERE is_active = true
		  AND ST_DWithin(location::geography, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, $3)
		ORDER BY distance
		LIMIT 10
	`, lat, lng, radius)
	if err != nil {
		http.Error(w, "Nearby search failed", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	type StopWithDistance struct {
		Stop
		Distance float64 `json:"distance_meters"`
	}
	var stops []StopWithDistance
	for rows.Next() {
		var s StopWithDistance
		if err := rows.Scan(&s.ID, &s.Name, &s.Type, &s.Lat, &s.Lng, &s.Zone, &s.Address, &s.Distance); err != nil {
			continue
		}
		s.Distance = math.Round(s.Distance)
		stops = append(stops, s)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"stops": stops})
}

func respondJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}
