import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()

    const { data: experience, error: expError } = await supabase.from("experiences").select("*").eq("id", id).single()

    if (expError) {
      return NextResponse.json({ error: expError.message }, { status: 404 })
    }

    const { data: slots, error: slotsError } = await supabase
      .from("slots")
      .select("*")
      .eq("experience_id", id)
      .gte("date", new Date().toISOString().split("T")[0])
      .order("date", { ascending: true })
      .order("time", { ascending: true })

    if (slotsError) {
      console.error("[v0] Error fetching slots:", slotsError)
    }

    return NextResponse.json({
      data: {
        experience,
        slots: slots || [],
      },
    })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
