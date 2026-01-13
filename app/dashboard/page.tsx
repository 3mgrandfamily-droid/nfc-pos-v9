"use client"
export const dynamic = "force-dynamic";

import { useStore } from "@/context/StoreContext"
import { ShoppingCart, CreditCard, Package, Users } from "lucide-react"

// Backup UI Components taake build fail na ho
const Card = ({ children, className }: any) => (
  <div className={`p-6 bg-white border rounded-xl shadow-sm ${className}`}>{children}</div>
)
const CardHeader = ({ children, className }: any) => (
  <div className={`flex flex-row items-center justify-between pb-2 ${className}`}>{children}</div>
)
const CardTitle = ({ children, className }: any) => (
  <h3 className={`text-sm font-medium text-gray-500 ${className}`}>{children}</h3>
)
const CardContent = ({ children, className }: any) => (
  <div className={className}>{children}</div>
)

export default function DashboardPage() {
  const store = useStore()

  // Agar build ke waqt store na mile to ye khali screen dikhayega crash nahi karega
  if (!store) {
    return <div className="p-6 text-center">Loading Dashboard...</div>
  }

  const { sales = [], expenses = [], items = [], parties = [] } = store

  // Calculations with safety checks
  const totalSales = sales.reduce((sum: number, sale: any) => sum + (Number(sale.amount) || 0), 0)
  const totalExpenses = expenses.reduce((sum: number, ex: any) => sum + (Number(ex.amount) || 0), 0)

  const stats = [
    { title: "Total Sales", value: `Rs. ${totalSales.toLocaleString()}`, icon: ShoppingCart, color: "text-blue-600" },
    { title: "Total Expenses", value: `Rs. ${totalExpenses.toLocaleString()}`, icon: CreditCard, color: "text-red-600" },
    { title: "Total Items", value: items.length.toString(), icon: Package, color: "text-green-600" },
    { title: "Total Parties", value: parties.length.toString(), icon: Users, color: "text-purple-600" },
  ]

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold tracking-tight text-gray-800">Dashboard Overview</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader>
              <CardTitle>{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-blue-50/50 border-blue-100">
          <CardContent className="pt-6 text-center">
            <p className="text-blue-600 font-medium font-urdu">Naya Sale Record Karein</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50/50 border-red-100">
          <CardContent className="pt-6 text-center">
            <p className="text-red-600 font-medium font-urdu">Akhrajaat Check Karein</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}