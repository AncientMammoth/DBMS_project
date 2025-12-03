"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Trash2 } from "lucide-react"

interface Hospital {
  HospitalID: number
  Name: string
  Location: string
  Contact: string
}

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHospitals()
  }, [])

  const fetchHospitals = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/hospitals")
      const data = await res.json()
      setHospitals(data)
    } catch (error) {
      console.error("Error fetching hospitals:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (hospitalId: number) => {
    if (!confirm("Are you sure?")) return
    try {
      await fetch(`http://localhost:5000/api/hospitals/${hospitalId}`, { method: "DELETE" })
      setHospitals(hospitals.filter((h) => h.HospitalID !== hospitalId))
    } catch (error) {
      console.error("Error deleting hospital:", error)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Hospitals</h1>
          <Link
            href="/hospitals/add"
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium"
          >
            Add Hospital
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
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Location</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {hospitals.map((hospital) => (
                  <tr key={hospital.HospitalID} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-3 text-slate-600">{hospital.HospitalID}</td>
                    <td className="px-6 py-3 text-slate-900 font-medium">{hospital.Name}</td>
                    <td className="px-6 py-3 text-slate-600">{hospital.Location}</td>
                    <td className="px-6 py-3 text-slate-600">{hospital.Contact}</td>
                    <td className="px-6 py-3">
                      <button
                        onClick={() => handleDelete(hospital.HospitalID)}
                        className="text-red-600 hover:text-red-800"
                      >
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
