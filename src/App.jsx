import { useState } from "react";
import Landing from "./components/Landing";
import CameraView from "./components/CameraView";
import ReviewTimelapse from "./components/ReviewTimelapse";
import PhotoSelect from "./components/PhotoSelect";
import FinalComposite from "./components/FinalComposite";

export default function App() {
  const [step, setStep] = useState("landing");
  const [photos, setPhotos] = useState([]);
  const [videoBlob, setVideoBlob] = useState(null);
  const [selected, setSelected] = useState([]);
  const [template, setTemplate] = useState("strip");

  return (
    <div className="min-h-screen bg-surface text-on-surface relative overflow-x-hidden selection:bg-primary-fixed selection:text-on-primary-fixed font-cute">
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-20 w-[32rem] h-[32rem] rounded-full bg-primary-fixed/40 blur-3xl opacity-60"></div>
        <div className="absolute top-1/4 -right-32 w-[38rem] h-[38rem] rounded-full bg-secondary-fixed/40 blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 left-1/3 w-[34rem] h-[34rem] rounded-full bg-tertiary-fixed/30 blur-3xl opacity-60"></div>
      </div>

      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-[0_10px_30px_-5px_rgba(244,114,182,0.15)]">
        <div className="h-20 max-w-[1280px] mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-2xl font-bold text-primary tracking-tight">
              Photobooth Studio
            </span>
          </div>
          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-surface-container-low/80 backdrop-blur-md">
            <span
              className={`px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5 ${step === "landing" ? "bg-primary-container text-white font-bold shadow-md" : "text-on-surface-variant"}`}
            >
              <span className="w-5 h-5 rounded-full bg-white/80 text-primary flex items-center justify-center text-[11px] font-bold">
                1
              </span>
              Chọn khung
            </span>
            <span
              className={`px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5 ${step === "camera" ? "bg-primary-container text-white font-bold shadow-md" : "text-on-surface-variant"}`}
            >
              <span className="w-5 h-5 rounded-full bg-white/80 text-primary flex items-center justify-center text-[11px] font-bold">
                2
              </span>
              Chụp ảnh
            </span>
            <span
              className={`px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5 ${step === "review" || step === "select" ? "bg-primary-container text-white font-bold shadow-md" : "text-on-surface-variant"}`}
            >
              <span className="w-5 h-5 rounded-full bg-white/80 text-primary flex items-center justify-center text-[11px] font-bold">
                3
              </span>
              Chọn ảnh đẹp
            </span>
            <span
              className={`px-4 py-1.5 rounded-full text-sm flex items-center gap-1.5 ${step === "final" ? "bg-primary-container text-white font-bold shadow-md" : "text-on-surface-variant"}`}
            >
              <span className="w-5 h-5 rounded-full bg-white/80 text-primary flex items-center justify-center text-[11px] font-bold">
                4
              </span>
              Trang trí & Xuất
            </span>
          </nav>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm">
              <span className="text-white text-sm">👤</span>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full pt-24 pb-12 min-h-[calc(100vh-5rem)]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          {step === "landing" && (
            <Landing
              onStart={(tpl) => {
                setTemplate(tpl);
                setStep("camera");
              }}
            />
          )}
          {step === "camera" && (
            <CameraView
              onDone={(p, v) => {
                setPhotos(p);
                setVideoBlob(v);
                setStep("review");
              }}
            />
          )}
          {step === "review" && (
            <ReviewTimelapse
              photos={photos}
              videoBlob={videoBlob}
              onNext={() => setStep("select")}
            />
          )}
          {step === "select" && (
            <PhotoSelect
              photos={photos}
              selected={selected}
              setSelected={setSelected}
              onNext={() => setStep("final")}
            />
          )}
          {step === "final" && (
            <FinalComposite
              photos={photos}
              selected={selected}
              template={template}
              onRestart={() => {
                setStep("landing");
                setPhotos([]);
                setSelected([]);
                setVideoBlob(null);
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
}
