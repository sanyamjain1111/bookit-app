export interface Experience {
  id: string
  title: string
  description: string
  location: string
  price: number
  image_url: string
  about: string
  created_at: string
}

export interface Slot {
  id: string
  experience_id: string
  date: string
  time: string
  available_quantity: number
  created_at: string
}

export interface Booking {
  id: string
  experience_id: string
  slot_id: string
  full_name: string
  email: string
  quantity: number
  promo_code: string | null
  discount_amount: number
  subtotal: number
  taxes: number
  total: number
  reference_id: string
  created_at: string
}

export interface PromoCode {
  id: string
  code: string
  discount_type: "percentage" | "fixed"
  discount_value: number
  active: boolean
  created_at: string
}

export interface BookingData {
  experienceId: string
  experienceTitle: string
  slotId: string
  date: string
  time: string
  quantity: number
  price: number
  subtotal: number
  taxes: number
  total: number
}
