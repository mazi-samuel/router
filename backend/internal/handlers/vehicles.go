package handlers

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"sync"

	"github.com/gorilla/websocket"
	"github.com/jackc/pgx/v5/pgxpool"
)

type VehicleHandler struct {
	db       *pgxpool.Pool
	upgrader websocket.Upgrader
	clients  map[*websocket.Conn]bool
	mu       sync.RWMutex
}

func NewVehicleHandler(db *pgxpool.Pool) *VehicleHandler {
	return &VehicleHandler{
		db: db,
		upgrader: websocket.Upgrader{
			CheckOrigin: func(r *http.Request) bool { return true },
		},
		clients: make(map[*websocket.Conn]bool),
	}
}

type LocationUpdate struct {
	VehicleID string  `json:"vehicle_id"`
	Lat       float64 `json:"lat"`
	Lng       float64 `json:"lng"`
	RouteID   string  `json:"route_id,omitempty"`
	Status    string  `json:"status,omitempty"`
}

// WebSocketHandler upgrades HTTP to WebSocket for real-time vehicle tracking.
// Drivers/buses connect and send their GPS coordinates.
// Commuter clients connect and receive live location broadcasts.
func (h *VehicleHandler) WebSocketHandler(w http.ResponseWriter, r *http.Request) {
	conn, err := h.upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Printf("WebSocket upgrade error: %v", err)
		return
	}

	h.mu.Lock()
	h.clients[conn] = true
	h.mu.Unlock()

	log.Printf("📡 New WebSocket client connected. Total: %d", len(h.clients))

	defer func() {
		h.mu.Lock()
		delete(h.clients, conn)
		h.mu.Unlock()
		conn.Close()
		log.Printf("📡 WebSocket client disconnected. Total: %d", len(h.clients))
	}()

	for {
		_, message, err := conn.ReadMessage()
		if err != nil {
			break
		}

		// Parse incoming location update from a driver's phone
		var update LocationUpdate
		if err := json.Unmarshal(message, &update); err != nil {
			continue
		}

		// Store in database
		ctx := context.Background()
		_, dbErr := h.db.Exec(ctx, `
			UPDATE vehicles SET current_location = ST_SetSRID(ST_MakePoint($1, $2), 4326), last_updated = NOW(), status = 'active'
			WHERE id = $3
		`, update.Lng, update.Lat, update.VehicleID)
		if dbErr != nil {
			log.Printf("Failed to update vehicle location: %v", dbErr)
		}

		// Broadcast to all connected clients (commuters watching the map)
		h.broadcast(message)
	}
}

// broadcast sends a message to all connected WebSocket clients.
func (h *VehicleHandler) broadcast(message []byte) {
	h.mu.RLock()
	defer h.mu.RUnlock()

	for client := range h.clients {
		if err := client.WriteMessage(websocket.TextMessage, message); err != nil {
			client.Close()
			delete(h.clients, client)
		}
	}
}

// GetActive returns all active vehicles, optionally filtered by route.
func (h *VehicleHandler) GetActive(w http.ResponseWriter, r *http.Request) {
	routeID := r.URL.Query().Get("route_id")
	ctx := context.Background()

	var query string
	var args []interface{}

	if routeID != "" {
		query = `
			SELECT v.id, v.vehicle_number, v.status, ST_Y(v.current_location) as lat, ST_X(v.current_location) as lng, v.route_id
			FROM vehicles v WHERE v.status = 'active' AND v.route_id = $1 AND v.current_location IS NOT NULL
		`
		args = append(args, routeID)
	} else {
		query = `
			SELECT v.id, v.vehicle_number, v.status, ST_Y(v.current_location) as lat, ST_X(v.current_location) as lng, COALESCE(v.route_id::text, '')
			FROM vehicles v WHERE v.status = 'active' AND v.current_location IS NOT NULL
		`
	}

	rows, err := h.db.Query(ctx, query, args...)
	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "failed to fetch vehicles"})
		return
	}
	defer rows.Close()

	type Vehicle struct {
		ID            string  `json:"id"`
		VehicleNumber string  `json:"vehicle_number"`
		Status        string  `json:"status"`
		Lat           float64 `json:"lat"`
		Lng           float64 `json:"lng"`
		RouteID       string  `json:"route_id,omitempty"`
	}

	var vehicles []Vehicle
	for rows.Next() {
		var v Vehicle
		if err := rows.Scan(&v.ID, &v.VehicleNumber, &v.Status, &v.Lat, &v.Lng, &v.RouteID); err != nil {
			continue
		}
		vehicles = append(vehicles, v)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"vehicles": vehicles})
}

// UpdateLocation receives GPS coordinates from a driver's phone via REST.
func (h *VehicleHandler) UpdateLocation(w http.ResponseWriter, r *http.Request) {
	var update LocationUpdate
	if err := json.NewDecoder(r.Body).Decode(&update); err != nil {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid request"})
		return
	}

	ctx := context.Background()
	_, err := h.db.Exec(ctx, `
		UPDATE vehicles SET current_location = ST_SetSRID(ST_MakePoint($1, $2), 4326), last_updated = NOW(), status = 'active'
		WHERE id = $3 OR driver_user_id = $3
	`, update.Lng, update.Lat, update.VehicleID)

	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "failed to update location"})
		return
	}

	// Broadcast the update to all WebSocket clients
	msg, _ := json.Marshal(update)
	h.broadcast(msg)

	respondJSON(w, http.StatusOK, map[string]string{"message": "location updated"})
}
