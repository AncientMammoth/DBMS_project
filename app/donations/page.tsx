"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

interface Donation {
  DonationID: number
  DonorName: string
  BloodBankName: string
  BloodType: string
  Quantity: number
  Date: string
}

export default function DonationsPage() {
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDonations()
  }, [])

  const fetchDonations = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/donations")
      const data = await res.json()
      setDonations(data)
    } catch (error) {
      console.error("Error fetching donations:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Donation Records</h1>
          <Link
            href="/donations/add"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
          >
            Record Donation
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-slate-600">Loading...</div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Donor</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Bank</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Quantity (ml)</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((donation) => (
                  <tr key={donation.DonationID} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-3 text-slate-600">{donation.DonationID}</td>
                    <td className="px-6 py-3 text-slate-900 font-medium">{donation.DonorName}</td>
                    <td className="px-6 py-3">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                        {donation.BloodType}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-600">{donation.BloodBankName}</td>
                    <td className="px-6 py-3 text-slate-600 font-medium">{donation.Quantity}</td>
                    <td className="px-6 py-3 text-slate-600">{new Date(donation.Date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
