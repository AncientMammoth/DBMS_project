"use client"

import { useState, useEffect } from "react"

interface BloodStock {
  BloodBankID: number
  BloodBankName: string
  Location: string
  BloodType: string
  AvailableUnits: number
  TotalDonations: number
}

export default function BloodStockPage() {
  const [stock, setStock] = useState<BloodStock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStock()
  }, [])

  const fetchStock = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/blood-stock")
      const data = await res.json()
      setStock(data)
    } catch (error) {
      console.error("Error fetching blood stock:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStockStatus = (units: number) => {
    if (units === 0) return { color: "bg-red-100 text-red-800", text: "Critical" }
    if (units < 5) return { color: "bg-orange-100 text-orange-800", text: "Low" }
    if (units < 10) return { color: "bg-yellow-100 text-yellow-800", text: "Moderate" }
    return { color: "bg-green-100 text-green-800", text: "Adequate" }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Blood Inventory Stock</h1>

        {loading ? (
          <div className="text-center text-slate-600">Loading...</div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Bank</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Location</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Available Units</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Total Donations</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {stock.map((item, idx) => {
                  const status = getStockStatus(item.AvailableUnits)
                  return (
                    <tr key={idx} className="border-b hover:bg-slate-50">
                      <td className="px-6 py-3 text-slate-900 font-medium">{item.BloodBankName}</td>
                      <td className="px-6 py-3 text-slate-600">{item.Location}</td>
                      <td className="px-6 py-3">
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                          {item.BloodType}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-slate-900 font-bold text-lg">{item.AvailableUnits}</td>
                      <td className="px-6 py-3 text-slate-600">{item.TotalDonations}</td>
                      <td className="px-6 py-3">
                        <span className={`${status.color} px-3 py-1 rounded-full text-sm font-medium`}>
                          {status.text}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
