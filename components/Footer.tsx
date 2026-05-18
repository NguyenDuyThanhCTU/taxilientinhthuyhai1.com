import React from "react";
import Image from "next/image";
import BookingForm from "./BookingForm";

const BG_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206183312_1f3aac1b34b62de55ae988981fd31129.jpg?alt=media&token=c3eaaeb0-3f95-4092-8cff-e6d719df1e57";

export default function Footer() {
  return (
    <footer id="dat-xe-taxi" className="w-full relative">
      {/* Background Image với Overlay tối */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url('${BG_IMAGE_URL}')` }}
      />
      <div className="absolute top-0 w-full h-full bg-black opacity-80" />

      {/* CTA Bar (Màu Vàng) */}
      <div className="w-full bg-[#d69d0a] text-white py-4 px-6 md:px-20 relative z-10 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
          <div className="text-lg text-center md:text-left">
            <span className="font-semibold">Tổng Đài GỌI Xe Taxi: </span>
            <a className="font-bold hover:underline" href="tel:0981064061">
              0981 064 061
            </a>{" "}
            -{" "}
            <a href="tel:0382 606 775" className="font-bold hover:underline">
              0382 606 775
            </a>
            <p className="text-sm mt-1">
              Để đặt xe vui lòng kết nối trực tiếp với chúng tôi qua:
            </p>
          </div>

          <div className="flex gap-10">
            <a
              href="tel:0981064061"
              className="flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <span className="mt-1 font-semibold text-sm">0981.064.061</span>
            </a>
            <a
              href="#"
              className="flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <span className="mt-1 font-semibold text-sm">Messenger</span>
            </a>
            <a
              href="#"
              className="flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <span className="mt-1 font-semibold text-sm">Zalo</span>
            </a>
          </div>
        </div>
      </div>

      {/* Thông tin liên hệ & Form đặt xe */}
      <div className="relative z-10 px-6 md:px-20 py-16 text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Cột trái: Thông tin */}
          <div>
            <h2 className="text-3xl font-bold mb-6 text-yellow-500">
              Liên Hệ Chúng Tôi
            </h2>
            <p className="leading-relaxed mb-6 text-gray-200 text-justify">
              Taxi Liên Tỉnh Thủy Hải chuyên cung cấp các dịch vụ xe đưa đón sân
              bay, đón khám chữa bệnh các tỉnh thành, xe hợp đồng du lịch và tổ
              chức tour du lịch, xe cưới hỏi. Sở hữu dàn xe 4, 7, 16 chỗ sang
              trọng với cam kết giá rẻ nhất và chất lượng phục vụ hàng đầu.
            </p>
            <div className="space-y-3 font-semibold text-lg">
              <p>
                Hotline / Zalo:{" "}
                <a
                  href="tel:0981064061"
                  className="text-yellow-400 hover:underline"
                >
                  0981 064 061
                </a>
                -{" "}
                <a
                  href="tel:0382 606 775"
                  className="text-yellow-400 hover:underline"
                >
                  0382 606 775
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:phanthanhthuytsag80@gmail.com"
                  className="text-yellow-400 hover:underline"
                >
                  phanthanhthuytsag80@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Cột phải: Form đặt xe (Gọi component đã tách) */}
          <div className="flex justify-center md:justify-end">
            <BookingForm />
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="relative z-10 flex justify-center items-center text-center px-2 py-5 bg-green-800 text-white text-sm font-light border-t border-green-900">
        <p className="pr-3">© 2026 Thủy Hải Taxi. All Rights reserved.</p>
      </div>
    </footer>
  );
}
