package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/lagos-transit/engine/internal/database"
)

// Lagos bus stops with real coordinates (sourced from OpenStreetMap + local knowledge)
var lagosStops = []struct {
	Name    string
	Type    string
	Lat     float64
	Lng     float64
	Zone    string
	Address string
}{
	// BRT Terminals & Major Stops
	{"Ikorodu Terminal", "BRT", 6.6194, 3.5105, "Ikorodu", "Ikorodu Garage Road"},
	{"Mile 12", "BRT", 6.5877, 3.3910, "Kosofe", "Ikorodu Road, Mile 12"},
	{"Ketu", "BRT", 6.5795, 3.3850, "Kosofe", "Ikorodu Road, Ketu"},
	{"Ojota Terminal", "BRT", 6.5729, 3.3790, "Ojota", "Ikorodu Road, Ojota"},
	{"Maryland", "BRT", 6.5669, 3.3648, "Maryland", "Ikorodu Road, Maryland"},
	{"Anthony Village", "BRT", 6.5621, 3.3715, "Anthony", "Ikorodu Road, Anthony"},
	{"Palmgrove", "BRT", 6.5450, 3.3740, "Palmgrove", "Ikorodu Road, Palmgrove"},
	{"Fadeyi", "BRT", 6.5200, 3.3750, "Fadeyi", "Ikorodu Road, Fadeyi"},
	{"Yaba", "BRT", 6.5095, 3.3711, "Yaba", "Herbert Macaulay Way, Yaba"},
	{"Sabo Yaba", "BRT", 6.5120, 3.3810, "Yaba", "Murtala Mohammed Way, Sabo"},
	{"Jibowu", "BRT", 6.5190, 3.3690, "Jibowu", "Ikorodu Road, Jibowu"},
	{"Oyingbo", "BRT", 6.4830, 3.3880, "Ebute Metta", "Otto-Oyingbo, Ebute Metta"},
	{"Iddo Terminal", "BRT", 6.4710, 3.3890, "Iddo", "Iddo Bus Terminal"},
	{"CMS Terminal", "BRT", 6.4488, 3.4075, "Lagos Island", "CMS Bus Terminal, TBS"},
	{"Obalende", "BRT", 6.4541, 3.4195, "Ikoyi", "Obalende Bus Stop"},
	{"Oshodi Terminal", "BRT", 6.5568, 3.3425, "Oshodi", "Oshodi BRT Terminal"},
	{"Berger", "BRT", 6.6130, 3.3395, "Ikeja", "Lagos-Ibadan Expressway, Berger"},
	{"Ikeja Along", "BRT", 6.6018, 3.3515, "Ikeja", "Mobolaji Bank Anthony Way"},

	// Danfo / Informal Routes
	{"Mushin", "Danfo", 6.5341, 3.3518, "Mushin", "Agege Motor Road, Mushin"},
	{"Surulere", "Danfo", 6.4969, 3.3517, "Surulere", "Adeniran Ogunsanya, Surulere"},
	{"Lawanson", "Danfo", 6.5080, 3.3470, "Surulere", "Lawanson Road"},
	{"Idi-Araba", "Danfo", 6.5120, 3.3560, "Surulere", "Idi-Araba, University Road"},
	{"Agege", "Danfo", 6.6190, 3.3270, "Agege", "Agege Motor Road"},
	{"Ogba", "Danfo", 6.6340, 3.3430, "Ikeja", "Ogba Bus Stop"},
	{"Iyana Ipaja", "Danfo", 6.6110, 3.2590, "Alimosho", "Lagos-Abeokuta Expressway"},
	{"Ojo", "Danfo", 6.4590, 3.1840, "Ojo", "Lagos-Badagry Expressway"},
	{"Festac Town", "Danfo", 6.4665, 3.2836, "Amuwo Odofin", "Festac Link Bridge Road"},
	{"Ajegunle", "Danfo", 6.4560, 3.3300, "Ajeromi", "Ajegunle Bus Stop"},
	{"Lekki Phase 1", "Danfo", 6.4474, 3.4742, "Eti-Osa", "Admiralty Way, Lekki Phase 1"},
	{"Ajah Bus Stop", "Danfo", 6.4669, 3.5729, "Eti-Osa", "Lekki-Epe Expressway, Ajah"},
	{"Sangotedo", "Danfo", 6.4640, 3.5990, "Eti-Osa", "Lekki-Epe Expressway"},
	{"Victoria Island", "Danfo", 6.4281, 3.4219, "Eti-Osa", "Ahmadu Bello Way, VI"},
	{"Iyana Oworo", "Danfo", 6.5430, 3.3930, "Kosofe", "Third Mainland Bridge, Oworo"},
	{"Egbeda", "Danfo", 6.5950, 3.2870, "Alimosho", "Egbeda Junction"},
	{"Ikotun", "Danfo", 6.5540, 3.2690, "Alimosho", "Ikotun-Idimu Road"},
	{"Bariga", "Danfo", 6.5320, 3.3870, "Bariga", "Bariga Bus Stop, Ilaje Road"},

	// Rail (Blue & Red Line)
	{"Marina Rail Station", "Rail", 6.4477, 3.4055, "Lagos Island", "Marina, Blue Line Terminal"},
	{"National Theatre Rail", "Rail", 6.4710, 3.3950, "Iganmu", "National Theatre Station"},
	{"Yaba Rail Station", "Rail", 6.5100, 3.3720, "Yaba", "Yaba Bus Stop, Blue Line"},
	{"Mushin Rail Station", "Rail", 6.5350, 3.3530, "Mushin", "Mushin, Blue Line"},
	{"Oshodi Rail Station", "Rail", 6.5570, 3.3430, "Oshodi", "Oshodi, Red Line Interchange"},
	{"Ikeja Rail Station", "Rail", 6.6000, 3.3500, "Ikeja", "Ikeja, Red Line"},
	{"Agbado Rail Station", "Rail", 6.6630, 3.3080, "Agbado", "Agbado, Red Line Terminal"},
	{"Mile 2 Rail Station", "Rail", 6.4530, 3.3210, "Amuwo Odofin", "Mile 2, Blue Line"},

	// Ferry / Jetty
	{"CMS Ferry Terminal", "Ferry", 6.4470, 3.4040, "Lagos Island", "CMS Jetty, Marina"},
	{"Ikorodu Ferry Jetty", "Ferry", 6.6150, 3.5060, "Ikorodu", "Ikorodu Jetty"},
	{"Mile 2 Ferry Jetty", "Ferry", 6.4510, 3.3190, "Amuwo Odofin", "Mile 2 Jetty"},
	{"Apapa Ferry Terminal", "Ferry", 6.4486, 3.3636, "Apapa", "Apapa Wharf Jetty"},
	{"Falomo Ferry Terminal", "Ferry", 6.4370, 3.4180, "Ikoyi", "Falomo Jetty, Ikoyi"},
	{"Ebute Ero Ferry Jetty", "Ferry", 6.4560, 3.3920, "Lagos Island", "Ebute Ero Jetty"},
	{"Badore Ferry Jetty", "Ferry", 6.4530, 3.5630, "Eti-Osa", "Badore Jetty, Ajah"},
	{"Lekki (Marwa) Jetty", "Ferry", 6.4350, 3.4610, "Eti-Osa", "Lekki Phase 1 Jetty"},

	// Keke (Tricycle) Major Hubs
	{"Ijora", "Keke", 6.4610, 3.3640, "Apapa", "Ijora Causeway"},
	{"Costain", "Keke", 6.4700, 3.3730, "Lagos Mainland", "Costain Bus Stop"},
	{"Bode Thomas", "Keke", 6.4920, 3.3620, "Surulere", "Bode Thomas Street"},
	{"Allen Avenue", "Keke", 6.6010, 3.3570, "Ikeja", "Allen Avenue, Ikeja"},
	{"Computer Village", "Keke", 6.6040, 3.3480, "Ikeja", "Computer Village, Ikeja"},
}

