"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

interface Request {
  RequestID: number
  HospitalName: string
  BloodBankName: string
  PatientName: string
  BloodGroup: string
  UnitsRequired: number
  DateRegistered: string
  Status: string
}

export default function RequestsPage() {
  const [requests, setRequests] = useState<Request[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/requests")
      const data = await res.json()
      setRequests(data)
    } catch (error) {
      console.error("Error fetching requests:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Fulfilled":
        return "bg-green-100 text-green-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      case "Partially Fulfilled":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Blood Requests</h1>
          <Link
            href="/requests/add"
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 font-medium"
          >
            Create Request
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
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Patient</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Hospital</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Blood Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Units</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.RequestID} className="border-b hover:bg-slate-50">
                    <td className="px-6 py-3 text-slate-600">{request.RequestID}</td>
                    <td className="px-6 py-3 text-slate-900 font-medium">{request.PatientName}</td>
                    <td className="px-6 py-3 text-slate-600">{request.HospitalName}</td>
                    <td className="px-6 py-3">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                        {request.BloodGroup}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-600">{request.UnitsRequired}</td>
                    <td className="px-6 py-3">
                      <span className={`${getStatusColor(request.Status)} px-3 py-1 rounded-full text-sm font-medium`}>
                        {request.Status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-600">
                      {new Date(request.DateRegistered).toLocaleDateString()}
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
