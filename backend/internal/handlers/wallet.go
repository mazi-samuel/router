package handlers

import (
	"context"
	"encoding/json"
	"net/http"

	"github.com/jackc/pgx/v5/pgxpool"
)

type WalletHandler struct {
	db *pgxpool.Pool
}

func NewWalletHandler(db *pgxpool.Pool) *WalletHandler {
	return &WalletHandler{db: db}
}

func (h *WalletHandler) GetBalance(w http.ResponseWriter, r *http.Request) {
	userID := r.Context().Value("user_id").(string)
	ctx := context.Background()

	// Calculate balance from transactions
	var balance float64
	err := h.db.QueryRow(ctx, `
		SELECT COALESCE(SUM(CASE WHEN type = 'topup' OR type = 'reward' THEN amount ELSE -amount END), 0)
		FROM wallet_transactions WHERE user_id = $1
	`, userID).Scan(&balance)

	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "failed to fetch balance"})
		return
	}

	// Monthly spending
	var monthlySpend float64
	h.db.QueryRow(ctx, `
		SELECT COALESCE(SUM(amount), 0) FROM wallet_transactions
		WHERE user_id = $1 AND type = 'fare' AND created_at >= date_trunc('month', NOW())
	`, userID).Scan(&monthlySpend)

	// Daily spending
	var dailySpend float64
	h.db.QueryRow(ctx, `
		SELECT COALESCE(SUM(amount), 0) FROM wallet_transactions
		WHERE user_id = $1 AND type = 'fare' AND created_at >= date_trunc('day', NOW())
	`, userID).Scan(&dailySpend)

	respondJSON(w, http.StatusOK, map[string]interface{}{
		"balance":       balance,
		"monthly_spend": monthlySpend,
		"daily_spend":   dailySpend,
	})
}

func (h *WalletHandler) GetHistory(w http.ResponseWriter, r *http.Request) {
	userID := r.Context().Value("user_id").(string)
	ctx := context.Background()

	rows, err := h.db.Query(ctx, `
		SELECT id, amount, type, COALESCE(description, ''), COALESCE(route_name, ''), COALESCE(transport_mode, ''), created_at
		FROM wallet_transactions WHERE user_id = $1
		ORDER BY created_at DESC LIMIT 50
	`, userID)
	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "failed to fetch history"})
		return
	}
	defer rows.Close()

	type Transaction struct {
		ID            string  `json:"id"`
		Amount        float64 `json:"amount"`
		Type          string  `json:"type"`
		Description   string  `json:"description"`
		RouteName     string  `json:"route_name"`
		TransportMode string  `json:"transport_mode"`
		CreatedAt     string  `json:"created_at"`
	}

	var txns []Transaction
	for rows.Next() {
		var t Transaction
		var createdAt interface{}
		if err := rows.Scan(&t.ID, &t.Amount, &t.Type, &t.Description, &t.RouteName, &t.TransportMode, &createdAt); err != nil {
			continue
		}
		txns = append(txns, t)
	}

	respondJSON(w, http.StatusOK, map[string]interface{}{"transactions": txns})
}

func (h *WalletHandler) TopUp(w http.ResponseWriter, r *http.Request) {
	userID := r.Context().Value("user_id").(string)

	var req struct {
		Amount float64 `json:"amount"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil || req.Amount <= 0 {
		respondJSON(w, http.StatusBadRequest, map[string]string{"error": "valid amount required"})
		return
	}

	ctx := context.Background()
	_, err := h.db.Exec(ctx, `
		INSERT INTO wallet_transactions (user_id, amount, type, description) VALUES ($1, $2, 'topup', 'Wallet top-up')
	`, userID, req.Amount)

	if err != nil {
		respondJSON(w, http.StatusInternalServerError, map[string]string{"error": "top-up failed"})
		return
	}

	respondJSON(w, http.StatusCreated, map[string]interface{}{
		"message": "Wallet topped up successfully",
		"amount":  req.Amount,
	})
}
