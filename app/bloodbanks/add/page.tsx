"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export default function AddBloodBankPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    Name: "",
    Location: "",
    Contact: "",
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/bloodbanks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        router.push("/bloodbanks")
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
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Register Blood Bank</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Blood Bank Name</label>
              <input
                type="text"
                required
                value={formData.Name}
                onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter blood bank name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Location</label>
              <input
                type="text"
                required
                value={formData.Location}
                onChange={(e) => setFormData({ ...formData, Location: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter location"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Contact Number</label>
              <input
                type="tel"
                required
                value={formData.Contact}
                onChange={(e) => setFormData({ ...formData, Contact: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="10-digit phone number"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-purple-600 text-white py-2 px-6 rounded-lg hover:bg-purple-700 font-medium disabled:bg-purple-400"
              >
                {loading ? "Adding..." : "Add Blood Bank"}
              </button>
              <a
                href="/bloodbanks"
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
