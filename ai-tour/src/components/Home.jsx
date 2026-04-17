import React from 'react'
import heroimg from '../assets/WhatsApp Image 2026-02-13 at 00.54.05.jpeg'

function Home() {
  return (
    
    <div>
       <h1 className="text-4xl md:text-5xl font-bold mb-4"> 
            Hi, I'm K.Reponse 
          </h1> 
             <h2 className="text-xl text-gray-400 mb-6"> 
            Full-Stack Developer (MERN Stack) 
          </h2>
   
      <div className='flex justify-center mt-10 relative bg-green-900 '>
        <img className='w-70 h-70' src= {heroimg}alt="profile" />
        <div>
        <h2 className='text-5xl text-white font-bold text-left ml-10 mb-10'>K.Reponse</h2>
        <p className=' text-white text-x1 text-left ml-10 mb-30'>I build modern, scalable, and user-friendly web applications using  
            React, Node.js, and MongoDB. I love turning ideas into real-world  
            digital solutions with clean UI and powerful backend systems</p>
                   {/* Buttons */} 
          <div className="flex gap-4"> 
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg 
transition duration-300 ml-10"> 
              View Projects 
            </button> 
 
            <button className="border border-gray-400 hover:bg-white hover:text
black px-6 py-2 rounded-lg transition duration-300 ml-10"> 
              Contact Me 
            </button> 
          </div>
        </div>
      </div>

      
    </div>
  )
}

export default Home