// Predefined routes connecting stops
var lagosRoutes = []struct {
	Name          string
	TransportMode string
	BaseFare      float64
	RatePerKm     float64
	StopNames     []string
}{
	{
		Name: "BRT: Ikorodu - CMS", TransportMode: "BRT", BaseFare: 100, RatePerKm: 40,
		StopNames: []string{"Ikorodu Terminal", "Mile 12", "Ketu", "Ojota Terminal", "Maryland", "Anthony Village", "Palmgrove", "Fadeyi", "Yaba", "Oyingbo", "Iddo Terminal", "CMS Terminal"},
	},
	{
		Name: "BRT: Oshodi - Obalende", TransportMode: "BRT", BaseFare: 100, RatePerKm: 40,
		StopNames: []string{"Oshodi Terminal", "Mushin", "Yaba", "Oyingbo", "Iddo Terminal", "CMS Terminal", "Obalende"},
	},
	{
		Name: "Rail Blue Line: Marina - Mile 2", TransportMode: "Rail", BaseFare: 200, RatePerKm: 30,
		StopNames: []string{"Marina Rail Station", "National Theatre Rail", "Mile 2 Rail Station"},
	},
	{
		Name: "Rail Red Line: Ikeja - Agbado", TransportMode: "Rail", BaseFare: 200, RatePerKm: 30,
		StopNames: []string{"Ikeja Rail Station", "Oshodi Rail Station", "Agbado Rail Station"},
	},
	{
		Name: "Ferry: CMS - Ikorodu", TransportMode: "Ferry", BaseFare: 800, RatePerKm: 20,
		StopNames: []string{"CMS Ferry Terminal", "Falomo Ferry Terminal", "Ikorodu Ferry Jetty"},
	},
	{
		Name: "Danfo: Yaba - Lekki", TransportMode: "Danfo", BaseFare: 100, RatePerKm: 60,
		StopNames: []string{"Yaba", "Iyana Oworo", "Obalende", "Victoria Island", "Lekki Phase 1", "Ajah Bus Stop"},
	},
}

