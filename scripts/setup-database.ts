import { createClient } from "@supabase/supabase-js"
import { readFileSync } from "fs"
import { join } from "path"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing Supabase environment variables")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function setupDatabase() {
  try {
    console.log("Setting up database...")

    // Read SQL files
    const schemaSQL = readFileSync(join(process.cwd(), "scripts", "001_create_schema.sql"), "utf-8")
    const seedSQL = readFileSync(join(process.cwd(), "scripts", "002_seed_data.sql"), "utf-8")

    // Execute schema creation
    console.log("Creating tables...")
    const { error: schemaError } = await supabase.rpc("exec_sql", { sql: schemaSQL })

    if (schemaError) {
      console.error("Error creating schema:", schemaError)
      // Try alternative approach - execute statements one by one
      const statements = schemaSQL.split(";").filter((s) => s.trim())
      for (const statement of statements) {
        if (statement.trim()) {
          const { error } = await supabase.rpc("exec_sql", { sql: statement })
          if (error) console.error("Statement error:", error)
        }
      }
    }

    // Execute seed data
    console.log("Seeding data...")
    const { error: seedError } = await supabase.rpc("exec_sql", { sql: seedSQL })

    if (seedError) {
      console.error("Error seeding data:", seedError)
      // Try alternative approach
      const statements = seedSQL.split(";").filter((s) => s.trim())
      for (const statement of statements) {
        if (statement.trim()) {
          const { error } = await supabase.rpc("exec_sql", { sql: statement })
          if (error) console.error("Statement error:", error)
        }
      }
    }

    console.log("Database setup complete!")

    // Verify setup
    const { data: experiences, error: verifyError } = await supabase.from("experiences").select("*").limit(1)

    if (verifyError) {
      console.error("Verification failed:", verifyError)
    } else {
      console.log("Verification successful! Found", experiences?.length || 0, "experiences")
    }
  } catch (error) {
    console.error("Setup failed:", error)
    process.exit(1)
  }
}

setupDatabase()
