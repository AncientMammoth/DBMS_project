"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export default function AddDonorPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    Name: "",
    Age: "",
    Gender: "M",
    BloodType: "O+",
    Contact: "",
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          Age: Number.parseInt(formData.Age),
        }),
      })

      if (res.ok) {
        router.push("/donors")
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
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Register New Donor</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Full Name</label>
              <input
                type="text"
                required
                value={formData.Name}
                onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter donor name"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Age</label>
                <input
                  type="number"
                  required
                  min="18"
                  max="120"
                  value={formData.Age}
                  onChange={(e) => setFormData({ ...formData, Age: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="18-120"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">Gender</label>
                <select
                  value={formData.Gender}
                  onChange={(e) => setFormData({ ...formData, Gender: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>M</option>
                  <option>F</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Blood Type</label>
              <select
                value={formData.BloodType}
                onChange={(e) => setFormData({ ...formData, BloodType: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Contact Number</label>
              <input
                type="tel"
                required
                value={formData.Contact}
                onChange={(e) => setFormData({ ...formData, Contact: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="10-digit phone number"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 font-medium disabled:bg-blue-400"
              >
                {loading ? "Adding..." : "Add Donor"}
              </button>
              <a
                href="/donors"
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
