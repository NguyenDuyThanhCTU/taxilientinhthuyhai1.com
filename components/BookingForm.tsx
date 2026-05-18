"use client";

import React, { useState } from "react";

interface BookingFormProps {
  isTransparent?: boolean;
}

const ADMIN_EMAIL = "phanthanhthuytsag80@gmail.com";

export default function BookingForm({
  isTransparent = false,
}: BookingFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    Số_điện_thoại: "",
    Điểm_đón: "",
    Điểm_đến: "",
    Giờ_đón: "",
    Loại_xe: "",
  });

  const containerStyle = isTransparent
    ? "bg-white/80 backdrop-blur-sm shadow-lg"
    : "bg-white shadow-2xl";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${ADMIN_EMAIL}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formData,
            _subject: `🚕 ĐẶT XE MỚI - SĐT: ${formData.Số_điện_thoại}`,
            _template: "table",
            _captcha: "false",
          }),
        },
      );

      if (response.ok) {
        setStatus("success");
        setFormData({
          Số_điện_thoại: "",
          Điểm_đón: "",
          Điểm_đến: "",
          Giờ_đón: "",
          Loại_xe: "",
        });
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Lỗi gửi form:", error);
      setStatus("error");
    }
  };

  return (
    <div
      className={`${containerStyle} rounded-lg text-black overflow-hidden w-full lg:w-[500px] mx-auto`}
    >
      <div className="bg-yellow-500 text-center py-4 px-3 font-bold text-white text-lg">
        Đặt Xe Trực Tuyến - Đến Ngay Sau 2 Phút
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4 relative">
        {status === "loading" && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10">
            <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {[
          {
            label: "Số điện thoại",
            name: "Số_điện_thoại",
            type: "text",
            placeholder: "Nhập Số điện thoại",
            required: true,
          },
          {
            label: "Điểm đón",
            name: "Điểm_đón",
            type: "text",
            placeholder: "Nhập Điểm đón",
            required: true,
          },
          {
            label: "Điểm đến",
            name: "Điểm_đến",
            type: "text",
            placeholder: "Nhập Điểm đến",
            required: true,
          },
          {
            label: "Giờ đón",
            name: "Giờ_đón",
            type: "datetime-local",
            placeholder: "",
            required: true,
          },
          {
            label: "Loại xe",
            name: "Loại_xe",
            type: "text",
            placeholder: "Ví dụ: 4 chỗ, 7 chỗ...",
            required: true,
          },
        ].map((field, idx) => (
          <div key={idx}>
            <label className="font-bold text-gray-700 text-sm mb-1 block">
              {field.label}{" "}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="border rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-yellow-500 transition-all">
              <input
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                required={field.required}
                value={formData[field.name as keyof typeof formData]}
                onChange={handleChange}
                className={`w-full p-2 outline-none text-black transition-colors ${
                  isTransparent ? "bg-white/60 focus:bg-white" : "bg-gray-50"
                }`}
              />
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-green-700 text-white py-3 rounded-md shadow-lg hover:bg-green-800 transition-colors duration-300 uppercase font-bold mt-4 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Đặt xe ngay
        </button>

        {status === "success" && (
          <p className="text-green-600 text-center font-semibold text-sm mt-2 animate-pulse">
            ✅ Gửi yêu cầu đặt xe thành công! Chúng tôi sẽ gọi lại ngay.
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-center font-semibold text-sm mt-2">
            ❌ Có lỗi xảy ra. Vui lòng thử lại sau!
          </p>
        )}
      </form>
    </div>
  );
}
