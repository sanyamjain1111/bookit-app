"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Booking } from "@/lib/types"

export default function ConfirmationPage() {
  const router = useRouter()
  const [booking, setBooking] = useState<Booking | null>(null)

  useEffect(() => {
    const data = localStorage.getItem("bookingResult")
    if (!data) {
      router.push("/")
      return
    }
    setBooking(JSON.parse(data))
  }, [router])

  if (!booking) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                </svg>
              </div>
              <span className="text-lg font-semibold">highway delite</span>
            </div>
            <button className="px-6 py-2 bg-yellow-400 text-black font-medium rounded-md hover:bg-yellow-500 transition-colors">
              Search
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* Confirmation Message */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed</h1>

          {/* Reference ID */}
          <div className="inline-block bg-green-100 border-2 border-green-500 rounded px-4 py-2 mb-8">
            <span className="text-sm font-medium text-gray-700">Ref ID: </span>
            <span className="text-sm font-bold text-green-700">{booking.reference_id}</span>
          </div>

          {/* Back to Home Button */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-gray-200 text-gray-700 font-medium rounded-md hover:bg-gray-300 transition-colors"
            >
              Back to Home
            </Link>
          </div>

          {/* Decorative Flag */}
          <div className="flex justify-center">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <path d="M10 10 L10 50 M10 10 L40 20 L10 30 Z" fill="#EC4899" stroke="#EC4899" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Booking Details */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Booking Details</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Name</span>
              <span className="font-medium text-gray-900">{booking.full_name}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Email</span>
              <span className="font-medium text-gray-900">{booking.email}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Quantity</span>
              <span className="font-medium text-gray-900">{booking.quantity}</span>
            </div>
            {booking.promo_code && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Promo Code</span>
                <span className="font-medium text-green-600">{booking.promo_code}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Total Paid</span>
                <span className="text-2xl font-bold text-gray-900">₹{booking.total}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
