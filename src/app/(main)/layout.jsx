import Navbar from '@/components/Templates/Navbar'
import React from 'react'

const MainLayout = ({ children }) => {
  return (
    <div className='min-h-screen bg-white relative'>
        {/* Navbar */}
        <div className="pb-16">
            <Navbar />
        </div>

        { children }
    </div>
  )
}

export default MainLayout