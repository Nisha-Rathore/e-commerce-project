import React from 'react'
const Header = () => {

  return (
    <div>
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
    </div>
  )
}

export default Header