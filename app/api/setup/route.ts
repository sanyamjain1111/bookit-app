import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export async function POST() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json({ error: "Missing Supabase credentials" }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false },
    })

    // Create tables
    const createTablesSQL = `
      -- Create experiences table
      CREATE TABLE IF NOT EXISTS experiences (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        location TEXT NOT NULL,
        image_url TEXT NOT NULL,
        base_price DECIMAL(10, 2) NOT NULL,
        about TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      -- Create slots table
      CREATE TABLE IF NOT EXISTS slots (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        experience_id UUID REFERENCES experiences(id) ON DELETE CASCADE,
        date DATE NOT NULL,
        time TIME NOT NULL,
        available_spots INTEGER NOT NULL,
        total_spots INTEGER NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      -- Create bookings table
      CREATE TABLE IF NOT EXISTS bookings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        reference_id TEXT UNIQUE NOT NULL,
        experience_id UUID REFERENCES experiences(id),
        slot_id UUID REFERENCES slots(id),
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        discount DECIMAL(10, 2) DEFAULT 0,
        taxes DECIMAL(10, 2) NOT NULL,
        total DECIMAL(10, 2) NOT NULL,
        promo_code TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      -- Create promo_codes table
      CREATE TABLE IF NOT EXISTS promo_codes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        code TEXT UNIQUE NOT NULL,
        discount_type TEXT NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
        discount_value DECIMAL(10, 2) NOT NULL,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );

      -- Enable RLS
      ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
      ALTER TABLE slots ENABLE ROW LEVEL SECURITY;
      ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
      ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;
    `

    const rlsPoliciesSQL = `
      -- Drop existing policies to avoid conflicts
      DROP POLICY IF EXISTS "Allow public read access to experiences" ON experiences;
      DROP POLICY IF EXISTS "Allow public read access to slots" ON slots;
      DROP POLICY IF EXISTS "Allow public insert to bookings" ON bookings;
      DROP POLICY IF EXISTS "Allow public read access to promo_codes" ON promo_codes;
      DROP POLICY IF EXISTS "experiences_select_policy" ON experiences;
      DROP POLICY IF EXISTS "slots_select_policy" ON slots;
      DROP POLICY IF EXISTS "slots_update_policy" ON slots;
      DROP POLICY IF EXISTS "bookings_insert_policy" ON bookings;
      DROP POLICY IF EXISTS "bookings_select_policy" ON bookings;
      DROP POLICY IF EXISTS "promo_codes_select_policy" ON promo_codes;

      -- Recreate policies with explicit role permissions
      CREATE POLICY "experiences_select_policy" ON experiences FOR SELECT TO anon, authenticated USING (true);
      CREATE POLICY "slots_select_policy" ON slots FOR SELECT TO anon, authenticated USING (true);
      CREATE POLICY "slots_update_policy" ON slots FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
      CREATE POLICY "bookings_insert_policy" ON bookings FOR INSERT TO anon, authenticated WITH CHECK (true);
      CREATE POLICY "bookings_select_policy" ON bookings FOR SELECT TO anon, authenticated USING (true);
      CREATE POLICY "promo_codes_select_policy" ON promo_codes FOR SELECT TO anon, authenticated USING (active = true);
    `

    // Execute table creation
    const statements = createTablesSQL.split(";").filter((s) => s.trim())
    for (const statement of statements) {
      if (statement.trim()) {
        const { error } = await supabase.rpc("query", { query_text: statement })
        if (error && !error.message.includes("already exists")) {
          console.error("Error executing statement:", error)
        }
      }
    }

    const policyStatements = rlsPoliciesSQL.split(";").filter((s) => s.trim())
    for (const statement of policyStatements) {
      if (statement.trim()) {
        const { error } = await supabase.rpc("query", { query_text: statement })
        if (error) {
          console.error("Error executing policy statement:", error)
        }
      }
    }

    // Insert sample data
    const { error: expError } = await supabase.from("experiences").upsert(
      [
        {
          id: "550e8400-e29b-41d4-a716-446655440001",
          title: "Kayaking",
          description:
            "Curated small-group experience. Certified guide. Safety first with gear included. Helmet and Life jackets along with an expert will accompany in kayaking.",
          location: "Udupi, Karnataka",
          image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
          base_price: 999,
          about: "Scenic routes, trained guides, and safety briefing. Minimum age 10.",
        },
        {
          id: "550e8400-e29b-41d4-a716-446655440002",
          title: "Nandi Hills Sunrise",
          description: "Curated small-group experience. Certified guide. Safety first with gear included.",
          location: "Bangalore",
          image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          base_price: 899,
          about: "Early morning trek to catch the sunrise. Includes breakfast.",
        },
        {
          id: "550e8400-e29b-41d4-a716-446655440003",
          title: "Coffee Trail",
          description: "Curated small-group experience. Certified guide. Safety first with gear included.",
          location: "Coorg",
          image_url: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
          base_price: 1299,
          about: "Explore coffee plantations and learn about coffee making.",
        },
        {
          id: "550e8400-e29b-41d4-a716-446655440004",
          title: "Boat Cruise",
          description: "Curated small-group experience. Certified guide. Safety first with gear included.",
          location: "Sunderbans",
          image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
          base_price: 999,
          about: "Relaxing boat cruise through scenic waterways.",
        },
        {
          id: "550e8400-e29b-41d4-a716-446655440005",
          title: "Bungee Jumping",
          description: "Curated small-group experience. Certified guide. Safety first with gear included.",
          location: "Manali",
          image_url: "https://images.unsplash.com/photo-1533167649158-6d508895b680?w=800",
          base_price: 999,
          about: "Thrilling bungee jump experience with professional instructors.",
        },
      ],
      { onConflict: "id" },
    )

    if (expError) console.error("Experience insert error:", expError)

    const { data: allExperiences } = await supabase.from("experiences").select("id")

    // Insert slots for next 5 days for ALL experiences
    const today = new Date()
    const slots = []
    const times = ["07:00:00", "09:00:00", "11:00:00", "13:00:00"]
    const availableSpots = [4, 3, 5, 2] // Different availability for each time slot

    if (allExperiences) {
      for (const experience of allExperiences) {
        for (let i = 0; i < 5; i++) {
          const date = new Date(today)
          date.setDate(date.getDate() + i)
          const dateStr = date.toISOString().split("T")[0]

          for (let j = 0; j < times.length; j++) {
            slots.push({
              experience_id: experience.id,
              date: dateStr,
              time: times[j],
              available_spots: availableSpots[j],
              total_spots: 5,
            })
          }
        }
      }
    }

    const { error: slotError } = await supabase.from("slots").insert(slots)
    if (slotError) console.error("Slot insert error:", slotError)

    // Insert promo codes
    const { error: promoError } = await supabase.from("promo_codes").upsert(
      [
        { code: "SAVE10", discount_type: "percentage", discount_value: 10, active: true },
        { code: "FLAT100", discount_type: "fixed", discount_value: 100, active: true },
      ],
      { onConflict: "code" },
    )

    if (promoError) console.error("Promo insert error:", promoError)

    // Verify
    const { data: experiences, error: verifyError } = await supabase.from("experiences").select("*")
    const { data: slotsData } = await supabase.from("slots").select("*")

    if (verifyError) {
      return NextResponse.json({ error: "Setup verification failed", details: verifyError }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: "Database setup complete",
      experiencesCount: experiences?.length || 0,
      slotsCount: slotsData?.length || 0,
    })
  } catch (error) {
    console.error("Setup error:", error)
    return NextResponse.json({ error: "Setup failed", details: error }, { status: 500 })
  }
}
