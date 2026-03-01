import AdminLayout from "@/components/dashboard/AdminLayout"
import RevenueChart from "@/components/dashboard/RevenueChart"

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">
        Admin Analytics Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Users" value="1,248" />
        <StatCard title="Active LSAs" value="327" />
        <StatCard title="Monthly Revenue" value="AED 84,300" />
        <StatCard title="Pending Approvals" value="12" alert />
      </div>

      <RevenueChart />
    </AdminLayout>
  )
}

function StatCard({
  title,
  value,
  alert,
}: {
  title: string
  value: string
  alert?: boolean
}) {
  return (
    <div className="backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/20 p-6 rounded-2xl shadow-lg">
      <p className="text-sm text-gray-600 dark:text-gray-300">{title}</p>
      <h2
        className={`text-2xl font-bold mt-2 ${
          alert ? "text-red-500" : ""
        }`}
      >
        {value}
      </h2>
    </div>
  )
}