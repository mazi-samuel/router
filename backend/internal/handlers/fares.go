package handlers

import (
	"context"
	"encoding/json"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/jackc/pgx/v5/pgxpool"
)

type FareHandler struct {
	db *pgxpool.Pool
}

func NewFareHandler(db *pgxpool.Pool) *FareHandler {
	return &FareHandler{db: db}
}

type FareReportRequest struct {
	FromStopID    string  `json:"from_stop_id"`
	ToStopID      string  `json:"to_stop_id"`
	TransportMode string  `json:"transport_mode"`
	ReportedFare  float64 `json:"reported_fare"`
	IsPeak        bool    `json:"is_peak"`
	IsRaining     bool    `json:"is_raining"`
	Notes         string  `json:"notes"`
}

// Estimate returns the estimated fare for a route.
func (h *FareHandler) Estimate(w http.ResponseWriter, r *http.Request) {
	routeID := mux.Vars(r)["routeId"]
	ctx := context.Background()

	var baseFare, ratePerKm float64
	err := h.db.QueryRow(ctx, `SELECT base_fare, rate_per_km FROM routes WHERE id = $1`, routeID).Scan(&baseFare, &ratePerKm)
	if err != nil {
		respondJSON(w, http.StatusNotFound, map[string]string{"error": "route not found"})
		return
	}

	// Get total distance of route
	var totalDistance float64
	h.db.QueryRow(ctx, `SELECT COALESCE(MAX(distance_from_start_meters), 0) FROM route_stops WHERE route_id = $1`, routeID).Scan(&totalDistance)

	distKm := totalDistance / 1000
	estimatedFare := baseFare + (distKm * ratePerKm)

	respondJSON(w, http.StatusOK, map[string]interface{}{
		"route_id":      routeID,
		"estimated_fare": estimatedFare,
		"distance_km":    distKm,
		"base_fare":      baseFare,
		"rate_per_km":    ratePerKm,
	})
}

// Report allows a user to submit a crowdsourced fare report.
func (h *FareHandler) Report(w http.ResponseWriter, r *http.Request) {
	var req FareReportRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request body"})
		return
	}

	if req.ReportedFare <= 0 {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "fare must be greater than 0"})
		return
	}

	ctx := context.Background()

	// Insert the fare report
	var reportID string
	err := h.db.QueryRow(ctx, `
		INSERT INTO fare_reports (from_stop_id, to_stop_id, transport_mode, reported_fare, is_peak, is_raining, notes)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id
	`, req.FromStopID, req.ToStopID, req.TransportMode, req.ReportedFare, req.IsPeak, req.IsRaining, req.Notes).Scan(&reportID)

	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "failed to submit report"})
		return
	}

	respondJSON(w, http.StatusCreated, map[string]interface{}{
		"id":           reportID,
		"message":      "Fare report submitted successfully. Thank you for helping improve transit pricing!",
		"points_earned": 50,
	})
}

// GetTrends returns aggregated fare trend data.
func (h *FareHandler) GetTrends(w http.ResponseWriter, r *http.Request) {
	ctx := context.Background()

	rows, err := h.db.Query(ctx, `
		SELECT transport_mode, 
			   ROUND(AVG(reported_fare)::numeric, 0) as avg_fare, 
			   COUNT(*) as report_count,
			   ROUND(MIN(reported_fare)::numeric, 0) as min_fare,
			   ROUND(MAX(reported_fare)::numeric, 0) as max_fare
		FROM fare_reports 
		WHERE created_at > NOW() - INTERVAL '30 days'
		GROUP BY transport_mode
		ORDER BY report_count DESC
	`)
	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "failed to fetch trends"})
		return
	}
	defer rows.Close()

	type FareTrend struct {
		Mode        string  `json:"mode"`
		AvgFare     float64 `json:"avg_fare"`
		ReportCount int     `json:"report_count"`
		MinFare     float64 `json:"min_fare"`
		MaxFare     float64 `json:"max_fare"`
	}

	var trends []FareTrend
	for rows.Next() {
		var t FareTrend
		if err := rows.Scan(&t.Mode, &t.AvgFare, &t.ReportCount, &t.MinFare, &t.MaxFare); err != nil {
			continue
		}
		trends = append(trends, t)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"trends": trends})
}
