"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Briefcase, FolderGit2, NotebookPen, Dices, BookOpenText, TextAlignStart, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home", icon: User },
    { href: "/resume", label: "Experience", icon: Briefcase },
    { href: "/projects", label: "All Works", icon: TextAlignStart },
    { href: "/scripts", label: "Scripts", icon: NotebookPen },
    { href: "/game-design", label: "Game Design", icon: Dices },
    { href: "/prose-fiction", label: "Prose Fiction", icon: BookOpenText },
  ];
  const [isActive,  setIsActive] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isActive) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !navbarRef.current?.contains(event.target)) {
        setIsActive(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isActive]);

  function toggleDropdown() {
    setIsActive((active) => !active);
  }

  return (
    <nav ref={navbarRef} className="fixed top-0 left-0 right-0 z-50 bg-beige backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="font-bold text-xl text-gray-900">
              Connor Wray
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-green-800"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="flex md:hidden space-x-8">
            <button onClick={toggleDropdown} id="dropdownNavbarLink" data-dropdown-toggle="dropdownNavbar" className="flex items-center justify-between w-full text-gray-700 rounded">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
      <div id="dropdownNavbar" onClick={toggleDropdown} className={isActive ? "z-10 block border-t-2 bg-beige w-full" : "z-10 hidden bg-beige w-full"} >
              {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 text-2xl font-medium border-b-2 border-gray-500 transition-colors ${
                    isActive
                      ? "text-green-800"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  <Icon size={18} />
                  <span className="inline">{link.label}</span>
                </Link>
              );
            })}
            </div>
    </nav>
  );
}