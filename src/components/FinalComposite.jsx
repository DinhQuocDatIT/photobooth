import { useEffect, useMemo, useState } from "react";
import { composite } from "../utils/composite";
import {
  MdAutoAwesome,
  MdCelebration,
  MdPets,
  MdCrueltyFree,
  MdFavorite,
  MdAutoFixHigh,
  MdCheckBoxOutlineBlank,
  MdCameraRoll,
  MdDownload,
  MdMovie,
  MdShare,
  MdRestartAlt,
  MdInfo,
} from "react-icons/md";

const STICKER_THEMES = [
  {
    id: 0,
    label: "Kawaii Mix (Tai mèo + Tim + Sao)",
    showCat: true,
    showHeart: true,
    showStar: true,
  },
  {
    id: 1,
    label: "Tai Mèo Cute",
    showCat: true,
    showHeart: false,
    showStar: false,
  },
  {
    id: 2,
    label: "Trái Tim Pastel",
    showCat: false,
    showHeart: true,
    showStar: false,
  },
  {
    id: 3,
    label: "Sao Lấp Lánh",
    showCat: false,
    showHeart: false,
    showStar: true,
  },
  {
    id: 4,
    label: "Khung Trơn Tối Giản",
    showCat: false,
    showHeart: false,
    showStar: false,
  },
];

const FRAME_COLORS = [
  {
    key: "white",
    label: "Trắng tinh",
    cardClass: "bg-surface-container-lowest",
    dotClass: "bg-white",
    ringClass: "ring-primary",
  },
  {
    key: "pink",
    label: "Hồng pastel",
    cardClass: "bg-primary-fixed",
    dotClass: "bg-primary-fixed",
    ringClass: "ring-primary",
  },
  {
    key: "lilac",
    label: "Tím lavender",
    cardClass: "bg-secondary-fixed",
    dotClass: "bg-secondary-fixed",
    ringClass: "ring-secondary",
  },
  {
    key: "butter",
    label: "Kem bơ",
    cardClass: "bg-tertiary-fixed",
    dotClass: "bg-tertiary-fixed",
    ringClass: "ring-tertiary",
  },
];

const FORMAT_OPTIONS = [
  { key: "strip", label: "Filmstrip 1x4" },
  { key: "grid", label: "Grid 2x2" },
];

