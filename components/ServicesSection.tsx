import React from "react";
import Image from "next/image";

// Tách mảng dữ liệu để dễ dàng thêm/bớt dịch vụ sau này
const SERVICES_DATA = [
  {
    title: "Xe đưa đón sân bay",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206333232_786eae21d9c78f2f7447711e67421b14.jpg?alt=media&token=f895e0c3-1bff-48f0-94c8-79d186a61934",
  },
  {
    title: "Xe đón khám chữa bệnh các tỉnh thành",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206264118_3c25541216e28e2878e2b295edb4f1c8.jpg?alt=media&token=680225c4-7e1f-4576-aa8d-8c74cdc2b8f4",
  },
  {
    title: "Xe hợp đồng du lịch và tổ chức tour du lịch",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206183312_1f3aac1b34b62de55ae988981fd31129.jpg?alt=media&token=c3eaaeb0-3f95-4092-8cff-e6d719df1e57",
  },
  {
    title: "Xe cưới hỏi",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206159415_5ae0ef0d99055b5cf37662ce094f2990.jpg?alt=media&token=a1729570-ee78-4869-925e-506b83b40a25",
  },
];

export default function ServicesSection() {
  return (
    <section id="dich-vu-thue-xe" className="bg-gray-200 py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Tiêu đề Section */}
        <h2 className="py-6 uppercase text-yellow-500 text-[28px] lg:text-[45px] text-center font-light tracking-wide">
          Các dịch vụ thuê xe
        </h2>

        {/* Grid 4 cột hiển thị dịch vụ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={index}
              className="group flex flex-col rounded-xl overflow-hidden shadow-lg cursor-pointer bg-white"
            >
              {/* Box chứa ảnh (Cố định chiều cao để đồng đều trên mọi thiết bị) */}
              <div className="relative h-[250px] lg:h-[350px] w-full overflow-hidden">
                {/* Ảnh nền với hiệu ứng zoom khi hover */}
                <Image
                  src={service.imgSrc}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Lớp phủ đen (Overlay) - Sáng lên một chút khi hover */}
                <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/10 z-10" />
              </div>

              {/* Tiêu đề dịch vụ màu đỏ */}
              <div className="bg-red-600 text-white text-center py-4 px-3 flex-grow flex items-center justify-center relative z-20">
                <h3 className="text-[18px] lg:text-[20px] font-medium leading-snug">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
