"use client"

import { type FormEvent, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface Donor {
  DonorID: number
  Name: string
}

interface BloodBank {
  BloodBankID: number
  Name: string
}

export default function AddDonationPage() {
  const router = useRouter()
  const [donors, setDonors] = useState<Donor[]>([])
  const [banks, setBanks] = useState<BloodBank[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    DonorID: "",
    BloodBankID: "",
    Quantity: "",
    Date: new Date().toISOString().split("T")[0],
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [donorRes, bankRes] = await Promise.all([
        fetch("http://localhost:5000/api/donors"),
        fetch("http://localhost:5000/api/bloodbanks"),
      ])
      setDonors(await donorRes.json())
      setBanks(await bankRes.json())
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          DonorID: Number.parseInt(formData.DonorID),
          BloodBankID: Number.parseInt(formData.BloodBankID),
          Quantity: Number.parseInt(formData.Quantity),
        }),
      })

      if (res.ok) {
        router.push("/donations")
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
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Record New Donation</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Donor</label>
              <select
                required
                value={formData.DonorID}
                onChange={(e) => setFormData({ ...formData, DonorID: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Donor</option>
                {donors.map((d) => (
                  <option key={d.DonorID} value={d.DonorID}>
                    {d.Name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Blood Bank</label>
              <select
                required
                value={formData.BloodBankID}
                onChange={(e) => setFormData({ ...formData, BloodBankID: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Blood Bank</option>
                {banks.map((b) => (
                  <option key={b.BloodBankID} value={b.BloodBankID}>
                    {b.Name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Quantity (ml)</label>
              <input
                type="number"
                required
                min="1"
                value={formData.Quantity}
                onChange={(e) => setFormData({ ...formData, Quantity: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter quantity"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">Date</label>
              <input
                type="date"
                required
                value={formData.Date}
                onChange={(e) => setFormData({ ...formData, Date: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 font-medium disabled:bg-blue-400"
              >
                {loading ? "Recording..." : "Record Donation"}
              </button>
              <a
                href="/donations"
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