export default function FinalComposite({
  photos = [],
  selected = [],
  template = "strip",
  videoBlob,
  onRestart,
}) {
  const [themeIdx, setThemeIdx] = useState(0);
  const [frameColor, setFrameColor] = useState("white");
  const [activeTemplate, setActiveTemplate] = useState(
    template === "grid" ? "grid" : "strip",
  );
  const [exportUrl, setExportUrl] = useState(null);
  const [rendering, setRendering] = useState(false);
  const [sharedNotice, setSharedNotice] = useState(false);

  const chosenPhotos = useMemo(() => {
    if (Array.isArray(selected) && selected.length > 0) {
      return selected
        .slice(0, 4)
        .map((idx) => photos[idx])
        .filter(Boolean);
    }
    return photos.slice(0, 4);
  }, [photos, selected]);

  const timelapseUrl = useMemo(() => {
    if (!videoBlob) return null;
    return URL.createObjectURL(videoBlob);
  }, [videoBlob]);

  useEffect(() => {
    return () => {
      if (timelapseUrl) URL.revokeObjectURL(timelapseUrl);
    };
  }, [timelapseUrl]);

  const currentTheme = STICKER_THEMES[themeIdx] || STICKER_THEMES[0];
  const currentFrameColor =
    FRAME_COLORS.find((c) => c.key === frameColor) || FRAME_COLORS[0];

  const timestampLabel = useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd} ${hh}:${min}:${ss}`;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!chosenPhotos.length) return;
      setRendering(true);
      try {
        const dataUrl = await composite(chosenPhotos, activeTemplate, {
          filter: "natural",
          frameColor,
          theme: currentTheme,
          timestamp: timestampLabel,
        });
        if (!cancelled) {
          setExportUrl(dataUrl);
        }
      } catch {
        // Bỏ qua nếu ảnh chưa sẵn sàng
      } finally {
        if (!cancelled) setRendering(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chosenPhotos, activeTemplate, frameColor, currentTheme, timestampLabel]);

  const handleShare = async () => {
    try {
      if (navigator.share && exportUrl) {
        const res = await fetch(exportUrl);
        const blob = await res.blob();
        const file = new File([blob], "photobooth-strip.jpg", {
          type: "image/jpeg",
        });
        await navigator.share({
          title: "Photobooth Studio",
          text: "Khung ảnh photobooth của mình vừa chụp xong!",
          files: [file],
        });
        return;
      }
    } catch {
      // Fallback sang thông báo
    }
    setSharedNotice(true);
    setTimeout(() => setSharedNotice(false), 2000);
  };

  return (
    <div className="flex flex-col w-full pb-12">
      {/* Celebration Top Banner */}
      <div className="relative w-full flex flex-col items-center justify-center text-center mb-8">
        <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[13px] font-semibold shadow-sm mb-2 animate-bounce">
          <MdCelebration className="text-[18px] text-secondary" />
          <span>Tác phẩm xinh lung linh đã sẵn sàng!</span>
        </div>

        <h1 className="text-[32px] leading-[40px] text-primary tracking-tight font-bold flex items-center justify-center gap-2 flex-wrap">
          <MdAutoAwesome className="text-[32px] text-primary-container" />
          <span>Khung Ảnh Của Bạn Đã Hoàn Thành!</span>
        </h1>

        <p className="text-base text-on-surface-variant max-w-xl mt-1">
          Ảnh của bạn đã được tối ưu độ phân giải cao chuẩn in ấn photobooth Hàn
          Quốc. Tải trực tiếp về thiết bị ngay nhé!
        </p>
      </div>

      {/* Interactive Sticker Theme Selector Bar */}
      <div className="w-full mb-8">
        <div className="bg-surface-container-lowest/80 backdrop-blur-xl p-1.5 rounded-full shadow-[0_10px_30px_-5px_rgba(244,114,182,0.15)] flex items-center justify-start sm:justify-center gap-2 overflow-x-auto">
          {STICKER_THEMES.map((t, idx) => {
            const active = themeIdx === idx;
            const IconComp =
              idx === 0
                ? MdPets
                : idx === 1
                  ? MdCrueltyFree
                  : idx === 2
                    ? MdFavorite
                    : idx === 3
                      ? MdAutoFixHigh
                      : MdCheckBoxOutlineBlank;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeIdx(idx)}
                className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all ${
                  active
                    ? "bg-primary-container text-on-primary-container font-bold shadow-[0_4px_16px_rgba(244,114,182,0.3)]"
                    : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                }`}
              >
                <IconComp className="text-[18px]" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid: Preview Strip (Left) & Actions (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Photobooth Strip Showcase Card */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-fixed to-secondary-fixed rounded-[3rem] blur-2xl opacity-40 group-hover:opacity-70 transition duration-700" />

            <div
              className={`relative ${currentFrameColor.cardClass} p-5 rounded-[2.5rem] shadow-[0_20px_50px_rgba(244,114,182,0.25)] transition-all duration-300 transform rotate-1 group-hover:rotate-0 flex flex-col items-center w-full max-w-[340px] sm:max-w-[380px]`}
            >
              {/* Strip Top Header */}
              <div className="w-full flex items-center justify-between pb-3 px-1 text-primary">
                <div className="flex items-center gap-1 text-[11px] font-semibold tracking-widest uppercase">
                  <MdCameraRoll className="text-[16px]" />
                  <span>KOREAN PHOTO STRIP</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    SERIES #094
                  </span>
                </div>
              </div>

              {/* Photo Slots */}
              <div
                className={`w-full ${
                  activeTemplate === "grid"
                    ? "grid grid-cols-2 gap-2.5"
                    : "flex flex-col gap-2.5"
                }`}
              >
                {[0, 1, 2, 3].map((slotIdx) => {
                  const src = chosenPhotos[slotIdx];
                  return (
                    <div
                      key={slotIdx}
                      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container shadow-inner"
                    >
                      {src && (
                        <img
                          src={src}
                          alt={`Ảnh ${slotIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      )}

                      {/* Sticker Layers */}
                      {currentTheme.showCat && (
                        <div
                          className={`absolute pointer-events-none drop-shadow-md ${
                            slotIdx === 0 || slotIdx === 3
                              ? "-top-1 left-1/2 -translate-x-1/2 text-pink-400"
                              : slotIdx === 1
                                ? "top-1 right-3 rotate-12 text-pink-300"
                                : "top-2 left-3 -rotate-12 text-pink-400"
                          }`}
                        >
                          <MdCrueltyFree className="text-[30px]" />
                        </div>
                      )}

                      {currentTheme.showHeart && (
                        <div
                          className={`absolute pointer-events-none drop-shadow-md ${
                            slotIdx === 0
                              ? "top-2 right-3 text-rose-400 animate-pulse"
                              : slotIdx === 1
                                ? "bottom-2 right-2 text-purple-400"
                                : slotIdx === 2
                                  ? "top-1/2 right-2 -translate-y-1/2 text-rose-400"
                                  : "bottom-2 left-3 text-purple-400 animate-pulse"
                          }`}
                        >
                          <MdFavorite className="text-[20px]" />
                        </div>
                      )}

                      {currentTheme.showStar && (
                        <div
                          className={`absolute pointer-events-none drop-shadow-md ${
                            slotIdx === 0
                              ? "bottom-2 left-3 text-amber-300"
                              : slotIdx === 1
                                ? "top-2 left-2 text-amber-300"
                                : slotIdx === 2
                                  ? "bottom-2 right-3 text-amber-300"
                                  : "top-2 right-2 text-amber-300"
                          }`}
                        >
                          <MdAutoAwesome className="text-[20px]" />
                        </div>
                      )}

                      <span className="absolute bottom-1 right-2 text-[10px] font-bold text-white/90 drop-shadow">
                        0{slotIdx + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Strip Footer */}
              <div className="w-full pt-3 mt-1 flex flex-col items-center justify-center text-center">
                <span className="text-xl text-primary tracking-widest font-extrabold uppercase">
                  PHOTOBOOTH MEMORIES
                </span>
                <div className="flex items-center justify-center gap-2 text-on-surface-variant text-[11px] font-semibold mt-0.5">
                  <span>HANOI, VN</span>
                  <span>•</span>
                  <span>{timestampLabel}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-0.5 text-secondary font-bold">
                    <MdFavorite className="text-[13px]" /> SWEET VIBES
                  </span>
                </div>

                {/* Barcode Accent */}
                <div className="w-48 h-5 mt-2 flex items-center justify-between opacity-40">
                  <div className="w-1.5 h-full bg-on-surface" />
                  <div className="w-0.5 h-full bg-on-surface" />
                  <div className="w-1 h-full bg-on-surface" />
                  <div className="w-2.5 h-full bg-on-surface" />
                  <div className="w-0.5 h-full bg-on-surface" />
                  <div className="w-1.5 h-full bg-on-surface" />
                  <div className="w-2 h-full bg-on-surface" />
                  <div className="w-0.5 h-full bg-on-surface" />
                  <div className="w-1.5 h-full bg-on-surface" />
                  <div className="w-3 h-full bg-on-surface" />
                  <div className="w-0.5 h-full bg-on-surface" />
                  <div className="w-1 h-full bg-on-surface" />
                  <div className="w-2 h-full bg-on-surface" />
                  <div className="w-0.5 h-full bg-on-surface" />
                  <div className="w-2 h-full bg-on-surface" />
                </div>
              </div>
            </div>
          </div>

          {/* Frame Color + Format Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            {/* Color Selector */}
            <div className="flex items-center gap-2.5 bg-surface-container-low px-4 py-2 rounded-full shadow-sm">
              <span className="text-[11px] font-semibold text-on-surface-variant">
                Màu khung:
              </span>
              <div className="flex items-center gap-2">
                {FRAME_COLORS.map((c) => {
                  const active = frameColor === c.key;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setFrameColor(c.key)}
                      title={c.label}
                      aria-label={c.label}
                      className={`w-5 h-5 rounded-full ${c.dotClass} border border-black/15 transition-transform ${
                        active
                          ? `ring-2 ${c.ringClass} scale-115`
                          : "hover:scale-105"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Format Toggle */}
            <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full shadow-sm">
              <span className="text-[11px] font-semibold text-on-surface-variant">
                Định dạng khung:
              </span>
              {FORMAT_OPTIONS.map((fmt) => {
                const isSelectedFmt = activeTemplate === fmt.key;
                return (
                  <button
                    key={fmt.key}
                    type="button"
                    onClick={() => setActiveTemplate(fmt.key)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                      isSelectedFmt
                        ? "bg-primary text-white shadow-sm"
                        : "bg-surface hover:bg-surface-container text-on-surface"
                    }`}
                  >
                    {fmt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: Download & Session Actions Panel */}
        <div className="lg:col-span-5 flex flex-col gap-5 w-full">
          <div className="bg-surface-container-lowest/90 backdrop-blur-2xl p-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(244,114,182,0.2)] flex flex-col gap-3.5 relative overflow-hidden">
            <div className="mb-1">
              <h2 className="text-2xl font-semibold text-on-surface tracking-tight">
                Lưu &amp; Chia Sẻ Tác Phẩm
              </h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Tải ảnh khung hoàn chỉnh hoặc video timelapse về máy của bạn.
              </p>
            </div>

            {/* Primary Download Button */}
            {exportUrl ? (
              <a
                href={exportUrl}
                download={`photobooth-${activeTemplate}.jpg`}
                className="w-full py-4 px-5 rounded-full bg-gradient-to-r from-[#FB7185] to-[#F472B6] text-white text-[15px] font-bold shadow-[0_12px_24px_rgba(244,114,182,0.4)] hover:brightness-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <MdDownload className="text-[22px]" />
                <span>
                  {rendering ? "Đang xuất ảnh..." : "Tải Ảnh Khung Hoàn Chỉnh"}
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full py-4 px-5 rounded-full bg-gradient-to-r from-[#FB7185] to-[#F472B6] text-white text-[15px] font-bold opacity-60 flex items-center justify-center gap-2"
              >
                <MdDownload className="text-[22px]" />
                <span>Đang chuẩn bị ảnh...</span>
              </button>
            )}

            {/* Download Timelapse */}
            {timelapseUrl && (
              <a
                href={timelapseUrl}
                download="timelapse.webm"
                className="w-full py-3.5 px-5 rounded-full bg-surface-container-low hover:bg-secondary-fixed text-secondary text-[15px] font-bold transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MdMovie className="text-[20px]" />
                <span>Tải Video Timelapse Chụp</span>
              </a>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleShare}
                className="py-3 px-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[13px] font-semibold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <MdShare className="text-[18px] text-primary" />
                <span>{sharedNotice ? "Đã sẵn sàng!" : "Chia sẻ"}</span>
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="py-3 px-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[13px] font-semibold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <MdRestartAlt className="text-[18px] text-secondary" />
                <span>Chụp bộ ảnh mới</span>
              </button>
            </div>

            <p className="text-[11px] text-on-surface-variant flex items-center gap-1.5 pt-1">
              <MdInfo className="text-[15px] text-primary flex-shrink-0" />
              <span>
                Đổi <strong>Màu khung</strong> hoặc{" "}
                <strong>Định dạng khung</strong> để xem trước ngay trên khung
                ảnh.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
