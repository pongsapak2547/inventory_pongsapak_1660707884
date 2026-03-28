import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import DashboardPage from "./pages/DashboardPage"
import ProductsPage from "./pages/ProductsPage"
import { useInventory } from "./hooks/useInventory"

function App() {
  const { products, addProduct, updateQuantity, deleteProduct } = useInventory()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
        <nav className="mb-8 space-x-4 bg-white p-4 rounded-lg shadow">
          <Link to="/" className="text-blue-600 font-bold hover:underline">
            Dashboard
          </Link>
          <Link to="/products" className="text-blue-600 font-bold hover:underline">
            Products
          </Link>
        </nav>

        <div className="w-full max-w-5xl bg-white p-6 rounded-xl shadow-md">
          <Routes>
            <Route path="/" element={<DashboardPage products={products} />} />
            <Route
              path="/products"
              element={
                <ProductsPage
                  products={products}
                  onAdd={addProduct}
                  onUpdateQuantity={updateQuantity}
                  onDelete={deleteProduct}
                />
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App