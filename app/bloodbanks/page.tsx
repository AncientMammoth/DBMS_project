"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

interface BloodBank {
  BloodBankID: number
  Name: string
  Location: string
  Contact: string
}

export default function BloodBanksPage() {
  const [banks, setBanks] = useState<BloodBank[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBanks()
  }, [])

  const fetchBanks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/bloodbanks")
      const data = await res.json()
      setBanks(data)
    } catch (error) {
      console.error("Error fetching blood banks:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Blood Banks</h1>
          <Link
            href="/bloodbanks/add"
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 font-medium"
          >
            Add Blood Bank
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-slate-600">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banks.map((bank) => (
              <div
                key={bank.BloodBankID}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-2">{bank.Name}</h3>
                <div className="space-y-2 text-slate-600">
                  <p>
                    <span className="font-medium">Location:</span> {bank.Location}
                  </p>
                  <p>
                    <span className="font-medium">Contact:</span> {bank.Contact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
