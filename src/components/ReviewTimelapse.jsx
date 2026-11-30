import { useEffect, useState } from "react";
import { makeTimelapse } from "../utils/timelapse";
import { MdVideoLibrary, MdDownload, MdArrowForward } from "react-icons/md";

export default function ReviewTimelapse({ videoBlob, onNext }) {
  const [tlUrl, setTlUrl] = useState(null);
  const [processing, setProcessing] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!videoBlob) {
        setProcessing(false);
        return;
      }
      const tl = await makeTimelapse(videoBlob, 2);
      if (cancelled) return;
      setTlUrl(URL.createObjectURL(tl));
      setProcessing(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [videoBlob]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-3xl mx-auto mt-8">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-on-surface flex items-center justify-center gap-2">
          <MdVideoLibrary className="text-secondary" size={32} /> Timelapse Của
          Bạn
        </h2>
        <p className="text-on-surface-variant mt-2">
          Xem lại quá trình tạo dáng siêu tốc độ!
        </p>
      </div>

      <div className="w-full bg-white p-4 rounded-[2.5rem] shadow-xl border-4 border-white">
        {processing ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400 gap-4 bg-surface-container rounded-2xl">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="font-medium">Đang xử lý video...</p>
          </div>
        ) : (
          tlUrl && (
            <video
              src={tlUrl}
              controls
              autoPlay
              loop
              className="rounded-2xl w-full object-cover shadow-inner bg-black aspect-video"
            />
          )
        )}
      </div>

      <div className="flex gap-4 w-full sm:w-auto">
        {tlUrl && (
          <a
            href={tlUrl}
            download="timelapse.webm"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-surface-container-high hover:bg-surface-container text-on-surface font-bold shadow-sm transition-all"
          >
            <MdDownload size={20} /> Tải Video
          </a>
        )}
        <button
          onClick={onNext}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold shadow-lg hover:-translate-y-0.5 transition-all"
        >
          Chọn 4 Ảnh <MdArrowForward size={20} />
        </button>
      </div>
    </div>
  );
}
