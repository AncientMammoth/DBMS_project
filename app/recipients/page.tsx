"use client"

import { useState, useEffect } from "react"

interface Recipient {
  RecipientID: number
  Name: string
  BloodGroup: string
  Quantity: number
  Contact: string
  HospitalName: string
}

export default function RecipientsPage() {
  const [recipients, setRecipients] = useState<Recipient[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecipients()
  }, [])

  const fetchRecipients = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/recipients")
      const data = await res.json()
      setRecipients(data)
    } catch (error) {
      console.error("Error fetching recipients:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Blood Recipients</h1>

        {loading ? (
          <div className="text-center text-slate-600">Loading...</div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">ID</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Quantity (units)</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Hospital</th>
                </tr>
              </thead>
              <tbody>
                {recipients.map((recipient) => (
                  <tr key={recipient.RecipientID} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-3 text-slate-600">{recipient.RecipientID}</td>
                    <td className="px-6 py-3 text-slate-900 font-medium">{recipient.Name}</td>
                    <td className="px-6 py-3">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                        {recipient.BloodGroup}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-600">{recipient.Quantity}</td>
                    <td className="px-6 py-3 text-slate-600">{recipient.Contact}</td>
                    <td className="px-6 py-3 text-slate-600">{recipient.HospitalName}</td>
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
