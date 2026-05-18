"use client";
import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react"; // Thay Menu bằng Phone cho nút trái hợp lý hơn, hoặc giữ Menu tùy bạn
import Image from "next/image";
import Link from "next/link";

interface FloatingButtonsProps {
  Config: Array<any>;
}

export default function FloatingButtons() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Danh sách các kênh Social (Thay link thật của bạn vào href)

  return (
    <>
      {/* 1. Nút Liên Hệ Đặt Phòng (Giữ nguyên bên trái) */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
        {/* 1. Tin nhắn gợi ý (Tooltip) */}
        <div className="bg-white text-slate-800 text-xs font-bold px-4 py-2 rounded-lg shadow-lg relative animate-bounce ml-2 border border-gray-100">
          Bạn cần hỗ trợ?
          <div className="absolute -bottom-1 left-4 w-3 h-3 bg-white border-b border-r border-gray-100 transform rotate-45"></div>
        </div>

        {/* 2. Hotline 1: Liên Hệ Đặt Xe/Phòng */}
        <Link
          href={`tel:0981064061`}
          className="bg-[#ff3300] hover:bg-[#e62e00] text-white flex items-center gap-3 px-5 py-3 rounded-full shadow-xl transition-all transform hover:scale-105 group w-full sm:w-auto"
        >
          <div className="relative">
            <Phone size={20} fill="currentColor" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border-2 border-[#ff3300]"></span>
            </span>
          </div>
          <span className="font-bold text-sm uppercase tracking-wide">
            Liên Hệ Đặt Xe
          </span>
        </Link>

        {/* 3. Hotline 2: Hỗ trợ kỹ thuật/Cứu hộ */}
        <Link
          href={`tel:0382606775`}
          className="bg-blue-600 hover:bg-blue-800 text-white flex items-center gap-3 px-5 py-3 rounded-full shadow-xl transition-all transform hover:scale-105 group w-full sm:w-auto"
        >
          <div className="relative">
            <Phone size={20} fill="currentColor" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500 border-2 border-jac-blue"></span>
            </span>
          </div>
          <span className="font-bold text-sm uppercase tracking-wide">
            Liên hệ Hotline
          </span>
        </Link>
      </div>

      {/* 2. Cụm nút bên phải (Socials + ScrollTop) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        {/* Danh sách Social Buttons */}

        {/* Nút Scroll To Top (Chỉ hiện khi cuộn) */}
        <button
          onClick={scrollToTop}
          className={`w-12 h-12 bg-slate-800 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary transition-all duration-300 transform ${
            showScroll
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-10 scale-0 pointer-events-none h-0 w-0 overflow-hidden m-0 p-0"
            // Khi ẩn thì thu gọn lại để social buttons không bị đẩy lên quá cao
          }`}
        >
          <ArrowUp size={24} />
        </button>
      </div>
    </>
  );
}
