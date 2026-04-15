"use client";

import { useState, useRef, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section>
      <div className="flex justify-between items-center gap-4 p-4 md:p-8 md:px-10">
        
        {/* LOGO */}
        <div>
          <img src="/favicon.ico" alt="logo" className="h-10 w-auto" />
        </div>

        {/* MENU */}
        <div className="hidden md:flex flex-row gap-10 items-center cursor-pointer">
          <nav className="hover:text-orange-600">HOME</nav>
          <nav className="hover:text-orange-600">ABOUT</nav>
          <nav className="hover:text-orange-600">VIRTUAL TOUR</nav>
          <nav className="hover:text-orange-600">IN-PERSON TOUR</nav>
          <nav className="hover:text-orange-600">FLIGHTS</nav>
          <nav className="hover:text-orange-600">STORE</nav>
          <nav className="hover:text-orange-600">BLOG</nav>
          <nav className="hover:text-orange-600">STREET RHYTHM</nav>
        </div>

        <div className="flex flex-row gap-4 items-center">
          
          {/* SIGN BTN */}
          <div>
            <button className="border border-black rounded-4xl px-4 py-2 cursor-pointer">Sign In</button>
          </div>

          {/* MOBILE ICON (NO SWITCHING) */}
          <div className="flex md:hidden cursor-pointer">
            <FaBars size={24} onClick={() => setOpen(true)} />
          </div>

        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div
          ref={menuRef}
          className="flex flex-col gap-4 px-2 border border-b-gray-300 md:hidden relative"
        >
          {/* CLOSE BTN (UNCHANGED POSITION) */}
          <div
            className="text-orange-400 cursor-pointer absolute right-4 p-2"
            onClick={() => setOpen(false)}
          >
            <FaTimes size={24} />
          </div>

          {/* MENU (YOUR HOVER KEPT EXACTLY) */}
          <div className="flex flex-col gap-4 p-3 py-8">
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>HOME</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>ABOUT</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>VIRTUAL TOUR</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>IN-PERSON TOUR</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>FLIGHTS</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>STORE</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>BLOG</nav>
            <nav className="hover:text-orange-600" onClick={() => setOpen(false)}>STREET RHYTHM</nav>
          </div>
        </div>
      )}
    </section>
  );
}