import React from "react";
import Image from "next/image";

// Mảng dữ liệu các tuyến đường (Tách ra để dễ quản lý, thêm sửa xóa sau này)
const PRICING_DATA = [
  {
    destination: "Long Xuyên – Châu Đốc",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Long%20Xuy%C3%AAn%20%E2%80%93%20Ch%C3%A2u%20%C4%90%E1%BB%91c.jpg?alt=media&token=a4bcc963-a4ab-4026-b71a-0b8460e2034d",
  },
  {
    destination: "Rạch Giá",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/R%E1%BA%A1ch%20Gi%C3%A1.jpg?alt=media&token=5420d763-87eb-45e9-9ff6-1a893e828aa0",
  },
  {
    destination: "Sóc Trăng",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/S%C3%B3c%20Tr%C4%83ng.jpg?alt=media&token=841e333c-b33c-46ac-875b-aea6b5b747ce",
  },
  {
    destination: "Bạc Liêu",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/bac-lieu-co-gi.jpg?alt=media&token=b9f949c0-fea2-40a2-a124-0a3619fdc930",
  },
  {
    destination: "Cà Mau",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/C%C3%A0%20Mau.jpg?alt=media&token=ac1f2538-5c72-4c7e-9337-dc524ea681ce",
  },
  {
    destination: "Tiền Giang",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/c8b9a1b1-sai-gon-di-tien-giang-bao-nhieu-km-1816130.webp?alt=media&token=38f89ced-68ad-4d03-9506-770cd42f860d",
  },
  {
    destination: "Long An",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Long%20An.jpg?alt=media&token=105165a9-d54c-4a54-aaff-88c28feaea4c",
  },
  {
    destination: "Trà Vinh",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Tr%C3%A0%20Vinh.jpg?alt=media&token=65663985-0a1e-47cf-86d6-887ac8642091",
  },
  {
    destination: "Bến Tre",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/B%E1%BA%BFn%20Tre.webp?alt=media&token=2114cd1d-18d3-440b-b036-5454106c152d",
  },
  {
    destination: "Đồng Tháp",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/%C4%90%E1%BB%93ng%20Th%C3%A1p.jpg?alt=media&token=6591a681-7160-4fa4-a36c-7d69ee92da50",
  },
  {
    destination: "Hà Tiên",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/H%C3%A0%20Ti%C3%AAn.webp?alt=media&token=54ad450d-0ce1-4f2f-accf-fff50a47ba05",
  },
  {
    destination: "Bình Dương",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/B%C3%ACnh%20D%C6%B0%C6%A1ng.jpg?alt=media&token=915b1d88-ceab-4d48-9d2c-1c38a2d9286b",
  },
  {
    destination: "Tây Ninh",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/T%C3%A2y%20Ninh.jpg?alt=media&token=24e4610e-b029-4aa5-8c44-688f5c1b4df0",
  },
  {
    destination: "Biên Hòa – Đồng Nai",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Bi%C3%AAn%20H%C3%B2a%20%E2%80%93%20%C4%90%E1%BB%93ng%20Nai.jpg?alt=media&token=d865f5f8-f2b8-40b9-8247-c29f880cec5e",
  },
];

export default function PricingSection() {
  return (
    <section id="dat-xe-di-tinh" className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Tiêu đề Section */}
        <h2 className="text-center text-3xl font-bold text-yellow-500 mb-10 mx-2 uppercase">
          BẢNG GIÁ THUÊ XE Cần Thơ ĐI TỈNH
        </h2>

        {/* Grid 3 cột (Desktop), 2 cột (Tablet), 1 cột (Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRICING_DATA.map((item, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden shadow-lg group block bg-gray-100"
            >
              {/* Box chứa ảnh (Sử dụng Image của Next.js với fill để tối ưu) */}
              <div className="relative w-full h-56 lg:h-60">
                <Image
                  src={item.imgSrc}
                  alt={item.destination}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>

              {/* Nút gọi nhanh ở góc trên bên phải */}
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md flex items-center gap-1 z-10 hover:bg-green-50 transition-colors">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  className="text-green-600 p-0.5 text-lg"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path>
                </svg>
                <a
                  className="text-sm font-bold text-green-700 hover:text-green-800"
                  href="tel:0981064061"
                >
                  0981 064 061
                </a>{" "}
                -{" "}
                <a
                  href="tel:0382 606 775"
                  className="text-sm font-bold text-green-700 hover:text-green-800"
                >
                  0382 606 775
                </a>
              </div>

              {/* Overlay Text phần dưới cùng */}
              <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent text-white p-4 pt-10 z-10">
                <p className="text-lg font-bold text-yellow-400 drop-shadow-md">
                  Giảm giá khi đặt trước
                </p>
                <p className="font-semibold text-[15px] mt-1 drop-shadow-md">
                  Cần Thơ &lt;=&gt; {item.destination}
                </p>
                <p className="text-sm opacity-90 font-light mt-0.5">
                  Giá: Liên hệ
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
