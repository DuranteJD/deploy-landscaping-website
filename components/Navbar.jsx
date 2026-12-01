import React from 'react'
import Link from 'next/link';
import Image from 'next/image';


const Navbar = () => {
  return (
    <div>
      <div className="navbar relative shadow-sm">
  <div className="navbar-start">
    <div className="dropdown static">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-lg dropdown-content absolute left-0 right-0 top-full z-10 w-full rounded-none bg-base-100 p-0 shadow [&_a]:justify-center [&_a]:rounded-none [&_a]:py-5 [&_a]:text-lg">
        <li><Link
      href="/services/landscaping">Landscaping</Link></li>
        <li><Link
      href="/services/hardscaping">Hardscaping</Link></li>
              <li><Link
      href="/services/landscape-design">Design</Link></li>
        <li><Link
      href="/services/planting">Planting</Link></li>
        <li><Link
      href="/Reviews">Reviews</Link></li>
        <li><Link
      href="/About">About</Link></li>
      </ul>
    </div>

    {/* LOGO */}
    <a href="/" className='bt btn-ghost' >
  <Image
    src="/logo.webp"
    alt="External Website"
    width={150}
    height={50}
  />
</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        <li><Link
      href="/services/landscaping">Landscaping</Link></li>
        <li><Link
      href="/services/hardscaping">Hardscaping</Link></li>
              <li><Link
      href="/services/landscape-design">Design</Link></li>
        <li><Link
      href="/services/planting">Planting</Link></li>
        <li><Link
      href="/Reviews">Reviews</Link></li>
        <li><Link
      href="/About">About</Link></li>
    </ul>
  </div>
  <div className="navbar-end">
    <button className='btn btn-primary rounded-none'> Quote Here </button>
  </div>
</div>
    </div>
  )
}

export default Navbar
