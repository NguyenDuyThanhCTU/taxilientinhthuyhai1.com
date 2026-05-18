"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Trang chủ", href: "#trang-chu" },
  { label: "Giới thiệu", href: "#gioi-thieu" },
  { label: "Dịch vụ thuê xe", href: "#dich-vu-thue-xe" },
  { label: "Đặt xe đi tỉnh", href: "#dat-xe-di-tinh" },
  { label: "Đặt xe Taxi", href: "#dat-xe-taxi" },
];

const LOGO_URL =
  "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206305350_d8ab6eb7767fe0ada8af930a3c32ec09.jpg?alt=media&token=a820e7a8-6236-4fe4-9d70-4da19853cb42";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Xử lý hiệu ứng đổi màu Header khi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 font-LexendDeca ${
        isScrolled
          ? "bg-white text-black shadow-lg"
          : "bg-transparent text-white"
      }`}
    >
      {/* ================= DESKTOP NAV ================= */}
      <nav className="hidden lg:flex w-full max-w-[1200px] mx-auto justify-between items-center py-4 px-4">
        <Link href="/" aria-label="Trang chủ">
          <Image
            src={LOGO_URL}
            alt="Thủy Hải Taxi Logo"
            width={200}
            height={50}
            className="object-contain h-auto"
            priority // Ưu tiên load logo cho LCP (SEO)
          />
        </Link>

        <div className="flex items-center gap-6 font-semibold">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-green-500 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* ================= MOBILE NAV ================= */}
      <nav className="block lg:hidden w-full bg-white text-black shadow-lg shadow-slate-200 relative">
        <div className="px-4 flex items-center justify-between h-[70px]">
          {/* Hamburger Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[40px] p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 512 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M432 176H80c-8.8 0-16-7.2-16-16s7.2-16 16-16h352c8.8 0 16 7.2 16 16s-7.2 16-16 16zM432 272H80c-8.8 0-16-7.2-16-16s7.2-16 16-16h352c8.8 0 16 7.2 16 16s-7.2 16-16 16zM432 368H80c-8.8 0-16-7.2-16-16s7.2-16 16-16h352c8.8 0 16 7.2 16 16s-7.2 16-16 16z"></path>
            </svg>
          </button>

          {/* Mobile Logo */}
          <Link
            href="/"
            className="p-2 h-full flex items-center"
            aria-label="Trang chủ"
          >
            <Image
              src={LOGO_URL}
              alt="Thủy Hải Taxi Logo"
              width={150}
              height={40}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        {/* Dropdown Mobile Menu (Đã bổ sung logic ẩn/hiện) */}
        <div
          className={`absolute w-full bg-white transition-all duration-300 overflow-hidden shadow-xl ${
            isMobileMenuOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col px-4 py-2">
            {NAV_LINKS.map((link) => (
              <li
                key={link.href}
                className="border-b last:border-none border-gray-100"
              >
                <Link
                  href={link.href}
                  className="block py-3 font-semibold text-gray-700 hover:text-green-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
