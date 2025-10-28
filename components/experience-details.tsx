"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"

interface Experience {
  id: string
  title: string
  description: string
  location: string
  price: number
  image_url: string
  about: string
}

interface Slot {
  id: string
  date: string
  time: string
  available_quantity: number
}

export function ExperienceDetails({
  experience,
  slots,
}: {
  experience: Experience
  slots: Slot[]
}) {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null)
  const [quantity, setQuantity] = useState(1)

  // Group slots by date
  const slotsByDate = slots.reduce(
    (acc, slot) => {
      if (!acc[slot.date]) {
        acc[slot.date] = []
      }
      acc[slot.date].push(slot)
      return acc
    },
    {} as Record<string, Slot[]>,
  )

  const dates = Object.keys(slotsByDate).slice(0, 5)
  const availableSlots = selectedDate ? slotsByDate[selectedDate] || [] : []

  const subtotal = experience.price * quantity
  const taxes = Math.round(subtotal * 0.059)
  const total = subtotal + taxes

  const handleConfirm = () => {
    if (!selectedSlot) return

    const bookingData = {
      experienceId: experience.id,
      experienceTitle: experience.title,
      slotId: selectedSlot.id,
      date: selectedDate,
      time: selectedSlot.time,
      quantity,
      price: experience.price,
      subtotal,
      taxes,
      total,
    }

    localStorage.setItem("bookingData", JSON.stringify(bookingData))
    router.push("/checkout")
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  const formatTime = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(":")
    const hour = Number.parseInt(hours)
    const ampm = hour >= 12 ? "pm" : "am"
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  const isConfirmDisabled = !selectedSlot || quantity < 1

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <span className="text-lg font-semibold">Details</span>
            </div>
            <button className="px-6 py-2 bg-yellow-400 text-black font-medium rounded-md hover:bg-yellow-500 transition-colors">
              Search
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Experience Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative h-80 w-full rounded-lg overflow-hidden">
              <Image
                src={experience.image_url || "/placeholder.svg"}
                alt={experience.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Title and Description */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{experience.title}</h1>
              <p className="text-gray-600 leading-relaxed">{experience.description}</p>
            </div>

            {/* Date Selection */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose date</h2>
              <div className="flex gap-2 flex-wrap">
                {dates.map((date) => (
                  <button
                    key={date}
                    onClick={() => {
                      setSelectedDate(date)
                      setSelectedSlot(null)
                    }}
                    className={`px-4 py-2 rounded-md border transition-colors ${
                      selectedDate === date
                        ? "bg-yellow-400 border-yellow-400 text-black font-medium"
                        : "bg-white border-gray-300 text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {formatDate(date)}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Choose time</h2>
                <div className="flex gap-2 flex-wrap">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      disabled={slot.available_quantity === 0}
                      className={`px-4 py-2 rounded-md border transition-colors relative ${
                        selectedSlot?.id === slot.id
                          ? "bg-yellow-400 border-yellow-400 text-black font-medium"
                          : slot.available_quantity === 0
                            ? "bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed"
                            : "bg-white border-gray-300 text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {formatTime(slot.time)}
                      {slot.available_quantity > 0 && (
                        <span className="ml-2 text-xs text-green-600">{slot.available_quantity} left</span>
                      )}
                      {slot.available_quantity === 0 && <span className="ml-2 text-xs text-red-600">Sold out</span>}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">All times are in IST (GMT +5:30)</p>
              </div>
            )}

            {/* About */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">About</h2>
              <p className="text-gray-600 bg-gray-100 p-4 rounded-md">{experience.about}</p>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Starts at</span>
                  <span className="text-2xl font-bold text-gray-900">₹{experience.price}</span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Quantity</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                      >
                        −
                      </button>
                      <span className="text-lg font-medium w-8 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(selectedSlot?.available_quantity || 10, quantity + 1))}
                        className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">₹{subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Taxes</span>
                    <span className="font-medium">₹{taxes}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-2xl font-bold">₹{total}</span>
                  </div>

                  <button
                    onClick={handleConfirm}
                    disabled={isConfirmDisabled}
                    className={`w-full py-3 rounded-md font-medium transition-colors ${
                      isConfirmDisabled
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-yellow-400 text-black hover:bg-yellow-500"
                    }`}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
