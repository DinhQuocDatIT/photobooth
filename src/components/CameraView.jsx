import { useEffect, useRef, useState } from "react";
import useCamera from "../hooks/useCamera";
import useRecorder from "../hooks/useRecorder";
import {
  MdPhotoCamera,
  MdVideocam,
  MdTune,
  MdFavorite,
  MdFace,
  MdPhotoSizeSelectActual,
  MdCheckCircle,
  MdAutoFixHigh,
  MdArrowForward,
} from "react-icons/md";

export default function CameraView({ onDone, onChangeTemplate }) {
  const { videoRef, streamRef, ready, capture } = useCamera();
  const { start, stop } = useRecorder();

  const [photos, setPhotos] = useState([]);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [shotIndex, setShotIndex] = useState(0); // 0: chưa chụp, 1..8: đang chụp tấm thứ i
  const [running, setRunning] = useState(false);
  const [isFlash, setIsFlash] = useState(false);
  const [statusError, setStatusError] = useState("");

  const cancelRef = useRef(false);

  useEffect(() => {
    cancelRef.current = false;
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const runSession = async () => {
    setStatusError("");
    if (running) return;
    if (!ready) {
      setStatusError("Camera chưa sẵn sàng, hãy đợi 1-2 giây rồi bấm lại.");
      return;
    }

    cancelRef.current = false;
    setRunning(true);
    setPhotos([]);
    setRecordedBlob(null);

    let isRecording = false;
    try {
      if (streamRef.current) {
        start(streamRef.current);
        isRecording = true;
      }
    } catch (err) {
      console.warn("MediaRecorder không hỗ trợ trên thiết bị này:", err);
      isRecording = false;
    }

    const capturedList = [];

    try {
      for (let i = 0; i < 8; i++) {
        if (cancelRef.current) return;
        setShotIndex(i + 1);

        for (let c = 3; c > 0; c--) {
          if (cancelRef.current) return;
          setCountdown(c);
          await wait(1000);
        }

        if (cancelRef.current) return;
        setCountdown(null);

        setIsFlash(true);
        const img = capture();
        if (img) {
          capturedList.push(img);
          setPhotos([...capturedList]);
        }

        await wait(150);
        setIsFlash(false);
        await wait(650);
      }

      let blob = null;
      if (isRecording) {
        try {
          blob = await stop();
        } catch (err) {
          console.warn("Lỗi dừng ghi hình:", err);
          blob = null;
        }
      }

      if (cancelRef.current) return;

      setRecordedBlob(blob);
      setRunning(false);
      setShotIndex(0);

      await wait(600);
      if (!cancelRef.current) {
        onDone(capturedList, blob);
      }
    } catch (err) {
      console.error("Lỗi phiên chụp:", err);
      if (!cancelRef.current) {
        setRunning(false);
        setCountdown(null);
        setShotIndex(0);
        setStatusError("Có lỗi khi chụp ảnh, hãy thử bấm lại.");
      }
    }
  };

  const isCompleted = photos.length === 8 && !running;

  return (
    <div className="flex flex-col w-full">
      {/* Studio Stage: Webcam Mirror + Vertical Film Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Center Left: Camera Viewport (8 Columns Desktop) */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* 4:3 Rounded Viewport Shell */}
          <div className="relative aspect-[4/3] w-full rounded-[3rem] overflow-hidden shadow-[0_25px_60px_rgba(244,114,182,0.22)] bg-black border-4 border-white">
            {/* Flash Light Overlay */}
            <div
              className={`absolute inset-0 bg-white pointer-events-none z-40 transition-opacity duration-150 ${
                isFlash ? "opacity-90" : "opacity-0"
              }`}
            />

            {/* Live Camera Video Feed */}
            <div className="relative w-full h-full overflow-hidden">
              <video
                ref={videoRef}
                className="w-full h-full object-cover scale-x-[-1]"
                playsInline
                muted
              />

              {/* Studio 3x3 Grid Overlay Line Accent */}
              <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 opacity-20">
                <div className="border-r border-b border-white" />
                <div className="border-r border-b border-white" />
                <div className="border-b border-white" />
                <div className="border-r border-b border-white" />
                <div className="border-r border-b border-white" />
                <div className="border-b border-white" />
                <div className="border-r border-white" />
                <div className="border-r border-white" />
                <div />
              </div>
            </div>

            {/* Top Badges Overlay */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-20 pointer-events-none">
              {/* Shot Counter Badge */}
              <div className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-md flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 ${
                      running ? "animate-ping" : ""
                    }`}
                  />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="text-lg text-primary font-bold tracking-tight">
                  {running
                    ? `Tấm thứ ${shotIndex}/8`
                    : isCompleted
                      ? "Hoàn tất 8/8"
                      : "Sẵn sàng 0/8"}
                </span>
                <span className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant bg-surface-container-high px-2.5 py-0.5 rounded-full">
                  Auto-snap
                </span>
              </div>

              {/* Vintage Korean Brand Sticker Watermark */}
              <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold tracking-wider">
                <MdFavorite className="text-[14px] text-primary-container" />
                <span>인생네컷 • Studio Live</span>
              </div>
            </div>

            {/* Center Big Countdown Badge */}
            {countdown !== null && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                <div className="relative flex items-center justify-center">
                  {/* Pulsing Halo Circle */}
                  <div className="absolute w-36 h-36 rounded-full bg-primary-container/40 animate-ping" />
                  {/* Glass Circle Badge */}
                  <div className="w-28 h-28 rounded-full bg-white/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(244,114,182,0.45)] flex flex-col items-center justify-center">
                    <span className="text-[56px] text-primary leading-none -mt-1 font-bold">
                      {countdown}
                    </span>
                    <span className="text-[11px] text-on-surface-variant uppercase tracking-widest mt-1 font-bold">
                      Giây
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Camera Hint Overlay */}
            <div className="absolute bottom-5 inset-x-5 flex items-center justify-between z-20 pointer-events-none">
              <div className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-on-surface text-sm font-medium shadow-sm flex items-center gap-1.5">
                <MdFace className="text-[18px] text-secondary" />
                <span>Nhìn thẳng ống kính và cười tươi nhé!</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-on-surface-variant text-[11px] font-semibold shadow-sm">
                <MdPhotoSizeSelectActual className="text-[16px] text-tertiary" />
                <span>4:3 Mirror Mode</span>
              </div>
            </div>
          </div>

          {/* Studio Auxiliary Info Bar */}
          <div className="w-full flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 rounded-[2rem] bg-surface-container-low/80 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-on-surface-variant text-[13px] font-semibold">
                <MdVideocam className="text-[18px] text-primary" />
                <span>HD Webcam</span>
              </div>
              <span className="text-surface-container-highest">•</span>
              <div className="flex items-center gap-1.5 text-on-surface-variant text-[13px] font-semibold">
                <MdTune className="text-[18px] text-secondary" />
                <span>Tự động cân bằng sáng</span>
              </div>
            </div>
            <div className="text-[11px] text-primary font-bold tracking-wide">
              Chụp liên tục 8 kiểu • Khoảng cách 3s
            </div>
          </div>
        </div>

        {/* Center Right: Vertical Film Strip (4 Columns Desktop) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <div className="w-full rounded-[3rem] bg-surface-container-lowest shadow-[0_20px_45px_rgba(123,65,180,0.14)] p-5 flex flex-col">
            {/* Film Header */}
            <div className="flex items-center justify-between pb-3 mb-3">
              <div>
                <h2 className="text-xl font-semibold text-on-surface">
                  Cuộn Phim Kỷ Niệm
                </h2>
                <p className="text-sm text-on-surface-variant">
                  {photos.length}/8 tấm hoàn tất
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
                Strip Preview
              </span>
            </div>

            {/* Thumbnails Grid (8 Slots) */}
            <div className="grid grid-cols-2 gap-2 max-h-[520px] overflow-y-auto pr-1">
              {[...Array(8)].map((_, i) => {
                const photoSrc = photos[i];
                const isCapturingThis =
                  running && shotIndex === i + 1 && !photoSrc;

                if (photoSrc) {
                  return (
                    <div
                      key={i}
                      className="relative aspect-[4/3] rounded-[1rem] overflow-hidden shadow-sm group"
                    >
                      <img
                        src={photoSrc}
                        alt={`Tấm ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-primary/10" />
                      {/* Checkmark Badge */}
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center">
                        <MdCheckCircle className="text-[16px] text-primary" />
                      </div>
                      <div className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold">
                        #{String(i + 1).padStart(2, "0")}
                      </div>
                    </div>
                  );
                }

                if (isCapturingThis) {
                  return (
                    <div
                      key={i}
                      className="relative aspect-[4/3] rounded-[1rem] overflow-hidden bg-primary-fixed/40 flex flex-col items-center justify-center shadow-md"
                    >
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <span className="text-[11px] text-primary font-bold uppercase tracking-wider">
                          Đang chụp...
                        </span>
                      </div>
                      <div className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded-full bg-primary text-on-primary text-[10px] font-bold">
                        #{String(i + 1).padStart(2, "0")}
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={i}
                    className="relative aspect-[4/3] rounded-[1rem] overflow-hidden bg-surface-container flex flex-col items-center justify-center opacity-70"
                  >
                    <MdPhotoCamera className="text-[22px] text-outline" />
                    <span className="text-[11px] font-semibold text-on-surface-variant mt-1">
                      Tấm {i + 1}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Film Strip Footer Details */}
            <div className="mt-5 pt-3 flex items-center justify-between text-on-surface-variant text-sm">
              <span className="flex items-center gap-1 text-[11px] font-semibold">
                <MdAutoFixHigh className="text-[16px] text-primary" />
                Tự lưu vào máy
              </span>
              {onChangeTemplate && (
                <button
                  type="button"
                  onClick={onChangeTemplate}
                  disabled={running}
                  className="text-primary font-bold hover:underline text-[11px] disabled:opacity-50"
                >
                  Đổi bố cục khung
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Control Deck Bar */}
      <section className="w-full mt-8 p-5 rounded-[3rem] bg-white/80 backdrop-blur-xl shadow-[0_15px_35px_rgba(244,114,182,0.18)] flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Center Trigger Shutter Button */}
        <div className="flex flex-col items-center gap-2 w-full sm:w-auto justify-center">
          <button
            type="button"
            onClick={runSession}
            disabled={!ready || running}
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-primary-container to-primary text-on-primary shadow-[0_12px_28px_rgba(244,114,182,0.45)] hover:shadow-[0_16px_34px_rgba(244,114,182,0.6)] active:scale-95 transition-all flex items-center gap-3 disabled:opacity-60 disabled:pointer-events-none"
          >
            <MdPhotoCamera className="text-[28px] group-hover:rotate-12 transition-transform" />
            <span className="text-xl font-bold tracking-tight">
              {!ready
                ? "Đang bật camera..."
                : running
                  ? `Đang Chụp (${shotIndex}/8)...`
                  : "Bắt Đầu Chụp 8 Tấm"}
            </span>
            {!running && ready && (
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping ml-1" />
            )}
          </button>

          {statusError && (
            <span className="text-xs font-semibold text-red-600">
              {statusError}
            </span>
          )}
        </div>

        {/* Right Next Control */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => onDone(photos, recordedBlob)}
            disabled={!isCompleted}
            className="px-4 py-2.5 rounded-full bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed transition-all text-[13px] font-semibold flex items-center gap-1.5 active:scale-95 disabled:opacity-40"
          >
            <MdArrowForward className="text-[18px]" />
            <span>Tiếp Theo</span>
          </button>
        </div>
      </section>
    </div>
  );
}
