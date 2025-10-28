import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { code, subtotal } = body

    if (!code || subtotal === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: promoCode, error } = await supabase
      .from("promo_codes")
      .select("*")
      .eq("code", code.toUpperCase())
      .eq("active", true)
      .single()

    if (error || !promoCode) {
      return NextResponse.json({ error: "Invalid promo code" }, { status: 404 })
    }

    let discountAmount = 0

    if (promoCode.discount_type === "percentage") {
      discountAmount = Math.round((subtotal * promoCode.discount_value) / 100)
    } else if (promoCode.discount_type === "fixed") {
      discountAmount = Math.min(promoCode.discount_value, subtotal)
    }

    return NextResponse.json({
      data: {
        code: promoCode.code,
        discountAmount,
        discountType: promoCode.discount_type,
        discountValue: promoCode.discount_value,
      },
    })
  } catch (error) {
    console.error("[v0] Unexpected error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
