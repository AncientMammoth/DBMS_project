"use client"

import { type FormEvent, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface Hospital {
  HospitalID: number
  Name: string
}

export default function AddRequestPage() {
  const router = useRouter()
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    HospitalID: "",
    PatientName: "",
    BloodGroup: "O+",
    UnitsRequired: "",
    DateRegistered: new Date().toISOString().split("T")[0],
  })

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
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          HospitalID: Number.parseInt(formData.HospitalID),
          UnitsRequired: Number.parseInt(formData.UnitsRequired),
        }),
      })

      if (res.ok) {
        router.push("/requests")
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Create Blood Request</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Hospital</label>
              <select
                required
                value={formData.HospitalID}
                onChange={(e) => setFormData({ ...formData, HospitalID: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Select Hospital</option>
                {hospitals.map((h) => (
                  <option key={h.HospitalID} value={h.HospitalID}>
                    {h.Name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Patient Name</label>
              <input
                type="text"
                required
                value={formData.PatientName}
                onChange={(e) => setFormData({ ...formData, PatientName: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter patient name"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Blood Type</label>
                <select
                  value={formData.BloodGroup}
                  onChange={(e) => setFormData({ ...formData, BloodGroup: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Units Required</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.UnitsRequired}
                  onChange={(e) => setFormData({ ...formData, UnitsRequired: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Units"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Date Registered</label>
              <input
                type="date"
                required
                value={formData.DateRegistered}
                onChange={(e) => setFormData({ ...formData, DateRegistered: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-red-600 text-white py-2 px-6 rounded-lg hover:bg-red-700 font-medium disabled:bg-red-400"
              >
                {loading ? "Creating..." : "Create Request"}
              </button>
              <a
                href="/requests"
                className="flex-1 bg-slate-200 text-slate-900 py-2 px-6 rounded-lg hover:bg-slate-300 font-medium text-center"
              >
                Cancel
              </a>
            </div>
          </div>
        </form>
      </div>
    </main>
  )
}
