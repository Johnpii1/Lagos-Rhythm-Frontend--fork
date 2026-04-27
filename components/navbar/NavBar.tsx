"use client";

import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/navbar";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-orange-600 shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="relative">
        <div className="flex justify-between items-center gap-4 p-4 md:px-10">

          {/* LOGO */}
          <Image src="/logo/logo.png" alt="logo" width={40} height={40} />

          {/* DESKTOP MENU */}
          <div className="hidden md:flex flex-row gap-10 items-center cursor-pointer text-sm font-medium text-white">
            {navLinks.map((item) => {
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.label}
                  href={item.path}
                  className={`transition ${
                    isActive
                      ? "text-orange-600 font-semibold"
                      : "hover:text-orange-600"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-row gap-4 items-center">

            {/* SIGN BTN */}
            <Button
              variant="outline"
              className="cursor-pointer bg-transparent text-white"
            >
              Sign In
            </Button>

            {/* MOBILE ICON */}
            <div className="flex text-white md:hidden cursor-pointer">
              <Menu size={24} onClick={() => setOpen(!open)} />
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          ref={menuRef}
          className={`absolute top-0 left-0 w-full md:hidden bg-black text-white flex flex-col z-50
          transform transition-all duration-150 ease-out
          ${
            open
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-5 pointer-events-none"
          }`}
        >
          {/* CLOSE BTN */}
          <div
            className="flex justify-end p-4 text-orange-400 cursor-pointer"
            onClick={() => setOpen(false)}
          >
            <X size={28} />
          </div>

          {/* MENU ITEMS (STAGGER ANIMATION) */}
          <div className="flex flex-col gap-6 px-4 pb-6 text-sm font-medium">
            {navLinks.map((item, index) => (
              <div
                key={item.label}
                onClick={() => setOpen(false)}
                className={`
                  hover:text-orange-600 cursor-pointer
                  transition-all duration-300 ease-out
                  ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
                `}
                style={{
                  transitionDelay: open ? `${index * 80}ms` : "0ms",
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>

      </nav>
    </div>
  );
}