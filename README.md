# BookIt - Travel Experience Booking Platform

A full-stack web application for browsing and booking travel experiences, built with Next.js, TypeScript, TailwindCSS, and Supabase.

## Features

- Browse travel experiences with search functionality
- View detailed experience information with available time slots
- Select dates and times for bookings
- Apply promo codes for discounts
- Complete checkout with user information
- Receive booking confirmation with reference ID
- Prevent double-booking with real-time slot availability

## Tech Stack

**Frontend:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- TailwindCSS v4

**Backend:**
- Next.js API Routes
- Supabase (PostgreSQL)
- Row Level Security (RLS)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd bookit-app
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:

Create a `.env.local` file in the root directory with your Supabase credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

4. Run the database scripts:

The application includes SQL scripts in the `scripts` folder:
- `001_create_schema.sql` - Creates database tables and RLS policies
- `002_seed_data.sql` - Seeds sample experiences and slots

You can run these scripts directly from the v0 interface or through your Supabase dashboard.

5. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
├── app/
│   ├── api/                    # API routes
│   │   ├── bookings/          # Booking creation endpoint
│   │   ├── experiences/       # Experience listing endpoints
│   │   └── promo/             # Promo code validation
│   ├── checkout/              # Checkout page
│   ├── confirmation/          # Booking confirmation page
│   ├── experience/[id]/       # Experience details page
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── components/                 # React components
│   ├── experience-card.tsx    # Experience card component
│   ├── experience-details.tsx # Experience details component
│   └── search-bar.tsx         # Search bar component
├── lib/
│   ├── supabase/              # Supabase client utilities
│   │   ├── client.ts          # Browser client
│   │   └── server.ts          # Server client
│   └── types.ts               # TypeScript type definitions
└── scripts/                    # Database scripts
    ├── 001_create_schema.sql  # Schema creation
    └── 002_seed_data.sql      # Sample data seeding
\`\`\`

## API Endpoints

### GET /api/experiences
Fetch all experiences with optional search query.

**Query Parameters:**
- `search` (optional) - Search term for filtering experiences

### GET /api/experiences/[id]
Fetch a specific experience with available slots.

### POST /api/bookings
Create a new booking.

**Request Body:**
\`\`\`json
{
  "experienceId": "uuid",
  "slotId": "uuid",
  "fullName": "string",
  "email": "string",
  "quantity": number,
  "promoCode": "string (optional)",
  "subtotal": number,
  "taxes": number,
  "total": number,
  "discountAmount": number
}
\`\`\`

### POST /api/promo/validate
Validate a promo code.

**Request Body:**
\`\`\`json
{
  "code": "string",
  "subtotal": number
}
\`\`\`

## Database Schema

### Tables

- **experiences** - Travel experiences with details and pricing
- **slots** - Available time slots for each experience
- **bookings** - Customer bookings with payment information
- **promo_codes** - Discount codes (SAVE10, FLAT100)

All tables have Row Level Security (RLS) enabled for data protection.

## Promo Codes

The application includes two sample promo codes:
- `SAVE10` - 10% discount
- `FLAT100` - ₹100 flat discount

## Deployment

This application can be deployed to:
- Vercel (recommended)
- Railway
- Render
- AWS

Make sure to set up environment variables in your deployment platform.

## License

MIT
