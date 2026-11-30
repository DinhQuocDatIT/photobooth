import { useRef, useState } from "react";
import useCamera from "../hooks/useCamera";
import useRecorder from "../hooks/useRecorder";
import { MdPhotoCamera } from "react-icons/md";

export default function CameraView({ onDone }) { // Không nhận prop filter nữa
  const { videoRef, streamRef, ready, capture } = useCamera();
  const { start, stop } = useRecorder();
  const [countdown, setCountdown] = useState(null);
  const [shotIndex, setShotIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [isFlash, setIsFlash] = useState(false);
  const photosRef = useRef([]);

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const runSession = async () => {
    if (!ready || running) return;
    setRunning(true);
    photosRef.current = [];
    start(streamRef.current);

    for (let i = 0; i < 8; i++) {
      setShotIndex(i + 1);
      
      for (let c = 3; c > 0; c--) {
        setCountdown(c);
        await wait(1000); 
      }
      setCountdown(null);

      setIsFlash(true);
      const img = capture();
      if (img) photosRef.current.push(img);
      await wait(150); 
      setIsFlash(false);
      await wait(650); 
    }

    const blob = await stop();
    setRunning(false);
    onDone(photosRef.current, blob);
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Đã xóa thanh chọn màu ở đây */}
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Cột trái: Camera */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative aspect-[4/3] w-full rounded-[2rem] overflow-hidden shadow-2xl bg-black border-[8px] border-white group">
            <video ref={videoRef} className="w-full h-full object-cover scale-x-[-1]" playsInline muted />
            
            {/* Hiệu ứng Flash */}
            <div className={`absolute inset-0 bg-white pointer-events-none z-40 transition-opacity duration-150 ${isFlash ? "opacity-80" : "opacity-0"}`} />

            {/* Đếm ngược */}
            {countdown !== null && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                <div className="w-28 h-28 rounded-full bg-white/90 backdrop-blur-md shadow-[0_20px_50px_rgba(244,114,182,0.45)] flex flex-col items-center justify-center animate-pulse">
                  <span className="text-6xl font-black text-primary leading-none">{countdown}</span>
                  <span className="text-xs font-bold text-slate-500 uppercase mt-1">Giây</span>
                </div>
              </div>
            )}

            {/* Top Badges */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-20 pointer-events-none">
              <div className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-md flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span>
                <span className="text-sm font-bold text-primary">Tấm thứ {shotIndex}/8</span>
              </div>
            </div>
          </div>

          {/* Nút chụp */}
          <div className="w-full p-4 rounded-[2rem] bg-white/80 backdrop-blur-xl shadow-lg flex items-center justify-center">
            {!running ? (
              <button onClick={runSession} disabled={!ready} className="px-10 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg flex items-center gap-3 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all disabled:opacity-50">
                <MdPhotoCamera size={24} /> Bắt Đầu Chụp 8 Tấm
              </button>
            ) : (
              <div className="px-10 py-4 rounded-full bg-surface-container text-primary font-bold flex items-center gap-3 animate-pulse">
                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                Đang chụp...
              </div>
            )}
          </div>
        </div>

        {/* Cột phải: Film Strip Preview */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="w-full rounded-[2rem] bg-white p-6 shadow-xl flex flex-col">
            <h2 className="text-xl font-bold text-on-surface mb-1">Cuộn Phim Kỷ Niệm</h2>
            <p className="text-sm text-on-surface-variant mb-4">{photosRef.current.length}/8 tấm hoàn tất</p>
            
            <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-1">
              {[...Array(8)].map((_, i) => {
                const hasPhoto = photosRef.current[i];
                return (
                  <div key={i} className={`relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm ${hasPhoto ? 'bg-surface-container' : 'bg-surface-container-low/50 flex items-center justify-center opacity-70'}`}>
                    {hasPhoto ? (
                      <img src={hasPhoto} className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center text-slate-400">
                        <MdPhotoCamera size={20} />
                        <span className="text-xs mt-1">Tấm {i+1}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}