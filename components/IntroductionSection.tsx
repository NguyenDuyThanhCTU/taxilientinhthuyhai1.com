import React from "react";
import Image from "next/image";

// Tách dữ liệu ra mảng để dễ quản lý và maintain
const CARDS_DATA = [
  {
    title: "TAXI NỘI Ô",
    description: "Gọi là có ngay sau hai phút",
    imgSrc:
      "https://w.ladicdn.com/s600x550/5f9990415e45a60fdae9ffff/tong-dai-4-20220922081049-fnf2l.jpg",
    // Bo tròn góc trái trên cùng khi ở màn hình lớn
    imgClass: "rounded-t-2xl lg:rounded-t-none lg:rounded-tl-[100px]",
    bgClass: "bg-white text-black",
  },
  {
    title: "TAXI LIÊN TỈNH",
    description: "Hợp đồng đi tỉnh - đặt xe trước 1 ngày nhận ngay ưu đãi",
    imgSrc:
      "https://w.ladicdn.com/s600x550/5f9990415e45a60fdae9ffff/85-20220906134858.jpg",
    imgClass: "rounded-t-2xl lg:rounded-none",
    bgClass: "bg-[#00199e] text-white", // Màu xanh dương đậm như thiết kế gốc
  },
  {
    title: "TAXI NỘI Ô",
    description: "Thủy Hải - Taxi Liên Tỉnh",
    imgSrc:
      "https://firebasestorage.googleapis.com/v0/b/sanvieclamcantho-c1b05.firebasestorage.app/o/z7837206156067_378efc03c80200db5ced6ad54f7d2c61.jpg?alt=media&token=a6406ded-7679-420c-be35-419414eb0ab6",
    // Bo tròn góc phải trên cùng khi ở màn hình lớn
    imgClass: "rounded-t-2xl lg:rounded-t-none lg:rounded-tr-[100px]",
    bgClass: "bg-white text-black",
  },
];

export default function IntroductionSection() {
  return (
    <section id="gioi-thieu" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 lg:px-0 flex flex-col items-center gap-8">
        {/* Tiêu đề */}
        <div className="text-[30px] font-bold text-center">
          <p className="text-yellow-600 uppercase">Gọi ngay cho chúng tôi</p>
          <h2 className="text-green-600">Thủy Hải - Taxi Liên Tỉnh</h2>
        </div>

        {/* Nội dung giới thiệu */}
        <div className="text-center text-[16px] lg:text-[18px] font-normal text-gray-600 space-y-4 max-w-4xl">
          <p>
            Taxi Liên Tỉnh Thủy Hải xin trân trọng gửi tới Quý khách hàng lời
            chúc sức khỏe và thành đạt trong cuộc sống, để được dịch vụ taxi tốt
            quý khách vui lòng liên hệ:{" "}
            <a
              className="text-red-600 hover:underline font-bold"
              href="tel:0981064061"
            >
              0981 064 061
            </a>{" "}
            -{" "}
            <a
              href="tel:0382 606 775"
              className="text-red-600 hover:underline font-bold"
            >
              0382 606 775
            </a>
          </p>
          <p>
            Taxi Liên Tỉnh Thủy Hải cung cấp dịch vụ cho thuê mướn xe taxi, phục
            vụ 24/7, chuyên cung cấp dịch vụ xe taxi sân bay, taxi đường dài
            trọn gói giá rẻ (bao phí cao tốc). Cam kết dịch vụ taxi Sân Bay,
            Taxi Liên Tỉnh Thủy Hải đi tỉnh đường dài, du lịch bằng dòng xe đầu
            tư mới 100% với các dòng xe ôtô 4, 5, 7, 16, 28 chỗ sang trọng với
            chính sách giá rẻ nhất. Với kinh nghiệm hơn 10 năm lái xe, Taxi Liên
            Tỉnh Thủy Hải cam kết mang đến sự an toàn, thoải mái và chất lượng
            phục vụ tốt nhất.
          </p>
          <p>
            Gọi xe vui lòng gọi Tổng Đài Taxi Liên Tỉnh Thủy Hải –{" "}
            <a
              className="text-red-600 hover:underline font-bold"
              href="tel:0981064061"
            >
              0981 064 061
            </a>{" "}
            -{" "}
            <a
              href="tel:0382 606 775"
              className="text-red-600 hover:underline font-bold"
            >
              0382 606 775
            </a>
          </p>
        </div>

        {/* Grid 3 cột */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mt-6">
          {CARDS_DATA.map((card, index) => (
            <div
              key={index}
              className="shadow-xl rounded-b-2xl lg:rounded-b-none group cursor-pointer hover:-translate-y-2 transition-transform duration-300"
            >
              {/* Box Hình Ảnh */}
              <div className="relative w-full h-[240px]">
                <Image
                  src={card.imgSrc}
                  alt={card.title}
                  fill
                  className={`object-cover ${card.imgClass}`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                {/* Icon lơ lửng ở giữa */}
                <div className="absolute -bottom-8 left-0 right-0 flex justify-center z-10">
                  <div className="text-[40px] p-3 rounded-full text-[rgb(3,237,166)] bg-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 256 256"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M86.9,73.82a16.72,16.72,0,0,1,0-23.65l29.27-29.28a16.75,16.75,0,0,1,23.66,0L169.1,50.17a16.72,16.72,0,0,1,0,23.65L139.83,103.1a16.75,16.75,0,0,1-23.66,0h0Zm148.21,42.35L205.83,86.89a16.74,16.74,0,0,0-23.65,0L152.9,116.17a16.75,16.75,0,0,0,0,23.66l29.28,29.28h0a16.74,16.74,0,0,0,23.65,0l29.28-29.28A16.75,16.75,0,0,0,235.11,116.17Zm-132,0L73.82,86.89a16.74,16.74,0,0,0-23.65,0L20.89,116.17a16.75,16.75,0,0,0,0,23.66l29.28,29.28h0a16.74,16.74,0,0,0,23.65,0l29.28-29.28A16.75,16.75,0,0,0,103.1,116.17Zm36.73,36.73a16.75,16.75,0,0,0-23.66,0L86.9,182.18a16.72,16.72,0,0,0,0,23.65l29.27,29.28h0a16.75,16.75,0,0,0,23.66,0l29.27-29.28a16.72,16.72,0,0,0,0-23.65Z"></path>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Box Text */}
              <div
                className={`${card.bgClass} pt-12 pb-6 px-6 text-center h-[140px] flex flex-col justify-center rounded-b-2xl lg:rounded-b-none`}
              >
                <h3 className="font-semibold text-[22px] mb-2">{card.title}</h3>
                <p className="font-light text-sm">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
