"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Trash2 } from "lucide-react"

interface Donor {
  DonorID: number
  Name: string
  Age: number
  Gender: string
  BloodType: string
  Contact: string
}

export default function DonorsPage() {
  const [donors, setDonors] = useState<Donor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDonors()
  }, [])

  const fetchDonors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/donors")
      const data = await res.json()
      setDonors(data)
    } catch (error) {
      console.error("Error fetching donors:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (donorId: number) => {
    if (!confirm("Are you sure?")) return
    try {
      await fetch(`http://localhost:5000/api/donors/${donorId}`, { method: "DELETE" })
      setDonors(donors.filter((d) => d.DonorID !== donorId))
    } catch (error) {
      console.error("Error deleting donor:", error)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Donors</h1>
          <Link
            href="/donors/add"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
          >
            Add Donor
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
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Age</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Gender</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {donors.map((donor) => (
                  <tr key={donor.DonorID} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-3 text-slate-600">{donor.DonorID}</td>
                    <td className="px-6 py-3 text-slate-900 font-medium">{donor.Name}</td>
                    <td className="px-6 py-3 text-slate-600">{donor.Age}</td>
                    <td className="px-6 py-3 text-slate-600">{donor.Gender}</td>
                    <td className="px-6 py-3">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                        {donor.BloodType}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-600">{donor.Contact}</td>
                    <td className="px-6 py-3">
                      <button onClick={() => handleDelete(donor.DonorID)} className="text-red-600 hover:text-red-800">
                        <Trash2 size={18} />
                      </button>
                    </td>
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
