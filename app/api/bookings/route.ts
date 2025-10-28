import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

function generateReferenceId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = ""
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `HUF${result}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { experienceId, slotId, fullName, email, quantity, promoCode, subtotal, taxes, total, discountAmount } = body

    // Validate required fields
    if (!experienceId || !slotId || !fullName || !email || !quantity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    // Check slot availability
    const { data: slot, error: slotError } = await supabase.from("slots").select("*").eq("id", slotId).single()

    if (slotError || !slot) {
      return NextResponse.json({ error: "Slot not found" }, { status: 404 })
    }

    if (slot.available_quantity < quantity) {
      return NextResponse.json({ error: "Not enough slots available" }, { status: 400 })
    }

    // Generate reference ID
    const referenceId = generateReferenceId()

    // Create booking
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .insert({
        experience_id: experienceId,
        slot_id: slotId,
        full_name: fullName,
        email,
        quantity,
        promo_code: promoCode || null,
        discount_amount: discountAmount || 0,
        subtotal,
        taxes,
        total,
        reference_id: referenceId,
      })
      .select()
      .single()

    if (bookingError) {
      console.error("[v0] Error creating booking:", bookingError)
      return NextResponse.json({ error: bookingError.message }, { status: 500 })
    }

    // Update slot availability
    const { error: updateError } = await supabase
      .from("slots")
      .update({ available_quantity: slot.available_quantity - quantity })
      .eq("id", slotId)

    if (updateError) {
      console.error("[v0] Error updating slot:", updateError)
      // Note: In production, this should be handled with a transaction
    }

    return NextResponse.json({ data: booking })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
