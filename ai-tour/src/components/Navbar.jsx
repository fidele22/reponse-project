import React from 'react'

function Navbar() {
  return (
    <div className='m-0'>

    <nav className='flex justify-between p-5 shadow-2xl'>
        {/* navigation log */}
        <div>
<h1 className=''><span className='text-3xl text-blue-700'>K</span>Reponse</h1>
        </div>
        {/* navigation links */}
        <div>
            <ul className='flex gap-6'>
                <li className='text-orange-900 hover:text-red-600 cursor-pointer '>Home</li>
                <li  className='text-orange-900 hover:text-red-600 cursor-pointer'>About</li>
                <li className='text-orange-900 hover:text-red-600 cursor-pointer'>My Loog</li>
                <li className='text-orange-900 hover:text-red-600 cursor-pointer'>Contact Me</li>
            </ul>
        </div>

    </nav>

    </div>
  )
}

export default Navbar

