import { useState } from "react"
import type { Product } from "../types"

interface Props {
  products: Product[]
  onAdd: (name: string, price: number, quantity: number) => void
  onUpdateQuantity: (id: number, change: number) => void
  onDelete: (id: number) => void
}

export default function ProductsPage({
  products,
  onAdd,
  onUpdateQuantity,
  onDelete,
}: Props) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [quantity, setQuantity] = useState("")
  const [search, setSearch] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || Number(price) <= 0 || Number(quantity) < 0) {
      alert("กรุณากรอกข้อมูลให้ถูกต้อง")
      return
    }

    onAdd(name, Number(price), Number(quantity))
    setName("")
    setPrice("")
    setQuantity("")
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6">จัดการสินค้า</h1>

      {/* ฟอร์มเพิ่มสินค้า */}
      <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-3 mb-6">
        <input
          type="text"
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-lg px-3 py-2"
        />

        <input
          type="number"
          placeholder="ราคา"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border rounded-lg px-3 py-2"
        />

        <input
          type="number"
          placeholder="จำนวนเริ่มต้น"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border rounded-lg px-3 py-2"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700"
        >
          เพิ่มสินค้า
        </button>
      </form>

      {/* search */}
      <input
        type="text"
        placeholder="ค้นหาสินค้า..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 mb-6"
      />

      {/* list */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">ไม่พบสินค้า</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className={`border rounded-xl p-4 shadow ${
                product.quantity === 0 ? "bg-red-50" : "bg-white"
              }`}
            >
              <h2 className="text-lg font-bold">{product.name}</h2>
              <p>ราคา: {product.price}</p>
              <p>จำนวน: {product.quantity}</p>

              {product.quantity === 0 && (
                <span className="text-red-600 text-sm">สินค้าหมด</span>
              )}

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => onUpdateQuantity(product.id, 1)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => onUpdateQuantity(product.id, -1)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  -
                </button>

                <button
                  onClick={() => onDelete(product.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}