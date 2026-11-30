import { useEffect, useRef, useState } from "react";
import {
  MdStars,
  MdCheckCircle,
  MdPlayArrow,
  MdPause,
  MdReplay,
  MdDownload,
  MdTouchApp,
  MdAutoFixHigh,
  MdSwapVert,
  MdRefresh,
  MdViewAgenda,
  MdOutlineAutoFixHigh,
  MdArrowForward,
  MdInfo,
} from "react-icons/md";

const STRIP_COLORS = [
  {
    key: "white",
    label: "Trắng tinh",
    className: "bg-white",
    ring: "ring-primary",
  },
  {
    key: "pink",
    label: "Hồng pastel",
    className: "bg-primary-fixed",
    ring: "ring-primary",
  },
  {
    key: "lilac",
    label: "Tím lavender",
    className: "bg-secondary-fixed",
    ring: "ring-secondary",
  },
  {
    key: "butter",
    label: "Kem bơ",
    className: "bg-tertiary-fixed",
    ring: "ring-tertiary",
  },
];

export default function PhotoSelect({
  photos = [],
  selected = [],
  setSelected,
  videoBlob,
  onNext,
  onRetakeAll,
  stripColor = "white",
  setStripColor,
}) {
  const [localColor, setLocalColor] = useState(stripColor);
  const activeColor = setStripColor ? stripColor : localColor;
  const updateColor = (val) => {
    if (setStripColor) setStripColor(val);
    else setLocalColor(val);
  };

  // Mini Timelapse Player state
  const videoRef = useRef(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [durationLabel, setDurationLabel] = useState("00:08");

  // Drag & drop reorder state for the 4 strip slots
  const [draggedSlot, setDraggedSlot] = useState(null);

  useEffect(() => {
    if (!videoBlob) return;
    const url = URL.createObjectURL(videoBlob);
    setVideoUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [videoBlob]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleReplayVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid.play().catch(() => {});
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration || !Number.isFinite(vid.duration)) return;
    const totalSec = Math.max(1, Math.round(vid.duration));
    const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    setDurationLabel(`${mins}:${secs}`);
  };

  const togglePhoto = (idx) => {
    if (selected.includes(idx)) {
      setSelected(selected.filter((i) => i !== idx));
    } else if (selected.length < 4) {
      setSelected([...selected, idx]);
    }
  };

  const handleAutoPick = () => {
    if (!photos.length) return;
    const picks = [];
    const step = photos.length / 4;
    for (let k = 0; k < 4; k++) {
      const candidate = Math.min(photos.length - 1, Math.floor(k * step));
      if (!picks.includes(candidate)) picks.push(candidate);
    }
    for (let i = 0; i < photos.length && picks.length < 4; i++) {
      if (!picks.includes(i)) picks.push(i);
    }
    setSelected(picks.slice(0, 4));
  };

  // Swap two slots on the 4-photo strip
  const handleDropOnSlot = (targetSlotIdx) => {
    if (draggedSlot === null || draggedSlot === targetSlotIdx) return;
    const next = [...selected];
    if (next[draggedSlot] === undefined || next[targetSlotIdx] === undefined) {
      setDraggedSlot(null);
      return;
    }
    const temp = next[draggedSlot];
    next[draggedSlot] = next[targetSlotIdx];
    next[targetSlotIdx] = temp;
    setSelected(next);
    setDraggedSlot(null);
  };

  const stripBgClass =
    STRIP_COLORS.find((c) => c.key === activeColor)?.className || "bg-white";

  const todayFormatted = (() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd}`;
  })();

  return (
    <div className="flex flex-col w-full pb-12">
      {/* Top Banner / Header & Compact Timelapse Bar */}
      <section className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5 mb-8">
        {/* Step Status Title */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold uppercase tracking-wider shadow-sm">
              <MdStars className="text-[15px] text-primary" />
              Bước 3 trong 4
            </span>
            <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold">
              Phiên chụp #KR-882
            </span>
          </div>

          <h1 className="text-[32px] leading-[40px] font-bold text-on-surface flex flex-wrap items-center gap-2">
            Chọn 4 Bức Ảnh Đẹp Nhất
            <span className="px-3.5 py-1 rounded-full bg-primary-container text-on-primary-container text-xl font-semibold shadow-sm inline-flex items-center gap-1">
              <MdCheckCircle className="text-[20px]" />
              Đã chọn {selected.length}/4
            </span>
          </h1>

          <p className="text-base text-on-surface-variant max-w-xl">
            Chạm để chọn hoặc hoán đổi vị trí ảnh theo thứ tự in photostrip. Kỷ
            niệm đáng yêu của bạn đã sẵn sàng!
          </p>
        </div>

        {/* Compact Timelapse Mini Player Card */}
        <div className="flex-shrink-0 w-full lg:w-auto min-w-[340px] p-3 rounded-[2rem] bg-surface-container-lowest/90 backdrop-blur-md shadow-[0_10px_30px_-5px_rgba(244,114,182,0.2)] flex items-center gap-3">
          <div className="relative w-24 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container">
            {videoUrl ? (
              <video
                ref={videoRef}
                src={videoUrl}
                muted
                loop
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />
            ) : photos[0] ? (
              <img
                src={photos[0]}
                alt="Timelapse preview"
                className="w-full h-full object-cover"
              />
            ) : null}

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end justify-between p-1 pointer-events-none">
              <span className="text-[10px] font-bold text-white px-1.5 py-0.5 rounded bg-black/50 backdrop-blur-xs">
                2x
              </span>
              <span className="w-2 h-2 rounded-full bg-primary-container animate-ping" />
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[15px] text-on-surface font-bold truncate">
                Video Timelapse 2x
              </span>
              <span className="text-[11px] text-secondary px-2 py-0.5 rounded-full bg-secondary-fixed/50 font-bold">
                {durationLabel}
              </span>
            </div>

            <div className="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-200"
                style={{ width: `${Math.min(100, progress || 35)}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!videoUrl}
                  aria-label="Phát hoặc tạm dừng"
                  className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform disabled:opacity-40"
                >
                  {isPlaying ? (
                    <MdPause className="text-[16px]" />
                  ) : (
                    <MdPlayArrow className="text-[16px]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReplayVideo}
                  disabled={!videoUrl}
                  aria-label="Lặp lại video"
                  className="w-7 h-7 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center hover:bg-surface-container-high transition-colors disabled:opacity-40"
                >
                  <MdReplay className="text-[16px]" />
                </button>
              </div>

              {videoUrl && (
                <a
                  href={videoUrl}
                  download="timelapse-2x.webm"
                  className="px-2.5 py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-primary text-[11px] font-semibold flex items-center gap-1 transition-colors"
                >
                  <MdDownload className="text-[14px]" />
                  Tải video
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Canvas: 8-Photo Session Grid + Sticky Live Strip Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: 8 Photo Snapshots Grid (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Toolbar hints */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-on-surface-variant">
              <MdTouchApp className="text-primary text-[18px]" />
              Nhấp ảnh để chọn hoặc bỏ chọn vào thanh dải in
            </div>
            <button
              type="button"
              onClick={handleAutoPick}
              className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold hover:bg-surface-container-high transition-all flex items-center gap-1"
            >
              <MdAutoFixHigh className="text-[14px]" /> Tự động chọn góc đẹp
            </button>
          </div>

          {/* 8 Snapshots Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {photos.map((src, i) => {
              const selectedPos = selected.indexOf(i);
              const active = selectedPos !== -1;

              return (
                <div
                  key={i}
                  onClick={() => togglePhoto(i)}
                  className={`group relative rounded-[2rem] p-2 transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-surface-container-lowest scale-[1.02] shadow-[0_12px_30px_rgba(244,114,182,0.4)]"
                      : "bg-surface-container-low opacity-75 hover:opacity-100 hover:scale-[1.01] hover:bg-surface-container-lowest"
                  }`}
                >
                  {/* Selection Number Badge */}
                  {active && (
                    <div
                      style={{ animationDelay: `${selectedPos * 120}ms` }}
                      className="absolute -top-2.5 -right-2.5 z-20 w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-[14px] shadow-md ring-4 ring-white animate-bounce"
                    >
                      {selectedPos + 1}
                    </div>
                  )}

                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container">
                    <img
                      src={src}
                      alt={`Shot ${i + 1}`}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        active
                          ? "group-hover:scale-105"
                          : "grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105"
                      }`}
                    />
                    {active ? (
                      <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
                    ) : (
                      <div className="absolute inset-0 bg-black/10 group-hover:opacity-0 transition-opacity pointer-events-none" />
                    )}

                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold">
                      Shot {String(i + 1).padStart(2, "0")}
                    </div>

                    {!active && selected.length < 4 && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/30 backdrop-blur-xs transition-opacity pointer-events-none">
                        <span className="px-3 py-1.5 rounded-full bg-white/95 text-on-surface text-[11px] font-bold shadow-md flex items-center gap-1">
                          + Chọn ảnh này
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 flex items-center justify-between px-1">
                    <span
                      className={`text-[11px] ${
                        active
                          ? "text-primary font-bold"
                          : "text-on-surface-variant font-semibold"
                      }`}
                    >
                      {active ? `Vị trí dải: #${selectedPos + 1}` : "Chưa dùng"}
                    </span>
                    {active ? (
                      <MdCheckCircle className="text-primary text-[18px]" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border-2 border-outline-variant inline-block" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Helper Card */}
          <div className="mt-2 p-5 rounded-[2rem] bg-surface-container-lowest/80 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary flex-shrink-0">
                <MdSwapVert className="text-[22px]" />
              </div>
              <div>
                <div className="text-[15px] text-on-surface font-bold">
                  Kéo thả để đổi vị trí ảnh trên dải film
                </div>
                <div className="text-sm text-on-surface-variant">
                  Bố cục 4 ảnh dọc chuẩn studio Hàn Quốc, sẵn sàng in sắc nét
                  300 DPI.
                </div>
              </div>
            </div>

            {onRetakeAll && (
              <button
                type="button"
                onClick={onRetakeAll}
                className="px-5 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[13px] font-semibold transition-all flex items-center gap-1.5 flex-shrink-0"
              >
                <MdRefresh className="text-[18px]" />
                Chụp Lại Toàn Bộ
              </button>
            )}
          </div>
        </div>

        {/* RIGHT: Live Photo Strip Preview (4 cols, Sticky) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col items-center">
          <div className="w-full max-w-[340px] flex flex-col items-center gap-3">
            {/* Section label */}
            <div className="w-full flex items-center justify-between px-2">
              <span className="text-[15px] text-on-surface font-bold flex items-center gap-1.5">
                <MdViewAgenda className="text-primary text-[20px]" />
                Dải Ảnh Xem Trước (4 Ảnh)
              </span>
              <span className="text-[11px] text-secondary font-bold px-2 py-0.5 rounded-full bg-secondary-fixed">
                Khổ 5x15 cm
              </span>
            </div>

            {/* Physical Korean Photo Strip Frame */}
            <div
              className={`w-full p-4 rounded-[3rem] ${stripBgClass} shadow-[0_20px_50px_rgba(244,114,182,0.25)] flex flex-col items-center gap-3 relative overflow-hidden transition-all duration-300`}
            >
              {/* Decorative Top Brand Header */}
              <div className="w-full flex items-center justify-between px-1 pt-1 text-on-surface-variant">
                <span className="text-[11px] tracking-widest uppercase font-bold text-primary">
                  PHOTOBOOTH STUDIO
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                  <span className="text-[11px] text-on-surface-variant font-semibold">
                    {todayFormatted}
                  </span>
                </div>
              </div>

              {/* 4 Reorderable Photo Slots */}
              <div className="w-full flex flex-col gap-2.5">
                {[...Array(4)].map((_, slotIdx) => {
                  const photoIdx = selected[slotIdx];
                  const hasPhoto = photoIdx !== undefined;

                  return (
                    <div
                      key={slotIdx}
                      draggable={hasPhoto}
                      onDragStart={() => setDraggedSlot(slotIdx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropOnSlot(slotIdx)}
                      className={`group/slot relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container flex items-center justify-center transition-all ${
                        hasPhoto
                          ? "cursor-grab active:cursor-grabbing shadow-inner"
                          : "border-2 border-dashed border-outline-variant/60"
                      } ${
                        draggedSlot === slotIdx ? "opacity-50 scale-95" : ""
                      }`}
                    >
                      {hasPhoto ? (
                        <>
                          <img
                            src={photos[photoIdx]}
                            alt={`Vị trí ${slotIdx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-white/90 text-primary text-xs font-bold flex items-center justify-center shadow-sm">
                            {slotIdx + 1}
                          </div>
                        </>
                      ) : (
                        <span className="text-sm text-on-surface-variant/70 font-medium">
                          Vị trí {slotIdx + 1}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Strip Footer */}
              <div className="w-full pt-2 pb-1 flex flex-col items-center gap-1 border-t border-surface-container">
                <span className="text-xs font-bold text-on-surface tracking-wide">
                  ♡ SWEET MEMORIES ♡
                </span>
                <span className="text-[10px] text-on-surface-variant font-semibold">
                  SEOUL STYLE • BOOTH NO. 04
                </span>
              </div>

              {/* Strip Color Selector Dots */}
              <div className="w-full pt-2 flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  Màu nền dải
                </span>
                <div className="flex items-center gap-2">
                  {STRIP_COLORS.map((c) => {
                    const isCurrent = activeColor === c.key;
                    return (
                      <button
                        key={c.key}
                        type="button"
                        onClick={() => updateColor(c.key)}
                        title={c.label}
                        aria-label={c.label}
                        className={`w-5 h-5 rounded-full ${c.className} border border-black/15 transition-transform ${
                          isCurrent
                            ? `ring-2 ${c.ring} scale-110`
                            : "hover:scale-105"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Primary CTA Button */}
            <button
              type="button"
              onClick={onNext}
              disabled={selected.length !== 4}
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-primary-container to-primary text-white font-bold text-base flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(244,114,182,0.4)] hover:shadow-[0_16px_34px_rgba(244,114,182,0.55)] hover:-translate-y-0.5 active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              <MdOutlineAutoFixHigh className="text-[20px]" />
              <span>Tạo Khung &amp; Trang Trí</span>
              <MdArrowForward className="text-[20px]" />
            </button>

            <p className="text-[11px] text-on-surface-variant text-center flex items-center justify-center gap-1 px-2">
              <MdInfo className="text-[14px] text-primary flex-shrink-0" />
              <span>
                Ảnh xuất có độ phân giải cao, hỗ trợ in &amp; quét mã QR
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
