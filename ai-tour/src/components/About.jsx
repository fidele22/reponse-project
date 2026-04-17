import React from 'react'
import heroimg from '../assets/WhatsApp Image 2026-02-13 at 00.54.05.jpeg'

function About() {
  return (
    <div className="bg-white text-black min-h-screen p-10">

      <div className="grid md:grid-cols-3 gap-10 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-purple-400 font-semibold">ABOUT ME</p>

          <h1 className="text-5xl font-bold mt-4">
            Hi, I'm <span className="text-purple-400">Reponse</span>
          </h1>

          <h2 className="text-2xl mt-2 text-black">
            Full Stack Web Developer
          </h2>

          <p className="mt-4 text-black">
            I'm passionate developer building modern and responsive websites.
            I enjoy solving problems and creating beautiful UI.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-purple-500 px-6 py-2 rounded-lg">
              Download Resume
            </button>

            <button className="border px-6 py-2 rounded-lg">
              Contact Me
            </button>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center">

          <img  className="rounded-full border-4 border-purple-500"
          src= {heroimg}alt="profile/300"/>

        </div>
{/* QUICK INFO */}

<div className="bg-slate-800 p-6 rounded-xl">

  <h2 className="text-xl font-bold mb-4 text-white">
    Quick Info
  </h2>

  <div className="space-y-4">
    

    <div>
      <h4 className="text-white">Experience</h4>
      <p className='text-white'>2+ Years</p>
    </div>

    <div>
      <h4 className="text-white">Location</h4>
      <p className='text-white'>Rwanda</p>
    </div>

    <div>
      <h4 className="text-white">Email</h4>
      <p className='text-white'>aitourrwanda@gmail.com</p>
    </div>

    <div>
      <h4 className="text-white">Availability</h4>
      <p className="text-white">
        Available for Work
      </p>
    </div>

  </div>

</div>
      </div>
      {/* TECH STACK */}

<div className="mt-16">
  <h2 className="text-2xl font-bold mb-6">Tech Stack</h2>

  <div className="grid md:grid-cols-9 gap-4">

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white ">
      React
    </div>

     <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      Next.js
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      Node.js
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      Tailwind CSS
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      MongoDB
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      JavaScript
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      HTML
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white">
      CSS
    </div>

    <div className="bg-slate-800 p-4 rounded-lg text-center text-white ">
      Git
    </div>

  </div>

</div>

{/* STATS SECTION */}

<div className="mt-16">

  <div className="grid md:grid-cols-4 gap-6">

    {/* Card 1 */}
    <div className="bg-slate-800 p-6 rounded-xl">
      <h1 className="text-3xl font-bold text-white">10+</h1>
      <h3 className="mt-2 text-lg  text-white">Projects Completed</h3>
      <p className="text-white mt-2">
        Built and deployed modern websites
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-slate-800 p-6 rounded-xl">
      <h1 className="text-3xl font-bold text-white">2+</h1>
      <h3 className="mt-2 text-lg  text-white">Years Learning</h3>
      <p className="text-white mt-2">
        Continuously improving skills
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-slate-800 p-6 rounded-xl">
      <h1 className="text-3xl font-bold text-white">100+</h1>
      <h3 className="mt-2 text-lg  text-white">Happy Users</h3>
      <p className="text-white mt-2">
        Created smooth user experiences
      </p>
    </div>

    {/* Card 4 */}
    <div className="bg-slate-800 p-6 rounded-xl">
      <h1 className="text-3xl font-bold text-white">100%</h1>
      <h3 className="mt-2 text-lg  text-white">Passion</h3>
      <p className="text-white mt-2">
        I love building modern apps
      </p>
    </div>

  </div>

</div>
      
    </div>
    

  )
}

export default About
