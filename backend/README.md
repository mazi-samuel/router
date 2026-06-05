# Lagos Transit Backend Engine

## Architecture
```
backend/
├── cmd/
│   ├── server/main.go      # API server entry point
│   └── seed/main.go         # Database seed script (60+ Lagos stops)
├── internal/
│   ├── database/postgres.go # PostgreSQL + PostGIS connection & migrations
│   ├── handlers/
│   │   ├── auth.go          # JWT auth (login, register, profile)
│   │   ├── stops.go         # Geospatial stop queries (search, nearby)
│   │   ├── routes.go        # Route planning with Haversine pricing
│   │   ├── fares.go         # Crowdsourced fare reports & trends
│   │   ├── wallet.go        # Balance, transactions, top-up
│   │   └── vehicles.go      # WebSocket live tracking (phone GPS)
│   └── middleware/auth.go   # JWT middleware
├── docker-compose.yml       # PostGIS database container
├── go.mod                   # Go module dependencies
└── README.md                # This file
```

## Quick Start

### 1. Start the database
```bash
cd backend
docker-compose up -d
```

### 2. Install Go dependencies
```bash
go mod tidy
```

### 3. Seed the database with Lagos stops
```bash
go run cmd/seed/main.go
```

### 4. Run the API server
```bash
go run cmd/server/main.go
```

The server starts at `http://localhost:8080`. API docs below.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/login` | Login with email/password |
| POST | `/api/v1/auth/register` | Register new commuter |
| GET | `/api/v1/auth/me` | Get current user profile (JWT) |
| GET | `/api/v1/stops` | List all bus stops |
| GET | `/api/v1/stops/search?q=ikeja` | Search stops by name |
| GET | `/api/v1/stops/nearby?lat=6.5&lng=3.3&radius=1000` | Find stops within radius (meters) |
| GET | `/api/v1/routes` | List all transit routes |
| GET | `/api/v1/routes/{id}` | Get route with its stops |
| POST | `/api/v1/routes/plan` | Plan route between two stops |
| GET | `/api/v1/fares/estimate/{routeId}` | Get fare estimate for route |
| POST | `/api/v1/fares/report` | Submit crowdsourced fare report |
| GET | `/api/v1/fares/trends` | Get 30-day fare trend analytics |
| GET | `/api/v1/wallet` | Get wallet balance (JWT) |
| GET | `/api/v1/wallet/history` | Get transaction history (JWT) |
| POST | `/api/v1/wallet/topup` | Top up wallet (JWT) |
| GET | `/api/v1/vehicles/active` | Get active vehicles on map |
| POST | `/api/v1/vehicles/location` | Update vehicle GPS location (JWT) |
| WS | `/api/v1/vehicles/ws` | WebSocket for live vehicle tracking |

## Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (default: `postgres://postgres:postgres@localhost:5432/lagos_transit?sslmode=disable`)
- `PORT` — Server port (default: `8080`)

## Vehicle Tracking (Phone as GPS Tracker)
Drivers connect via WebSocket and send their phone's GPS coordinates. The frontend connects to the same WebSocket to receive real-time vehicle positions on the live map.

```json
// Driver sends:
{"vehicle_id": "uuid", "lat": 6.5729, "lng": 3.3790}

// All connected commuters receive the broadcast
```
