"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function SetupPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const router = useRouter()

  const runSetup = async () => {
    setLoading(true)
    setResult(null)

    try {
      const response = await fetch("/api/setup", {
        method: "POST",
      })

      const data = await response.json()
      setResult(data)

      if (data.success) {
        setTimeout(() => {
          router.push("/")
        }, 2000)
      }
    } catch (error) {
      setResult({ error: "Failed to setup database", details: error })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8">
        <h1 className="text-2xl font-bold mb-4">Database Setup</h1>
        <p className="text-gray-600 mb-6">
          Click the button below to initialize the database with tables and sample data.
        </p>

        <Button onClick={runSetup} disabled={loading} className="w-full bg-yellow-400 hover:bg-yellow-500 text-black">
          {loading ? "Setting up..." : "Setup Database"}
        </Button>

        {result && (
          <div
            className={`mt-4 p-4 rounded ${result.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}
          >
            {result.success ? (
              <>
                <p className="font-semibold">Success!</p>
                <p className="text-sm">Created {result.experiencesCount} experiences</p>
                <p className="text-sm mt-2">Redirecting to home page...</p>
              </>
            ) : (
              <>
                <p className="font-semibold">Error</p>
                <p className="text-sm">{result.error}</p>
              </>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
