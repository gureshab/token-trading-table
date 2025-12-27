"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/common/Button";

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "Services",
      items: [
        { label: "App Development", path: "/#services" },
        { label: "Game Development", path: "/#services" },
        { label: "Web Development", path: "/#services" },
        { label: "Digital Marketing", path: "/#services" },
        { label: "SEO & SEM", path: "/#services" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", path: "/#about" },
        { label: "Contact Us", path: "/#contact" },
      ],
    },
    {
      title: "Legal",
      items: [
        {
          label: "Privacy Policy",
          path: "/privacy-policy",
        },
        {
          label: "Terms & Conditions",
          path: "/terms-and-conditions",
        },
        {
          label: "Cancellation & Refund Policy",
          path: "/cancellation-and-refund-policy",
        },
      ],
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: (
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      href: "https://www.linkedin.com/company/adwavetech/",
    },
    {
      name: "X (Twitter)",
      icon: (
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      href: "https://x.com/AdwaveTech_",
    },
    {
      name: "Facebook",
      icon: (
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      href: "https://www.facebook.com/adwavetech/",
    },
    {
      name: "Instagram",
      icon: (
        <svg
          className="w-4 h-4 sm:w-5 sm:h-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
      href: "https://www.instagram.com/adwavetech.in/",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden z-0">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-[#14B8A6]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-[#14B8A6]/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 px-4 sm:px-8 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 mb-12 sm:mb-16">
            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                  <Image
                    src="/assets/logos/main-logo.png"
                    alt="ADWAVE TECH Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    ADWAVE TECH
                  </h3>
                  <p className="font-body text-[#14B8A6] text-xs sm:text-sm font-medium">
                    Smart Tech & Marketing
                  </p>
                </div>
              </div>

              <p className="font-body text-sm sm:text-base text-gray-300 leading-relaxed max-w-md">
                Transform your business with cutting-edge technology and
                innovative digital marketing solutions. Ride the wave of smart
                tech & marketing with ADWAVE TECH.
              </p>

              <div className="flex gap-3 sm:gap-4">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-[#14B8A6] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg overflow-hidden"
                    title={social.name}
                  >
                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                    <span className="relative z-10">{social.icon}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                {footerLinks.map((section, idx) => (
                  <div key={idx} className="space-y-3 sm:space-y-4">
                    <h4 className="font-heading font-semibold text-white text-base sm:text-lg border-b border-[#14B8A6]/30 pb-2">
                      {section.title}
                    </h4>
                    <ul className="space-y-2 sm:space-y-3">
                      {section.items.map((item, i) => (
                        <li key={i}>
                          <Button
                            label={item.label}
                            redirectUrl={item.path}
                            className="font-body text-sm sm:text-base text-gray-300 hover:text-[#14B8A6] transition-all duration-300 hover:translate-x-1 inline-block text-left w-full bg-transparent border-none shadow-none hover:shadow-none p-0"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 border-t border-gray-700/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
              <p className="font-body text-xs sm:text-sm text-gray-400">
                © 2025 ADWAVE TECH. All rights reserved.
              </p>
              <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm">
                <span className="font-body text-gray-400">Made in India</span>
                <div className="w-1 h-1 bg-[#14B8A6] rounded-full"></div>
                <span className="font-body text-[#14B8A6] font-medium">
                  Delhi NCR
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
