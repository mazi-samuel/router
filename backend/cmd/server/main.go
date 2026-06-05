package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gorilla/mux"
	"github.com/rs/cors"

	"github.com/lagos-transit/engine/internal/database"
	"github.com/lagos-transit/engine/internal/handlers"
	"github.com/lagos-transit/engine/internal/middleware"
)

func main() {
	// Database connection
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "postgres://postgres:postgres@localhost:5432/lagos_transit?sslmode=disable"
	}

	db, err := database.Connect(dbURL)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer db.Close()

	// Run migrations
	if err := database.RunMigrations(db); err != nil {
		log.Fatalf("Failed to run migrations: %v", err)
	}

	log.Println("✅ Database connected and migrations applied")

	// Router
	r := mux.NewRouter()
	api := r.PathPrefix("/api/v1").Subrouter()

	// Handlers
	stopHandler := handlers.NewStopHandler(db)
	routeHandler := handlers.NewRouteHandler(db)
	fareHandler := handlers.NewFareHandler(db)
	authHandler := handlers.NewAuthHandler(db)
	vehicleHandler := handlers.NewVehicleHandler(db)
	walletHandler := handlers.NewWalletHandler(db)

	// Public routes
	api.HandleFunc("/auth/login", authHandler.Login).Methods("POST")
	api.HandleFunc("/auth/register", authHandler.Register).Methods("POST")

	// Stops
	api.HandleFunc("/stops", stopHandler.GetAll).Methods("GET")
	api.HandleFunc("/stops/search", stopHandler.Search).Methods("GET")
	api.HandleFunc("/stops/nearby", stopHandler.Nearby).Methods("GET")

	// Routes
	api.HandleFunc("/routes", routeHandler.GetAll).Methods("GET")
	api.HandleFunc("/routes/{id}", routeHandler.GetByID).Methods("GET")
	api.HandleFunc("/routes/plan", routeHandler.PlanRoute).Methods("POST")

	// Fares
	api.HandleFunc("/fares/estimate/{routeId}", fareHandler.Estimate).Methods("GET")
	api.HandleFunc("/fares/report", fareHandler.Report).Methods("POST")
	api.HandleFunc("/fares/trends", fareHandler.GetTrends).Methods("GET")

	// Protected routes (require JWT)
	protected := api.PathPrefix("").Subrouter()
	protected.Use(middleware.AuthMiddleware)

	protected.HandleFunc("/auth/me", authHandler.Me).Methods("GET")
	protected.HandleFunc("/wallet", walletHandler.GetBalance).Methods("GET")
	protected.HandleFunc("/wallet/history", walletHandler.GetHistory).Methods("GET")
	protected.HandleFunc("/wallet/topup", walletHandler.TopUp).Methods("POST")

	// Vehicles (WebSocket for live tracking)
	api.HandleFunc("/vehicles/ws", vehicleHandler.WebSocketHandler)
	api.HandleFunc("/vehicles/active", vehicleHandler.GetActive).Methods("GET")
	protected.HandleFunc("/vehicles/location", vehicleHandler.UpdateLocation).Methods("POST")

	// CORS — allow React frontend
	c := cors.New(cors.Options{
		AllowOriginFunc:  func(origin string) bool { return true },
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Authorization", "Content-Type"},
		AllowCredentials: true,
	})

	// Server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8081"
	}

	srv := &http.Server{
		Addr:         ":" + port,
		Handler:      c.Handler(r),
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	// Graceful shutdown
	go func() {
		log.Printf("🚀 Lagos Transit Engine running on http://localhost:%s", port)
		log.Printf("📡 API available at http://localhost:%s/api/v1", port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server error: %v", err)
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Println("Shutting down server...")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}
	log.Println("Server exited")
}
