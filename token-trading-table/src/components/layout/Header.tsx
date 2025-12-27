"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { HeaderProps } from "../../interfaces/headerProps";
import Button from "@/components/common/Button";
import Image from "next/image";

interface MenuItem {
  label: string;
  path: string;
}

const Header: React.FC<HeaderProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    const handleScroll = () => {
      if (!isMountedRef.current) return;
      
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => {
      isMountedRef.current = false;
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const headerMenuItems: MenuItem[] = [
    { label: "About", path: "/#about" },
    { label: "Services", path: "/#services" },
    { label: "Why Choose Us", path: "/#why-choose-us" },
    { label: "Technologies", path: "/#technologies" },
    { label: "Products", path: "/#products" },
  ];

  const toggleMobileMenu = useCallback(() => {
    if (!isMountedRef.current) return;
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    if (!isMountedRef.current) return;
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 mx-auto px-4 py-3 flex justify-center z-50 transition-all duration-300 ease-in-out ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between w-full max-w-6xl">
        <div className="flex items-center gap-1">
          <Button
            redirectUrl="/#home"
            label=""
            className="rounded-lg flex items-center justify-center hover:scale-105 transition-transform duration-300"
            icon={
              <Image
                src="/assets/logos/main-logo.png"
                alt="main logo"
                width={80}
                height={80}
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-20 lg:h-20"
              />
            }
          />
          <Button
            redirectUrl="/#home"
            label="ADWAVE TECH"
            className="font-display text-lg sm:text-xl md:text-2xl lg:text-xl font-bold text-[#0F172A] hidden xs:block hover:text-[#14B8A6] transition-colors duration-300"
          />
        </div>

        <ul className="hidden lg:flex items-center gap-8">
          {headerMenuItems?.map((menu: MenuItem, index: number) => (
            <li
              key={menu.path ? menu.path : index}
              className="group relative cursor-pointer"
            >
              <Button
                label={menu.label}
                redirectUrl={menu.path}
                className="font-body tracking-wide text-[#0F172A] group-hover:text-[#14B8A6] transition-all duration-300 transform group-hover:scale-105 inline-block bg-transparent border-none shadow-none hover:shadow-none p-0"
              />
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#14B8A6] group-hover:w-full transition-all duration-300 ease-out"></div>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center">
          <Button
            htmlType="button"
            label="Contact Us"
            redirectUrl="/#contact"
            className="group relative font-heading bg-[#14b8a6] hover:bg-[#0ea5a1] text-white px-5 py-2.5 rounded-xl font-semibold text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden after:absolute after:inset-0 after:bg-white/20 after:transform after:-skew-x-12 after:-translate-x-full hover:after:translate-x-full after:transition-transform after:duration-700 after:ease-out"
          />
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleMobileMenu();
          }}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 hover:bg-white shadow-md border border-gray-200 transition-all duration-300 transform hover:scale-105 active:scale-95"
          type="button"
          aria-label="Toggle mobile menu"
        >
          <svg
            className={`w-6 h-6 text-[#14B8A6] transition-all duration-300 ease-out ${
              isMobileMenuOpen ? "rotate-180 scale-110" : "rotate-0 scale-100"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{
              transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }}
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
                className="transition-all duration-300"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
                className="transition-all duration-300"
              />
            )}
          </svg>
        </button>
      </nav>

      <div 
        className={`lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          closeMobileMenu();
        }}
      />
      
      <div
        className={`lg:hidden fixed top-0 left-0 w-full bg-white shadow-2xl transform transition-all duration-300 ease-out z-50 flex flex-col ${
          isMobileMenuOpen
            ? "translate-x-0 opacity-100"
            : "-translate-x-full opacity-0"
        }`}
        style={{
          height: '100vh',
          minHeight: '100vh',
          transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          willChange: 'transform, opacity'
        }}
      >
        <div className="flex-shrink-0 flex items-center justify-between p-6 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-1">
            <Image
              src="/assets/logos/main-logo.png"
              alt="main logo"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <span className="font-display text-lg font-bold text-[#0F172A]">ADWAVE TECH</span>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              closeMobileMenu();
            }}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            type="button"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 px-6 py-6 bg-white overflow-y-auto">
          <ul className="space-y-2">
            {headerMenuItems?.map((menu: MenuItem, index: number) => (
              <li 
                key={menu.path ? menu.path : index}
                className={`transform transition-all duration-200 ease-out ${
                  isMobileMenuOpen 
                    ? "translate-x-0 opacity-100" 
                    : "-translate-x-4 opacity-0"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${index * 100}ms` : `${(headerMenuItems.length - index) * 50}ms`
                }}
              >
                <Button
                  label={menu.label}
                  redirectUrl={menu.path}
                  className="block font-body text-lg text-[#0F172A] hover:text-[#14B8A6] transition-all duration-300 py-3 px-4 rounded-lg bg-white border-none shadow-none hover:shadow-none hover:bg-gray-50 text-left w-full font-semibold"
                  onClick={closeMobileMenu}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
