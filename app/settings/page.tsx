import React from 'react'

export default function SettingsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage system configuration and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Business Profile */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">📋 Business Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Business Name</label>
              <input
                type="text"
                defaultValue="Villa Management Co."
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                defaultValue="info@villamanagement.com"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                defaultValue="+62-123-456-7890"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900"
              />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
              Save Changes
            </button>
          </div>
        </div>

        {/* System Settings */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">⚙️ System Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-gray-700">Email Notifications</label>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-gray-700">SMS Notifications</label>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-gray-700">Automatic Backup</label>
              <input type="checkbox" className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">👤 User Management</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Admin</p>
                <p className="text-sm text-gray-600">admin@villamanagement.com</p>
              </div>
              <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Frontdesk Staff</p>
                <p className="text-sm text-gray-600">frontdesk@villamanagement.com</p>
              </div>
              <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
            </div>
            <button className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
              + Add User
            </button>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🔒 Security</h2>
          <div className="space-y-3">
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="font-medium text-gray-900">Change Password</div>
              <div className="text-sm text-gray-600 mt-1">Update your password regularly</div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="font-medium text-gray-900">Two-Factor Authentication</div>
              <div className="text-sm text-gray-600 mt-1">Enable extra security for your account</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
