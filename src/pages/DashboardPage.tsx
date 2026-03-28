import type { Product } from "../types"

interface Props {
  products: Product[]
}

export default function DashboardPage({ products }: Props) {
  const totalProducts = products.length

  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  )

  const outOfStockCount = products.filter(
    (product) => product.quantity === 0
  ).length

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-100 p-5 rounded-xl shadow">
          <p className="text-gray-700">จำนวนรายการสินค้าทั้งหมด</p>
          <h2 className="text-3xl font-bold text-blue-700">{totalProducts}</h2>
        </div>

        <div className="bg-green-100 p-5 rounded-xl shadow">
          <p className="text-gray-700">มูลค่ารวมของสต๊อก</p>
          <h2 className="text-3xl font-bold text-green-700">{totalValue} บาท</h2>
        </div>

        <div className="bg-red-100 p-5 rounded-xl shadow">
          <p className="text-gray-700">สินค้าที่ของหมด</p>
          <h2 className="text-3xl font-bold text-red-700">{outOfStockCount}</h2>
        </div>
      </div>
    </div>
  )
}