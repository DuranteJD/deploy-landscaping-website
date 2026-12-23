"use client";

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link';
import Image from 'next/image';

const links = [
  { href: "/services/landscaping", label: "Landscaping" },
  // { href: "/services/hardscaping", label: "Hardscaping" },
  { href: "/services/landscape-design", label: "Design" },
  { href: "/services/planting", label: "Planting" },
  { href: "/services/cleanups", label: "Cleanups" },
  { href: "/services/maintenance", label: "Maintenance" },
  { href: "/services/on-demand", label: "On-Demand" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // While the mobile menu is open, close it on Escape or a tap outside
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Close the mobile menu when keyboard focus moves past it
  const onBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  };

  return (
    <header>
      <nav aria-label="Main" className="navbar relative shadow-sm">
        <div className="navbar-start">
          <div ref={menuRef} onBlur={onBlur} className="lg:hidden">
            <button
              ref={buttonRef}
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="btn btn-ghost"
            >
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </button>
            {open && (
              <ul className="menu menu-lg absolute left-0 right-0 top-full z-10 w-full rounded-none bg-base-100 p-0 shadow [&_a]:justify-center [&_a]:rounded-none [&_a]:py-5 [&_a]:text-lg">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* LOGO */}
          <Link href="/">
            <Image
              src="/logo.webp"
              alt="Carmelo’s Landscaping LLC home"
              width={150}
              height={50}
            />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end">
          <a href="https://clienthub.getjobber.com/hubs/8d590961-883f-432b-8956-e69cda085007/public/requests/2327846/new" className='btn btn-primary rounded-none'> Get Quote</a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
