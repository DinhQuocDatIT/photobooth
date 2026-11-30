import {
  MdCheckCircle,
  MdOutlineAutoFixHigh,
  MdArrowForward,
  MdRefresh,
} from "react-icons/md";

export default function PhotoSelect({ photos, selected, setSelected, onNext }) {
  const toggle = (idx) => {
    if (selected.includes(idx)) {
      setSelected(selected.filter((i) => i !== idx));
    } else if (selected.length < 4) {
      setSelected([...selected, idx]);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto">
      {/* Header */}
      <section className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-extrabold text-on-surface flex items-center gap-3">
            Chọn 4 Bức Ảnh Đẹp Nhất
            <span className="px-3 py-1 rounded-full bg-primary-container text-white text-sm shadow-sm">
              Đã chọn {selected.length}/4
            </span>
          </h1>
          <p className="text-on-surface-variant mt-1">
            Chạm để chọn ảnh theo thứ tự in photostrip.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Grid 8 ảnh */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {photos.map((src, i) => {
              const active = selected.includes(i);
              return (
                <div
                  key={i}
                  onClick={() => toggle(i)}
                  className={`group relative rounded-2xl p-2 transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-white scale-[1.02] shadow-[0_12px_30px_rgba(244,114,182,0.3)] ring-2 ring-primary"
                      : "bg-surface-container-lowest opacity-80 hover:opacity-100 hover:scale-[1.01]"
                  }`}
                >
                  {active && (
                    <div className="absolute -top-2.5 -right-2.5 z-20 w-8 h-8 rounded-full bg-primary-container text-white flex items-center justify-center font-bold shadow-md ring-4 ring-white animate-bounce">
                      {selected.indexOf(i) + 1}
                    </div>
                  )}
                  <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-surface-container">
                    <img
                      src={src}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {active && (
                      <div className="absolute inset-0 bg-primary/10" />
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1">
                    <span
                      className={`text-xs font-bold ${active ? "text-primary" : "text-on-surface-variant"}`}
                    >
                      {active
                        ? `Vị trí dải: #${selected.indexOf(i) + 1}`
                        : "Chưa dùng"}
                    </span>
                    {active && <MdCheckCircle className="text-primary" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cột phải: Preview Dải ảnh */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="w-full max-w-[340px] flex flex-col gap-3">
            <div className="w-full p-4 rounded-[2rem] bg-white shadow-[0_20px_50px_rgba(244,114,182,0.2)] flex flex-col items-center gap-3">
              <div className="w-full flex items-center justify-between px-1 pt-1">
                <span className="text-[10px] tracking-widest uppercase font-bold text-primary">
                  PHOTOBOOTH STUDIO
                </span>
                <span className="text-[10px] text-on-surface-variant">
                  2025.10.24
                </span>
              </div>

              <div className="w-full flex flex-col gap-2">
                {[...Array(4)].map((_, i) => {
                  const imgIndex = selected[i];
                  return (
                    <div
                      key={i}
                      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container border-2 border-dashed border-outline-variant/50 flex items-center justify-center"
                    >
                      {imgIndex !== undefined ? (
                        <img
                          src={photos[imgIndex]}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-sm text-slate-400 font-medium">
                          Vị trí {i + 1}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="w-full pt-2 pb-1 flex flex-col items-center gap-1 border-t border-surface-container">
                <span className="text-xs font-bold text-on-surface tracking-wide">
                  SWEET MEMORIES
                </span>
                <span className="text-[10px] text-on-surface-variant">
                  SEOUL STYLE • BOOTH NO. 04
                </span>
              </div>
            </div>

            <button
              onClick={onNext}
              disabled={selected.length !== 4}
              className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
            >
              <MdOutlineAutoFixHigh size={22} /> Tạo Khung & Trang Trí{" "}
              <MdArrowForward size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
