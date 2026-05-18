import React from "react";
import Image from "next/image";

// Mảng dữ liệu các địa điểm du lịch
const DESTINATIONS_DATA = [
  {
    name: "Chợ Nổi Cái Răng",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Ch%E1%BB%A3%20N%E1%BB%95i%20C%C3%A1i%20R%C4%83ng.jpg?alt=media&token=14f5f565-c89a-4c70-ab43-8d92bbb32f2b",
  },
  {
    name: "Miệt Vườn Cái Bè",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Mi%E1%BB%87t%20V%C6%B0%E1%BB%9Dn%20C%C3%A1i%20B%C3%A8.jpg?alt=media&token=f10dc4b7-41e3-4f99-8816-a7bed1e255e5",
  },
  {
    name: "Rừng Tràm Trà Sư",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/R%E1%BB%ABng%20Tr%C3%A0m%20Tr%C3%A0%20S%C6%B0.jpg?alt=media&token=7310b9e0-d31d-4cf2-b5a7-364dbe7642c0",
  },
  {
    name: "Đất Mũi Cà Mau",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/%C4%90%E1%BA%A5t%20M%C5%A9i%20C%C3%A0%20Mau.jpg?alt=media&token=daec25a3-df88-407a-8fbd-1220582c2396",
  },
  {
    name: "Chợ Nổi Ngã Bảy",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Ch%E1%BB%A3%20N%E1%BB%95i%20Ng%C3%A3%20B%E1%BA%A3y.jpg?alt=media&token=803ce35c-307f-4764-bcfe-ff1b2ececb44",
  },
  {
    name: "Nhà Cổ Bình Thủy",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/Nh%C3%A0%20C%E1%BB%95%20B%C3%ACnh%20Th%E1%BB%A7y.webp?alt=media&token=46666b98-3f5d-4c3b-9a01-cc0d73820347",
  },
  {
    name: "Bãi Biển Mũi Nai",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/B%C3%A3i%20Bi%E1%BB%83n%20M%C5%A9i%20Nai.jpeg?alt=media&token=dbe8bce8-79bc-48f3-83a2-8e1cb78b787d",
  },
  {
    name: "KDL Đại Nam",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/KDL%20%C4%90%E1%BA%A1i%20Nam.jpeg?alt=media&token=65b209a9-201f-43d5-a086-03e35f4f042b",
  },
];

export default function TouristDestinationsSection() {
  return (
    <section className="w-full py-12 bg-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        {/* Tiêu đề */}
        <h2 className="text-center text-3xl font-bold text-yellow-600 mb-10 tracking-wide uppercase">
          CÁC ĐỊA ĐIỂM DU LỊCH MIỀN TÂY
        </h2>

        {/* Lưới hình ảnh: 2 cột trên mobile, 4 cột trên tablet/desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {DESTINATIONS_DATA.map((item, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden shadow-md group bg-gray-300 cursor-pointer block"
            >
              {/* Vùng chứa hình ảnh với chiều cao cố định */}
              <div className="relative w-full h-40 md:h-48">
                <Image
                  src={item.imgSrc}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>

              {/* Lớp phủ tiêu đề (Gradient tối dần từ dưới lên) */}
              <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 via-black/50 to-transparent text-white p-3 pt-8 z-10 transition-colors duration-300">
                <p className="text-sm md:text-base font-medium drop-shadow-lg text-center">
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
