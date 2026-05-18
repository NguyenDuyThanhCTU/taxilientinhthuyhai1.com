import React from "react";
import Image from "next/image";
import BookingForm from "./BookingForm";

const HERO_BG_URL =
  "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Cau-can-tho-tuonglamphotos.jpg?alt=media&token=ca5e4b05-1364-4082-819e-6bcb4012d94c";

export default function HeroSection() {
  return (
    <section id="trang-chu" className="relative w-full h-[100vh] lg:h-[80vh]">
      {/* Ảnh nền Cầu Cần Thơ */}
      <Image
        src={HERO_BG_URL}
        alt="Taxi Liên Tỉnh Cần Thơ - Background"
        fill
        priority // Ưu tiên tải ảnh này vì nó là Largest Contentful Paint (LCP)
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Lớp phủ chứa Form đặt xe */}
      <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
        {/* Truyền prop isTransparent={true} để kích hoạt style bán trong suốt */}
        <BookingForm isTransparent={true} />
      </div>
    </section>
  );
}
