import Header from '@/components/layouts/header'
import React from 'react'

export default function LaporanPage() {
  return (
    <div className="p-8">
      <Header />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Revenue Report</h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">This Month</span>
              <span className="font-bold text-gray-900">Rp 45M</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Last Month</span>
              <span className="font-bold text-gray-900">Rp 38M</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">YTD</span>
              <span className="font-bold text-gray-900">Rp 180M</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Occupancy Statistics</h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Total Nights Booked</span>
              <span className="font-bold text-gray-900">156</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Average Occupancy</span>
              <span className="font-bold text-gray-900">78%</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Total Guests</span>
              <span className="font-bold text-gray-900">124</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Popular Reports</h2>
        <div className="space-y-3">
          <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="font-medium text-gray-900">📊 Monthly Revenue Report</div>
            <div className="text-sm text-gray-600 mt-1">Download revenue details each month</div>
          </button>
          <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="font-medium text-gray-900">📈 Occupancy Report</div>
            <div className="text-sm text-gray-600 mt-1">Analyze occupancy rate per property</div>
          </button>
          <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="font-medium text-gray-900">👥 Guest Report</div>
            <div className="text-sm text-gray-600 mt-1">Guest data and statistics</div>
          </button>
          <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="font-medium text-gray-900">💳 Payment Report</div>
            <div className="text-sm text-gray-600 mt-1">Transaction details and payment status</div>
          </button>
        </div>
      </div>
    </div>
  )
}
