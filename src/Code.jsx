import React from "react";
import { Menu, Smartphone, Laptop, Headphones, Watch, Camera, Tv, Tablet } from "lucide-react";

export default function EcommerceDashboard() {
  const [isOpen, setIsOpen] = React.useState(true);

  const gadgets = [
    { name: "Smartphones", icon: <Smartphone className="w-5 h-5" /> },
    { name: "Laptops", icon: <Laptop className="w-5 h-5" /> },
    { name: "Headphones", icon: <Headphones className="w-5 h-5" /> },
    { name: "Smartwatches", icon: <Watch className="w-5 h-5" /> },
    { name: "Cameras", icon: <Camera className="w-5 h-5" /> },
    { name: "Televisions", icon: <Tv className="w-5 h-5" /> },
    { name: "Tablets", icon: <Tablet className="w-5 h-5" /> },
  ];

  const stats = [
    { title: "Total Sales", value: "$45,230" },
    { title: "Orders", value: "1,245" },
    { title: "Customers", value: "980" },
    { title: "Products", value: "120" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? "w-64" : "w-20"
        } bg-white shadow-md transition-all duration-300 flex flex-col`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className={`text-xl font-bold ${!isOpen && "hidden"}`}>E-Shop</h1>
          <button onClick={() => setIsOpen(!isOpen)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-3">
            {gadgets.map((gadget, i) => (
              <li
                key={i}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer"
              >
                {gadget.icon}
                {isOpen && <span className="font-medium">{gadget.name}</span>}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search products..."
              className="border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all"
            >
              <h3 className="text-gray-500 text-sm">{item.title}</h3>
              <p className="text-2xl font-bold mt-2">{item.value}</p>
            </div>
          ))}
        </main>

        {/* Product Section */}
        <section className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-all"
              >
                <div className="h-32 bg-gray-200 rounded-lg mb-3"></div>
                <h4 className="font-semibold">Product {i + 1}</h4>
                <p className="text-gray-500 text-sm">$ {(100 + i * 20).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
