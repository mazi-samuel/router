package database

import (
	"context"
	"fmt"
	"log"

	"github.com/jackc/pgx/v5/pgxpool"
)

// Connect establishes a connection pool to PostgreSQL with PostGIS.
func Connect(databaseURL string) (*pgxpool.Pool, error) {
	config, err := pgxpool.ParseConfig(databaseURL)
	if err != nil {
		return nil, fmt.Errorf("unable to parse database URL: %w", err)
	}

	config.MaxConns = 20
	config.MinConns = 5

	pool, err := pgxpool.NewWithConfig(context.Background(), config)
	if err != nil {
		return nil, fmt.Errorf("unable to connect to database: %w", err)
	}

	// Verify connection
	if err := pool.Ping(context.Background()); err != nil {
		return nil, fmt.Errorf("unable to ping database: %w", err)
	}

	return pool, nil
}

// RunMigrations creates all required tables if they don't exist.
func RunMigrations(db *pgxpool.Pool) error {
	ctx := context.Background()

	migrations := []string{
		// Enable PostGIS extension
		`CREATE EXTENSION IF NOT EXISTS postgis;`,

		// Users table
		`CREATE TABLE IF NOT EXISTS users (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			name VARCHAR(255) NOT NULL,
			email VARCHAR(255) UNIQUE NOT NULL,
			password_hash VARCHAR(255) NOT NULL,
			role VARCHAR(50) DEFAULT 'commuter',
			tier VARCHAR(50) DEFAULT 'Bronze',
			points INTEGER DEFAULT 0,
			avatar_url TEXT,
			created_at TIMESTAMP DEFAULT NOW(),
			updated_at TIMESTAMP DEFAULT NOW()
		);`,

		// Stops — bus stops, terminals, jetties
		`CREATE TABLE IF NOT EXISTS stops (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			name VARCHAR(255) NOT NULL,
			type VARCHAR(50) NOT NULL, -- BRT, Danfo, Rail, Ferry, Keke
			location GEOMETRY(Point, 4326) NOT NULL,
			zone VARCHAR(50),
			address TEXT,
			is_active BOOLEAN DEFAULT true,
			created_at TIMESTAMP DEFAULT NOW()
		);`,

		// Create spatial index on stops
		`CREATE INDEX IF NOT EXISTS idx_stops_location ON stops USING GIST (location);`,

		// Routes
		`CREATE TABLE IF NOT EXISTS routes (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			name VARCHAR(255) NOT NULL,
			transport_mode VARCHAR(50) NOT NULL,
			base_fare DECIMAL(10, 2) DEFAULT 0,
			rate_per_km DECIMAL(10, 2) DEFAULT 50,
			is_active BOOLEAN DEFAULT true,
			created_at TIMESTAMP DEFAULT NOW()
		);`,

		// Route-Stop mapping (ordered stops along a route)
		`CREATE TABLE IF NOT EXISTS route_stops (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			route_id UUID REFERENCES routes(id) ON DELETE CASCADE,
			stop_id UUID REFERENCES stops(id) ON DELETE CASCADE,
			stop_sequence INTEGER NOT NULL,
			distance_from_start_meters INTEGER DEFAULT 0
		);`,

		// Vehicles (buses, ferries, trains)
		`CREATE TABLE IF NOT EXISTS vehicles (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			route_id UUID REFERENCES routes(id),
			driver_user_id UUID REFERENCES users(id),
			vehicle_number VARCHAR(50),
			current_location GEOMETRY(Point, 4326),
			status VARCHAR(50) DEFAULT 'inactive', -- active, inactive, maintenance
			last_updated TIMESTAMP DEFAULT NOW()
		);`,

		// Create spatial index on vehicles
		`CREATE INDEX IF NOT EXISTS idx_vehicles_location ON vehicles USING GIST (current_location);`,

		// Fare reports (crowdsourced)
		`CREATE TABLE IF NOT EXISTS fare_reports (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			user_id UUID REFERENCES users(id),
			from_stop_id UUID REFERENCES stops(id),
			to_stop_id UUID REFERENCES stops(id),
			transport_mode VARCHAR(50),
			reported_fare DECIMAL(10, 2),
			is_peak BOOLEAN DEFAULT false,
			is_raining BOOLEAN DEFAULT false,
			notes TEXT,
			verified BOOLEAN DEFAULT false,
			created_at TIMESTAMP DEFAULT NOW()
		);`,

		// Wallet / Transactions
		`CREATE TABLE IF NOT EXISTS wallet_transactions (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			user_id UUID REFERENCES users(id),
			amount DECIMAL(10, 2),
			type VARCHAR(50), -- topup, fare, reward
			description TEXT,
			route_name VARCHAR(255),
			transport_mode VARCHAR(50),
			created_at TIMESTAMP DEFAULT NOW()
		);`,

		// Rewards
		`CREATE TABLE IF NOT EXISTS rewards (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			name VARCHAR(255),
			description TEXT,
			points_cost INTEGER,
			category VARCHAR(50),
			image_key VARCHAR(50),
			is_active BOOLEAN DEFAULT true,
			created_at TIMESTAMP DEFAULT NOW()
		);`,

		// Redemptions
		`CREATE TABLE IF NOT EXISTS redemptions (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			user_id UUID REFERENCES users(id),
			reward_id UUID REFERENCES rewards(id),
			points_used INTEGER,
			code VARCHAR(50),
			status VARCHAR(50) DEFAULT 'Active', -- Active, Claimed, Expired
			created_at TIMESTAMP DEFAULT NOW()
		);`,
	}

	for i, migration := range migrations {
		if _, err := db.Exec(ctx, migration); err != nil {
			return fmt.Errorf("migration %d failed: %w", i+1, err)
		}
	}

	log.Println("✅ All database migrations completed")
	return nil
}
