import { useState } from "react";
import { motion } from "framer-motion";
import {
  MdPhotoCamera,
  MdOutlineAutoAwesome,
  MdCheckCircle,
  MdArrowForward,
  MdTimer,
  MdGraphicEq,
  MdVideocam,
  MdTune,
  MdVerified,
  MdTipsAndUpdates,
  MdPhotoLibrary,
  MdFavorite,
  MdStar,
  MdAutoAwesome,
  MdVerifiedUser,
  MdQrCodeScanner,
} from "react-icons/md";

export default function Landing({ onStart }) {
  const [template, setTemplate] = useState("strip");
  const [timer, setTimer] = useState(3);
  const [sound, setSound] = useState(true);
  const [timelapse, setTimelapse] = useState(true);

  const handleStart = () => onStart(template);

  return (
    <div className="w-full relative py-2">
      {/* Step bar & notification */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
          <span className="text-sm font-bold text-primary tracking-wide">
            BƯỚC 1: CHỌN MẪU KHUNG & CẤU HÌNH
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-on-surface-variant text-sm">
          <MdFavorite className="text-primary" size={18} />
          <span>Hơn 12.800+ cuộn ảnh ngọt ngào được tạo hôm nay</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ===== CỘT TRÁI (8/12) ===== */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Hero Console */}
          <div className="relative overflow-hidden rounded-[3rem] bg-white/70 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(236,72,153,0.15)]">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none" />

            {/* Hero headline */}
            <div className="relative z-10 flex flex-col gap-2 mb-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary to-primary-container text-white shadow-[0_8px_20px_rgba(244,114,182,0.35)]">
                  <MdPhotoCamera size={24} />
                </span>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-primary text-xs font-bold uppercase tracking-wider">
                  <MdAutoAwesome size={14} /> Korean Aesthetic Booth
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-on-surface tracking-tight mt-1">
                Photobooth Studio
              </h1>
              <p className="text-base md:text-lg text-on-surface-variant max-w-2xl">
                Lưu giữ những khoảnh khắc ngọt ngào cùng video timelapse tự động
                chuẩn phong cách Hàn Quốc vintage.
              </p>
            </div>

            {/* Template selector */}
            <div className="relative z-10 mb-8">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xl font-bold text-on-surface flex items-center gap-2">
                  <span className="text-primary">▦</span> Chọn Phong Cách Khung
                  Ảnh
                </label>
                <span className="text-sm text-on-surface-variant">
                  Bấm chọn mẫu
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Strip card */}
                <div
                  onClick={() => setTemplate("strip")}
                  className={`group cursor-pointer relative rounded-[2rem] p-5 transition-all duration-300 ${
                    template === "strip"
                      ? "bg-surface-container shadow-[0_12px_32px_rgba(244,114,182,0.2)] scale-[1.02]"
                      : "bg-white/90 hover:bg-surface-container shadow-sm"
                  }`}
                >
                  {template === "strip" && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold shadow-md">
                      <MdCheckCircle size={14} /> ĐANG CHỌN
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-36 rounded-xl bg-white shadow-sm flex flex-col p-1.5 gap-1.5 items-center flex-shrink-0">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-full flex-1 rounded bg-primary-fixed/60 flex items-center justify-center"
                        >
                          <MdFavorite className="text-primary" size={12} />
                        </div>
                      ))}
                      <div className="w-8 h-1 rounded-full bg-outline-variant/60 my-0.5" />
                    </div>
                    <div className="flex flex-col justify-between h-36">
                      <div>
                        <div className="text-xs uppercase tracking-wider font-bold text-primary mb-1">
                          Kinh Điển Y2K
                        </div>
                        <h3 className="text-xl font-bold text-on-surface">
                          Strip Dọc 4 Ảnh
                        </h3>
                        <p className="text-sm text-on-surface-variant line-clamp-2 mt-1">
                          Dải photostrip vintage 4 ô hình dọc đặc trưng xứ Kim
                          Chi, vừa vặn ốp lưng điện thoại.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-primary text-xs font-bold">
                          5x15 cm
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs">
                          4 khoảnh khắc
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grid card */}
                <div
                  onClick={() => setTemplate("grid")}
                  className={`group cursor-pointer relative rounded-[2rem] p-5 transition-all duration-300 ${
                    template === "grid"
                      ? "bg-surface-container shadow-[0_12px_32px_rgba(193,133,253,0.25)] scale-[1.02]"
                      : "bg-white/90 hover:bg-surface-container shadow-sm"
                  }`}
                >
                  {template === "grid" && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold shadow-md">
                      <MdCheckCircle size={14} /> ĐANG CHỌN
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-24 h-36 rounded-xl bg-white shadow-sm flex flex-col p-2 gap-1.5 flex-shrink-0">
                      <div className="grid grid-cols-2 gap-1.5 flex-1">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="rounded bg-secondary-fixed/70 flex items-center justify-center"
                          >
                            <MdStar className="text-secondary" size={12} />
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center px-1">
                        <div className="w-6 h-1 rounded bg-secondary-fixed" />
                        <div className="w-2 h-2 rounded-full bg-secondary" />
                      </div>
                    </div>
                    <div className="flex flex-col justify-between h-36">
                      <div>
                        <div className="text-xs uppercase tracking-wider font-bold text-secondary mb-1">
                          Hiện Đại & Nghệ Thuật
                        </div>
                        <h3 className="text-xl font-bold text-on-surface">
                          Grid 2x2 Vuông
                        </h3>
                        <p className="text-sm text-on-surface-variant line-clamp-2 mt-1">
                          Bố cục Polaroid hiện đại, hoàn hảo cho khung ảnh để
                          bàn và ảnh nhóm bạn thân.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-secondary text-xs font-bold">
                          10x15 cm
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs">
                          Collage 4 góc
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cấu hình buồng chụp (UI only) */}
       

            {/* CTA */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <MdVerified size={22} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-on-surface">
                    Miễn phí trải nghiệm trực tiếp
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Tải ảnh chất lượng cao 300 DPI kèm mã QR
                  </p>
                </div>
              </div>
              <button
                onClick={handleStart}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg flex items-center justify-center gap-3 shadow-[0_12px_28px_rgba(244,114,182,0.45)] hover:shadow-[0_16px_36px_rgba(244,114,182,0.6)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              >
                <MdOutlineAutoAwesome size={24} />
                <span>Bắt Đầu Chụp Ngay</span>
                <MdArrowForward size={20} />
              </button>
            </div>
          </div>

          {/* Tips ribbon */}
          <div className="rounded-[2rem] bg-surface-container/70 backdrop-blur-md p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MdTipsAndUpdates className="text-primary" size={20} />
              <span className="text-sm text-on-surface">
                Mẹo nhỏ: Ngồi cách camera 50-70cm và bật đèn phòng sáng tự nhiên
                để da rạng rỡ nhất!
              </span>
            </div>
            <span className="hidden md:inline-flex px-3 py-1 rounded-full bg-white text-on-surface-variant text-xs font-bold">
              HD 1080p Ready
            </span>
          </div>
        </div>

        {/* ===== CỘT PHẢI (4/12) ===== */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="relative rounded-[3rem] bg-white/80 backdrop-blur-xl p-6 shadow-[0_20px_45px_rgba(193,133,253,0.18)] overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MdPhotoLibrary className="text-secondary" size={22} />
                <h2 className="text-xl font-bold text-on-surface">
                  Bộ Sưu Tập Mẫu
                </h2>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-secondary-fixed text-secondary font-bold">
                Real Prints
              </span>
            </div>
            <p className="text-sm text-on-surface-variant mb-5">
              Khám phá các cuộn ảnh kỷ niệm đã được trang trí stickers và băng
              dán washi cực xinh.
            </p>

            {/* Showcase 2 photostrip nghiêng */}
            <div className="relative w-full flex justify-center py-4 min-h-[520px]">
              <div className="absolute inset-0 bg-gradient-to-b from-primary-fixed/20 via-secondary-fixed/20 to-transparent blur-2xl pointer-events-none" />

              {/* Strip A */}
              <div className="absolute left-2 sm:left-4 top-2 w-44 rounded-2xl bg-white p-3 shadow-[0_16px_36px_rgba(244,114,182,0.25)] -rotate-3 hover:rotate-0 hover:z-30 transition-all duration-300">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-pink-200/80 backdrop-blur-sm shadow-sm rotate-2 z-20" />
                <div className="flex flex-col gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-full h-24 rounded-xl overflow-hidden bg-surface-container relative"
                    >
                      <img
                        src={`https://picsum.photos/seed/strip${i}/300/300`}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                      {i === 3 && (
                        <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-white/90 shadow-md flex items-center justify-center text-primary">
                          <MdFavorite size={14} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-on-surface-variant px-1">
                  <span className="text-[10px] tracking-widest uppercase font-bold text-primary">
                    PHOTOBOOTH
                  </span>
                  <span className="text-[10px]">2025.05.12</span>
                </div>
              </div>

              {/* Strip B */}
              <div className="absolute right-2 sm:right-4 top-12 w-48 rounded-2xl bg-secondary-fixed/40 backdrop-blur-md p-3 shadow-[0_16px_40px_rgba(123,65,180,0.22)] rotate-6 hover:rotate-0 hover:z-30 transition-all duration-300">
                <div
                  className="absolute -top-3 right-6 w-14 h-5 bg-tertiary-fixed shadow-sm -rotate-6 z-20"
                  style={{ backgroundColor: "#ede3b8" }}
                />
                <div className="grid grid-cols-2 gap-2 mb-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-full h-24 rounded-xl overflow-hidden bg-surface-container relative"
                    >
                      <img
                        src={`https://picsum.photos/seed/grid${i}/300/300`}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                      {i === 4 && (
                        <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-secondary">
                          <MdStar size={12} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div
                  className="pt-1 flex items-center justify-between px-1"
                  style={{ color: "#2c0051" }}
                >
                  <span className="text-[10px] font-bold">SEOUL MEMORIES</span>
                  <MdAutoAwesome size={14} />
                </div>
              </div>
            </div>

            {/* Feature highlights */}
            <div className="mt-5 pt-3 bg-surface-container rounded-[2rem] p-3.5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-on-surface text-sm">
                <MdVerifiedUser className="text-primary" size={18} />
                <span>Bảo mật tuyệt đối, ảnh tự xoá sau 24h</span>
              </div>
              <div className="flex items-center gap-2 text-on-surface text-sm">
                <MdQrCodeScanner className="text-secondary" size={18} />
                <span>Quét mã nhận video timelapse và file gốc</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
