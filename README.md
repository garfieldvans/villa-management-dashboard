# Villa Management System

A modern villa property management system built with Next.js 16, Prisma, and PostgreSQL. Manage villa properties, reservations, and frontdesk operations with ease.

## Project Summary

This is a comprehensive villa management application designed for property managers and hospitality businesses. The system provides a complete workflow for managing villa properties, handling guest reservations, and managing frontdesk operations.

### Key Features

- **Property Management** — Create, edit, and view villa properties with photos, facilities, pricing, and capacity
- **Reservation System** — Manage guest bookings with check-in/check-out dates, guest details, and reservation history
- **Dashboard** — Overview cards and analytics for quick business insights
- **Frontdesk Operations** — Select units and manage daily frontdesk workflows
- **Reports** — View reservation and property reports
- **Settings** — Configure system preferences

## Technology Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16.2.4 |
| Language | TypeScript |
| Database | PostgreSQL with Prisma ORM |
| UI Library | Material UI (@mui/material, @mui/x-date-pickers) |
| Styling | Tailwind CSS 4 |
| Validation | Zod |
| Date Handling | date-fns, dayjs |
| Icons | react-icons |

## Installation

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Clone and Setup

```bash
# Clone the repository
git clone https://github.com/garfieldvans/villa-management-dashboard.git
cd villa-management

# Install dependencies
npm install
# or
yarn install
```

### Database Setup

```bash
# Create .env file with your database URL
# Example:
# DATABASE_URL="postgresql://user:password@localhost:5432/villa_management"

# Run Prisma migrations
npx prisma migrate dev

# Generate Prisma Client
npx prisma generate
```

### File Upload Setup

```bash
This project contain an upload file and it's run inline on this project (for now), so you need to add uploads folder inside the "public" folder.

```

### Running the Application

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The application will be available at `http://localhost:3000`.

## Project Structure

```
villa-management/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── properties/   # Property CRUD endpoints
│   │   └── reservations/ # Reservation endpoints
│   ├── dashboard/        # Dashboard page
│   ├── frontdesk/       # Frontdesk operations
│   ├── properties/      # Property management
│   ├── reports/         # Reports page
│   └── settings/        # Settings page
├── components/           # Reusable React components
├── lib/                  # Utility libraries (Prisma client)
├── prisma/               # Database schema and migrations
├── schemas/              # Zod validation schemas
├── services/             # Business logic services
└── utils/                # Helper functions and data
```

## Database Schema

- **Villa** — id, name, address, description, status, price, capacity, photos[], facilities[]
- **Reservation** — id, villaId, checkIn, checkOut, guestName, guestContact, createdAt

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | List all properties |
| POST | `/api/properties` | Create new property |
| GET | `/api/properties/[id]` | Get property by ID |
| PUT | `/api/properties/[id]` | Update property |
| DELETE | `/api/properties/[id]` | Delete property |
| GET | `/api/reservations` | List all reservations |
| POST | `/api/reservations` | Create new reservation |

## License

Private — All rights reserved