import { useEffect, useState } from "react";
import { composite } from "../utils/composite";
import { MdDownload, MdRefresh, MdPhotoCamera } from "react-icons/md";

export default function FinalComposite({
  photos,
  selected,
  template,
  onRestart,
}) {
  const [result, setResult] = useState(null);
  const [filter, setFilter] = useState("natural"); // Quản lý state màu ở đây
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const chosen = selected.map((i) => photos[i]);
      // Render lại ảnh mỗi khi đổi filter
      const out = await composite(chosen, template, filter);
      if (!cancelled) {
        setResult(out);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [photos, selected, template, filter]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-5xl mx-auto mt-4">
      <h2 className="text-3xl font-extrabold text-on-surface mb-2">
        Hoàn Thành Rồi! 🎉
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
        {/* Ảnh bên trái */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="bg-white p-4 rounded-[2.5rem] shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500 relative">
            {result ? (
              <img
                src={result}
                alt="composite"
                className="rounded-2xl max-h-[65vh] object-contain shadow-sm"
              />
            ) : (
              <div className="w-[400px] h-[500px] flex flex-col items-center justify-center text-slate-400 gap-4 bg-surface-container rounded-2xl">
                <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
                <p className="font-medium">Đang ghép ảnh...</p>
              </div>
            )}
            {loading && result && (
              <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-[2.5rem] flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
        </div>

        {/* Bộ lọc và Nút tải bên phải */}
        <div className="lg:col-span-5 flex flex-col gap-6 w-full max-w-sm mx-auto">
          {/* Bộ lọc màu */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2rem] shadow-lg border border-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                <MdPhotoCamera size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-on-surface">
                  Bộ Lọc Màu
                </h3>
                <p className="text-sm text-on-surface-variant">
                  Thử các tông màu khác nhau
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => setFilter("natural")}
                className={`w-full py-3 rounded-xl font-bold transition-all text-left px-4 flex items-center justify-between ${filter === "natural" ? "bg-primary text-white shadow-md" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`}
              >
                <span>Tự nhiên</span>
                {filter === "natural" && <span>✓</span>}
              </button>
              <button
                onClick={() => setFilter("vintage")}
                className={`w-full py-3 rounded-xl font-bold transition-all text-left px-4 flex items-center justify-between ${filter === "vintage" ? "bg-secondary text-white shadow-md" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`}
              >
                <span>Vintage Pastel</span>
                {filter === "vintage" && <span>✓</span>}
              </button>
              <button
                onClick={() => setFilter("bw")}
                className={`w-full py-3 rounded-xl font-bold transition-all text-left px-4 flex items-center justify-between ${filter === "bw" ? "bg-on-surface text-surface" : "bg-surface-container text-on-surface hover:bg-surface-container-high"}`}
              >
                <span>Đen Trắng (B&W)</span>
                {filter === "bw" && <span>✓</span>}
              </button>
            </div>
          </div>

          {/* Nút tải xuống */}
          <div className="flex flex-col gap-3">
            {result && (
              <a
                href={result}
                download="photobooth.jpg"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg shadow-xl hover:-translate-y-1 transition-all"
              >
                <MdDownload size={24} /> Tải Ảnh Về Máy
              </a>
            )}
            <button
              onClick={onRestart}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-surface-container hover:bg-surface-container text-on-surface font-bold shadow-sm transition-all"
            >
              <MdRefresh size={22} /> Làm Lại Từ Đầu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
