import { motion } from "framer-motion";
import {
  MdPhotoCamera,
  MdOutlineAutoAwesome,
  MdCheckCircle,
  MdArrowForward,
} from "react-icons/md";

export default function Landing({ onStart }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-surface">
      {/* Nền mờ ảo (Ambient Glow) */}
      <div className="absolute -top-32 -left-20 w-[32rem] h-[32rem] rounded-full bg-primary-fixed/40 blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute top-1/4 -right-32 w-[38rem] h-[38rem] rounded-full bg-secondary-fixed/40 blur-3xl opacity-50 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-surface-container-lowest/70 backdrop-blur-xl rounded-[3rem] p-6 sm:p-10 shadow-[0_20px_50px_rgba(236,72,153,0.15)] relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-primary-container text-white shadow-lg mb-4">
            <MdPhotoCamera size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-on-surface mb-3">
            Photobooth Studio
          </h1>
          <p className="text-on-surface-variant text-lg">
            Lưu giữ khoảnh khắc ngọt ngào chuẩn Hàn Quốc.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Thẻ Strip */}
          <button
            onClick={() => onStart("strip")}
            className="group relative text-left rounded-3xl p-6 transition-all duration-300 bg-surface-container-low shadow-[0_12px_32px_rgba(244,114,182,0.2)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(244,114,182,0.3)] border-2 border-transparent hover:border-primary/30"
          >
            <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
              <MdCheckCircle /> CHỌN
            </div>
            <div className="flex items-start gap-4">
              <div className="w-16 h-36 rounded-xl bg-white shadow-sm flex flex-col p-1.5 gap-1.5 flex-shrink-0">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-full flex-1 rounded bg-primary-fixed/60"
                  />
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">
                  Kinh Điển Y2K
                </p>
                <h3 className="text-xl font-bold text-on-surface">
                  Strip Dọc 4 Ảnh
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 line-clamp-3">
                  Dải photostrip vintage 4 ô hình dọc đặc trưng, vừa vặn ốp lưng
                  điện thoại.
                </p>
              </div>
            </div>
          </button>

          {/* Thẻ Grid */}
          <button
            onClick={() => onStart("grid")}
            className="group relative text-left rounded-3xl p-6 transition-all duration-300 bg-surface-container-lowest shadow-sm hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(123,65,180,0.15)] border-2 border-transparent hover:border-secondary/30"
          >
            <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
              <MdCheckCircle /> CHỌN
            </div>
            <div className="flex items-start gap-4">
              <div className="w-24 h-36 rounded-xl bg-white shadow-sm flex flex-col p-2 gap-1.5 flex-shrink-0">
                <div className="grid grid-cols-2 gap-1.5 flex-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="rounded bg-secondary-fixed/70" />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">
                  Hiện Đại
                </p>
                <h3 className="text-xl font-bold text-on-surface">Grid 2x2</h3>
                <p className="text-sm text-on-surface-variant mt-2 line-clamp-3">
                  Bố cục Polaroid hiện đại, hoàn hảo cho khung ảnh để bàn.
                </p>
              </div>
            </div>
          </button>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => onStart("strip")}
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white text-lg font-bold flex items-center justify-center gap-3 shadow-[0_12px_28px_rgba(244,114,182,0.45)] hover:shadow-[0_16px_36px_rgba(244,114,182,0.6)] hover:-translate-y-1 transition-all duration-200"
          >
            <MdOutlineAutoAwesome size={24} />
            Bắt Đầu Chụp Ngay
            <MdArrowForward size={20} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
