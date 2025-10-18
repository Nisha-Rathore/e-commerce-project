import React from 'react'
import Sidebar from './layouts/Sidebar'
import Header from './layouts/Header'
import Dashboard from '../views/Dashboard'

const Layout = () => {
  return (
    <div>
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <Sidebar />
            {/* Main Content */}
             <div className="flex-1 flex flex-col">
                 {/* Top Navbar */}
                 <Header />
                  {/* Dashboard Content */}
                  <Dashboard />
             </div>
        </div>
    </div>
  )
}

export default Layout