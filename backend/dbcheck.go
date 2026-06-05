package main

import (
	"context"
	"log"

	"github.com/jackc/pgx/v5"
)

func main() {
	ctx := context.Background()

	// 1. Connect to default postgres DB
	conn, err := pgx.Connect(ctx, "postgres://postgres:postgres@localhost:5432/postgres?sslmode=disable")
	if err != nil {
		log.Fatalf("Unable to connect to default database: %v", err)
	}
	defer conn.Close(ctx)

	// Check if lagos_transit DB exists
	var exists bool
	err = conn.QueryRow(ctx, "SELECT EXISTS(SELECT 1 FROM pg_database WHERE datname = 'lagos_transit')").Scan(&exists)
	if err != nil {
		log.Fatalf("Error checking if database exists: %v", err)
	}

	if !exists {
		log.Println("Creating lagos_transit database...")
		_, err = conn.Exec(ctx, "CREATE DATABASE lagos_transit")
		if err != nil {
			log.Fatalf("Failed to create database: %v", err)
		}
		log.Println("Database lagos_transit created successfully")
	} else {
		log.Println("Database lagos_transit already exists")
	}

	// 2. Connect to lagos_transit DB
	connTransit, err := pgx.Connect(ctx, "postgres://postgres:postgres@localhost:5432/lagos_transit?sslmode=disable")
	if err != nil {
		log.Fatalf("Unable to connect to lagos_transit database: %v", err)
	}
	defer connTransit.Close(ctx)

	// 3. Try to enable postgis
	log.Println("Enabling PostGIS extension...")
	_, err = connTransit.Exec(ctx, "CREATE EXTENSION IF NOT EXISTS postgis")
	if err != nil {
		log.Fatalf("Failed to create postgis extension: %v", err)
	}
	log.Println("✅ PostGIS extension enabled successfully on local PostgreSQL!")
}
