import React from 'react'

const Dashboard = () => {
       const stats = [
         { title: "Total Sales", value: "$45,230" },
         { title: "Orders", value: "1,245" },
         { title: "Customers", value: "980" },
         { title: "Products", value: "120" },
       ];

  return (
    <div>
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
  )
}

export default Dashboard