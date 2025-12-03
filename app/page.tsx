"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Activity, Users, Droplet, Hospital, FileText, Heart } from "lucide-react"

interface DashboardStats {
  totalDonors: number
  totalDonations: number
  totalUnits: number
  totalRequests: number
  pendingRequests: number
  fulfilledRequests: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalDonors: 0,
    totalDonations: 0,
    totalUnits: 0,
    totalRequests: 0,
    pendingRequests: 0,
    fulfilledRequests: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [donorRes, donationRes, requestRes] = await Promise.all([
          fetch("http://localhost:5000/api/donors"),
          fetch("http://localhost:5000/api/donations"),
          fetch("http://localhost:5000/api/requests"),
        ])

        const donors = await donorRes.json()
        const donations = await donationRes.json()
        const requests = await requestRes.json()

        setStats({
          totalDonors: donors.length,
          totalDonations: donations.length,
          totalUnits: donations.reduce((sum: number, d: any) => sum + d.Quantity, 0),
          totalRequests: requests.length,
          pendingRequests: requests.filter((r: any) => r.Status === "Pending").length,
          fulfilledRequests: requests.filter((r: any) => r.Status === "Fulfilled").length,
        })
      } catch (error) {
        console.error("Error fetching stats:", error)
      }
    }

    fetchStats()
  }, [])

  const cards = [
    {
      title: "Total Donors",
      value: stats.totalDonors,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
      href: "/donors",
    },
    {
      title: "Total Donations",
      value: stats.totalDonations,
      icon: Droplet,
      color: "bg-red-100 text-red-600",
      href: "/donations",
    },
    {
      title: "Blood Units Available",
      value: stats.totalUnits,
      icon: Activity,
      color: "bg-green-100 text-green-600",
      href: "/blood-stock",
    },
    {
      title: "Total Requests",
      value: stats.totalRequests,
      icon: FileText,
      color: "bg-yellow-100 text-yellow-600",
      href: "/requests",
    },
    {
      title: "Pending Requests",
      value: stats.pendingRequests,
      icon: Heart,
      color: "bg-orange-100 text-orange-600",
      href: "/requests",
    },
    {
      title: "Fulfilled Requests",
      value: stats.fulfilledRequests,
      icon: Hospital,
      color: "bg-green-100 text-green-600",
      href: "/requests",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Blood Donation Management System</h1>
          <p className="text-slate-600">Centralized platform for managing blood donations, inventory, and requests</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link key={card.title} href={card.href}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-slate-600 text-sm font-medium mb-2">{card.title}</p>
                      <p className="text-3xl font-bold text-slate-900">{card.value}</p>
                    </div>
                    <div className={`${card.color} p-3 rounded-lg`}>
                      <Icon size={24} />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/donors/add"
                className="block w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-center font-medium"
              >
                Register New Donor
              </Link>
              <Link
                href="/hospitals/add"
                className="block w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 text-center font-medium"
              >
                Register Hospital
              </Link>
              <Link
                href="/requests/add"
                className="block w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 text-center font-medium"
              >
                Create Blood Request
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Navigation</h2>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/donors"
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 px-4 rounded-lg text-center font-medium"
              >
                Donors
              </Link>
              <Link
                href="/bloodbanks"
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 px-4 rounded-lg text-center font-medium"
              >
                Blood Banks
              </Link>
              <Link
                href="/hospitals"
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 px-4 rounded-lg text-center font-medium"
              >
                Hospitals
              </Link>
              <Link
                href="/recipients"
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 px-4 rounded-lg text-center font-medium"
              >
                Recipients
              </Link>
              <Link
                href="/donations"
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 px-4 rounded-lg text-center font-medium"
              >
                Donations
              </Link>
              <Link
                href="/blood-stock"
                className="bg-slate-100 hover:bg-slate-200 text-slate-900 py-2 px-4 rounded-lg text-center font-medium"
              >
                Blood Stock
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