func main() {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "postgres://postgres:postgres@localhost:5432/lagos_transit?sslmode=disable"
	}

	db, err := database.Connect(dbURL)
	if err != nil {
		log.Fatalf("Failed to connect: %v", err)
	}
	defer db.Close()

	// Run migrations first
	if err := database.RunMigrations(db); err != nil {
		log.Fatalf("Migrations failed: %v", err)
	}

	ctx := context.Background()

	// Clear existing data for clean seed
	db.Exec(ctx, "DELETE FROM route_stops")
	db.Exec(ctx, "DELETE FROM routes")
	db.Exec(ctx, "DELETE FROM stops")

	log.Println("🌱 Seeding Lagos bus stops...")

	// Insert all stops
	stopIDs := make(map[string]string) // name -> id
	for _, stop := range lagosStops {
		var id string
		err := db.QueryRow(ctx, `
			INSERT INTO stops (name, type, location, zone, address)
			VALUES ($1, $2, ST_SetSRID(ST_MakePoint($4, $3), 4326), $5, $6)
			RETURNING id
		`, stop.Name, stop.Type, stop.Lat, stop.Lng, stop.Zone, stop.Address).Scan(&id)

		if err != nil {
			log.Printf("  ❌ Failed to insert stop %s: %v", stop.Name, err)
			continue
		}
		stopIDs[stop.Name] = id
		log.Printf("  ✅ %s (%s) — [%.4f, %.4f]", stop.Name, stop.Type, stop.Lat, stop.Lng)
	}
	log.Printf("📍 Inserted %d stops\n", len(stopIDs))

	// Insert routes and link stops
	log.Println("\n🚌 Seeding transit routes...")
	for _, route := range lagosRoutes {
		var routeID string
		err := db.QueryRow(ctx, `
			INSERT INTO routes (name, transport_mode, base_fare, rate_per_km)
			VALUES ($1, $2, $3, $4) RETURNING id
		`, route.Name, route.TransportMode, route.BaseFare, route.RatePerKm).Scan(&routeID)

		if err != nil {
			log.Printf("  ❌ Failed to insert route %s: %v", route.Name, err)
			continue
		}

		for seq, stopName := range route.StopNames {
			stopID, ok := stopIDs[stopName]
			if !ok {
				log.Printf("    ⚠️  Stop '%s' not found for route %s", stopName, route.Name)
				continue
			}
			db.Exec(ctx, `
				INSERT INTO route_stops (route_id, stop_id, stop_sequence, distance_from_start_meters)
				VALUES ($1, $2, $3, $4)
			`, routeID, stopID, seq+1, seq*2000) // Approximate 2km between stops
		}
		log.Printf("  ✅ %s (%d stops)", route.Name, len(route.StopNames))
	}

	// Seed default rewards
	log.Println("\n🎁 Seeding rewards marketplace...")
	rewards := []struct{ name, desc, cat, img string; pts int }{
		{"₦1,000 BRT Credit", "Valid for all blue BRT routes across Lagos State.", "transport", "brt", 5000},
		{"10% off Chowdeck", "Save on your next meal delivery.", "lifestyle", "food", 2000},
		{"Priority Ferry Boarding", "Skip the queue at CMS and Ikorodu Jetties.", "transport", "ferry", 8000},
		{"VIP Lounge Access", "One day access to Transit Hub VIP lounges.", "lifestyle", "vip", 15000},
	}
	for _, r := range rewards {
		db.Exec(ctx, `INSERT INTO rewards (name, description, points_cost, category, image_key) VALUES ($1, $2, $3, $4, $5)`,
			r.name, r.desc, r.pts, r.cat, r.img)
		log.Printf("  ✅ %s (%d pts)", r.name, r.pts)
	}

	log.Println("\n✅ Seeding complete! Lagos Transit database is ready.")
	log.Printf("   Total Stops: %d", len(stopIDs))
	log.Printf("   Total Routes: %d", len(lagosRoutes))
	log.Printf("   Total Rewards: %d", len(rewards))

	// Also try to fetch from OpenStreetMap Overpass API (optional, for enrichment)
	fetchOSMStops(db)
}

