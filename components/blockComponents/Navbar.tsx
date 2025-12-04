"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// TypeScript Interfaces
interface DropdownOption {
  id: string;
  label: string;
  href: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  dropdown?: DropdownOption[];
}

const Navbar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const navData: NavItem[] = [
    { id: '1', label: 'Home', href: '/' },
    { id: '2', label: 'About', href: '/about' },
    { id: '3', label: 'Services', href: '/services' },
    {
      id: '4',
      label: 'Facilities',
      href: '/facilities',
      dropdown: [
        { id: '4-1', label: 'Kids Activity Zone', href: '/facilities/kids-activity-zone' },
        { id: '4-2', label: 'Conference Halls', href: '/facilities/conference-halls' },
        { id: '4-3', label: 'Swimming Pool', href: '/facilities/swimming-pool' },
        { id: '4-4', label: 'Special Events', href: '/facilities/special-events' },
        { id: '4-5', label: 'Health Clubs', href: '/facilities/health-clubs' },
        { id: '4-6', label: 'WildLife', href: '/facilities/wildlife-exploration' },
      ],
    },
    {
      id: '5',
      label: 'Amenities',
      href: '/amenities',
      dropdown: [
        { id: '5-1', label: 'Indoor Activities', href: '/facilities/indoor-activities' },
        { id: '5-2', label: 'Outdoor Activities', href: '/facilities/outdoor-activities' },
      ],
    },
    { id: '6', label: 'Contact', href: '/contact' },
  ];

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    if (currentScrollY < lastScrollY) setIsVisible(true);
    else if (currentScrollY > lastScrollY && currentScrollY > 100) setIsVisible(false);
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', throttledScroll, { passive: true });
    return () => window.removeEventListener('scroll', throttledScroll);
  }, [handleScroll]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const isActive = (href: string) => pathname === href;

  const renderNavLink = (item: NavItem) => {
    const isItemActive = isActive(item.href);
    const hasDropdown = !!item.dropdown;
    const isDropdownOpen = activeDropdown === item.id;

    return (
      <div key={item.id} className="relative group">
        {hasDropdown ? (
          <button
            onClick={() => toggleDropdown(item.id)}
            className="relative inline-flex items-center gap-1 px-4 py-2 transition-colors duration-200 font-medium text-white cursor-pointer"
          >
            <span className="relative">
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D4A76A] transition-all duration-300 origin-left ${isItemActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
              />
            </span>
            <svg
              className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : 'rotate-0'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        ) : (
          <Link
            href={item.href}
            className="relative inline-block px-4 py-2 transition-colors duration-200 font-medium text-white"
          >
            <span className="relative">
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D4A76A] transition-all duration-300 origin-left ${isItemActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
              />
            </span>
          </Link>
        )}

        {item.dropdown && (
          <div
            className={`absolute left-0 top-full mt-1 w-56 bg-white/90 backdrop-blur-md rounded-lg shadow-xl z-50 border border-white/20 overflow-hidden transition-all duration-300 transform ${isDropdownOpen
              ? 'opacity-100 scale-100 translate-y-0'
              : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
              }`}
          >
            <ul className="py-2">
              {item.dropdown.map((dropdownItem) => {
                const isDropdownItemActive = isActive(dropdownItem.href);
                return (
                  <li key={dropdownItem.id}>
                    <Link
                      href={dropdownItem.href}
                      className={`group/item relative block px-4 py-3 text-sm transition-colors duration-200 ${isDropdownItemActive ? 'text-white' : 'text-gray-700'
                        }`}
                      onClick={() => {
                        setActiveDropdown(null);
                        closeMobileMenu();
                      }}
                    >
                      <span className="relative inline-block">
                        {dropdownItem.label}
                        <span
                          className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-[#D4A76A] transition-all duration-300 origin-left ${isDropdownItemActive ? 'scale-x-100' : 'scale-x-0 group-hover/item:scale-x-100'
                            }`}
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const renderMobileNavLink = (item: NavItem) => {
    const isItemActive = isActive(item.href);

    return (
      <div key={item.id} className="relative">
        <Link
          href={item.href}
          className={`px-4 py-3 transition-colors duration-200 font-medium border-b border-white/10 flex items-center gap-2 ${isItemActive ? 'text-[#D4A76A]' : 'text-white hover:text-[#D4A76A]'
            }`}
          onClick={closeMobileMenu}
        >
          {item.label}
        </Link>

        {item.dropdown && (
          <div className="bg-white/10 ml-4 mt-1 rounded-lg">
            {item.dropdown.map((dropdownItem) => {
              const isDropdownItemActive = isActive(dropdownItem.href);
              return (
                <Link
                  key={dropdownItem.id}
                  href={dropdownItem.href}
                  className={`px-4 py-2 transition-colors duration-200 text-sm border-b border-white/5 flex items-center gap-2 ${isDropdownItemActive
                    ? 'text-[#D4A76A]'
                    : 'text-white/80 hover:text-[#D4A76A]'
                    }`}
                  onClick={closeMobileMenu}
                >
                  {dropdownItem.label}
                </Link>
              );
            })}</div>
        )}
      </div>
    );
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-40
          transition-transform duration-300 ease-in-out
          ${hasMounted && !isVisible ? '-translate-y-full' : 'translate-y-0'}
        `}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-md border-b border-white/20" />

        <div className="relative w-full">
          <div className="flex justify-between items-center py-4">
            <div className="shrink-0 z-10 flex items-center gap-3 px-8">
              <Image
                src="/images/logo-1.png"
                alt="Lavita Logo"
                width={40}
                height={40}
                className="object-contain"
              />
              <Link href="/" className="flex flex-col">
                <h1 className="font-semibold text-white text-4xl logo leading-none">Lavita</h1>
                <span className="text-[#D4A76A] text-xs tracking-widest">MALAM JABBA</span>
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-8 px-8">
              <div className="flex items-center space-x-4 xl:space-x-8">
                {navData.map(renderNavLink)}
              </div>

              <Link
                href="/memberships"
                className="relative px-8 py-3 overflow-hidden border-[3px] border-yellow-400 hover:border-white text-white font-semibold text-base whitespace-nowrap group hover:scale-105 transition-all duration-300"
              >
                <span className="relative z-10">Become a Member</span>
                <span className="absolute inset-0 bg-[#D4A76A] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
              </Link>
            </div>

            <div className="lg:hidden flex items-center z-50 px-8">
              <button
                onClick={toggleMobileMenu}
                className="p-2 text-white hover:text-[#D4A76A] transition-colors duration-200"
                aria-label="Toggle menu"
              >
                <div className="w-6 h-6 flex flex-col justify-between">
                  <span
                    className={`w-full h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2.5' : ''
                      }`}
                  />
                  <span
                    className={`w-full h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                      }`}
                  />
                  <span
                    className={`w-full h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''
                      }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={toggleMobileMenu} />

        <div
          className={`absolute top-0 right-0 h-full w-80 bg-black/90 backdrop-blur-md border-l border-white/20 transform transition-transform duration-300 ease-out overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div className="p-6 min-h-full">
            <div className="flex justify-end mb-8">
              <button
                onClick={toggleMobileMenu}
                className="p-2 text-white hover:text-[#D4A76A] transition-colors duration-200"
                aria-label="Close menu"
              >
                <div className="w-6 h-6">
                  <span className="w-full h-0.5 bg-white rotate-45 translate-y-0.5 block" />
                  <span className="w-full h-0.5 bg-white -rotate-45 -translate-y-0.5 block" />
                </div>
              </button>
            </div>

            <div className="space-y-2">{navData.map(renderMobileNavLink)}</div>

            <div className="mt-8 pb-8">
              <Link
                href="/memberships"
                className="relative block w-full px-8 py-3 overflow-hidden border-[3px] border-yellow-400 hover:border-white text-white font-semibold text-base text-center group hover:scale-105 transition-all duration-300"
                onClick={closeMobileMenu}
              >
                <span className="relative z-10">Become a Member</span>
                <span className="absolute inset-0 bg-[#D4A76A] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;