import type { Metadata } from "next";
import { Lexend_Deca } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

// Tối ưu font Lexend Deca bằng next/font
const lexendDeca = Lexend_Deca({
  subsets: ["latin", "vietnamese"],
  variable: "--font-lexend-deca",
});

export const metadata: Metadata = {
  title: "Thủy Hải - Taxi Liên Tỉnh Giá Rẻ",
  description:
    "Dịch vụ xe ghép, xe tiện chuyến, taxi liên tỉnh giá rẻ, đưa đón sân bay chuyên nghiệp, gọi là có ngay sau 2 phút.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Thêm scroll-smooth để click Anchor link cuộn mượt mà
    <html lang="vi" className="scroll-smooth">
      <body
        className={`${lexendDeca.variable} font-sans antialiased bg-gray-50`}
      >
        <Header />

        {/* Phần nội dung các component khác (Hero, Giới thiệu...) sẽ nằm ở đây */}
        <main className="min-h-screen">{children}</main>
        <FloatingButtons />
        <Footer />
      </body>
    </html>
  );
}