// fetchOSMStops queries OpenStreetMap Overpass API for additional bus stops in Lagos
func fetchOSMStops(db *pgxpool.Pool) {
	log.Println("\n🌍 Fetching additional stops from OpenStreetMap...")

	query := `[out:json][timeout:25];
	(
	  node["highway"="bus_stop"](6.35,3.05,6.75,3.65);
	  node["public_transport"="stop_position"](6.35,3.05,6.75,3.65);
	);
	out body;`

	resp, err := http.Post("https://overpass-api.de/api/interpreter", "application/x-www-form-urlencoded",
		strings.NewReader("data="+query))
	if err != nil {
		log.Printf("  ⚠️  Could not reach Overpass API: %v", err)
		return
	}
	defer resp.Body.Close()

	var result struct {
		Elements []struct {
			ID   int64              `json:"id"`
			Lat  float64            `json:"lat"`
			Lon  float64            `json:"lon"`
			Tags map[string]string  `json:"tags"`
		} `json:"elements"`
	}

	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		log.Printf("  ⚠️  Failed to parse OSM data: %v", err)
		return
	}

	ctx := context.Background()
	inserted := 0
	for _, el := range result.Elements {
		name := el.Tags["name"]
		if name == "" {
			name = fmt.Sprintf("OSM Stop #%d", el.ID)
		}

		// Check if stop already exists nearby (within 100m)
		var exists bool
		db.QueryRow(ctx, `
			SELECT EXISTS(
				SELECT 1 FROM stops WHERE ST_DWithin(location::geography, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, 100)
			)
		`, el.Lon, el.Lat).Scan(&exists)

		if exists {
			continue
		}

		_, err := db.Exec(ctx, `
			INSERT INTO stops (name, type, location, zone, address)
			VALUES ($1, 'Danfo', ST_SetSRID(ST_MakePoint($3, $2), 4326), 'OSM', $4)
		`, name, el.Lat, el.Lon, el.Tags["description"])

		if err == nil {
			inserted++
		}
	}

	log.Printf("  ✅ Added %d new stops from OpenStreetMap (out of %d found)", inserted, len(result.Elements))
}
