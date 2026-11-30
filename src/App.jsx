import { useState } from "react";
import { MdPhotoCamera, MdVolumeUp, MdHelp, MdPerson } from "react-icons/md";
import Landing from "./components/Landing";
import CameraView from "./components/CameraView";
import ReviewTimelapse from "./components/ReviewTimelapse";
import PhotoSelect from "./components/PhotoSelect";
import FinalComposite from "./components/FinalComposite";

const STEPS = [
  { key: "landing", num: 1, label: "Chọn khung" },
  { key: "camera", num: 2, label: "Chụp ảnh" },
  { key: "review", num: 3, label: "Xem timelapse & Chọn ảnh" },
  { key: "final", num: 4, label: "Trang trí & Xuất ảnh" },
];

export default function App() {
  const [step, setStep] = useState("landing");
  const [photos, setPhotos] = useState([]);
  const [videoBlob, setVideoBlob] = useState(null);
  const [selected, setSelected] = useState([]);
  const [template, setTemplate] = useState("strip");
  const [showTip, setShowTip] = useState(false);

  const resetSession = (targetStep = "camera") => {
    setPhotos([]);
    setSelected([]);
    setVideoBlob(null);
    setStep(targetStep);
  };

  const canNavigateTo = (targetKey) => {
    if (targetKey === "landing") return true;
    if (targetKey === "camera") return true;
    if (targetKey === "review") return photos.length > 0 || Boolean(videoBlob);
    if (targetKey === "final") return photos.length > 0;
    return false;
  };

  const isStepActive = (targetKey) => {
    if (targetKey === "review") {
      return step === "review" || step === "select";
    }
    return step === targetKey;
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface relative overflow-x-hidden selection:bg-primary-fixed selection:text-on-primary-fixed font-cute">
      {/* Ambient Pastel Blobs Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-20 w-[32rem] h-[32rem] rounded-full bg-primary-fixed/40 blur-3xl opacity-60" />
        <div className="absolute top-1/4 -right-32 w-[38rem] h-[38rem] rounded-full bg-secondary-fixed/40 blur-3xl opacity-50" />
        <div className="absolute -bottom-24 left-1/3 w-[34rem] h-[34rem] rounded-full bg-tertiary-fixed/30 blur-3xl opacity-60" />
      </div>

      {/* Top Glass Header */}
      <header className="fixed top-0 w-full z-50 bg-white/75 backdrop-blur-xl shadow-[0_10px_30px_-5px_rgba(244,114,182,0.15)] border-b border-white/60">
        <div className="h-20 max-w-[1280px] mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => setStep("landing")}
            className="flex items-center gap-2.5 flex-shrink-0 group text-left"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-container to-primary text-white flex items-center justify-center shadow-[0_6px_18px_rgba(244,114,182,0.35)] group-hover:scale-105 transition-transform">
              <MdPhotoCamera size={22} />
            </div>
            <span className="text-xl sm:text-2xl font-bold text-primary tracking-tight">
              Photobooth Studio
            </span>
          </button>

          {/* Stepper Pills */}
          <nav className="hidden xl:flex items-center gap-1.5 p-1.5 rounded-full bg-surface-container-low/90 backdrop-blur-md shadow-inner">
            {STEPS.map((item) => {
              const active = isStepActive(item.key);
              const enabled = canNavigateTo(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  disabled={!enabled}
                  onClick={() => enabled && setStep(item.key)}
                  className={`px-4 py-1.5 rounded-full text-[13px] flex items-center gap-1.5 transition-all ${
                    active
                      ? "bg-primary-container text-on-primary-container font-bold shadow-[0_4px_16px_rgba(244,114,182,0.28)]"
                      : enabled
                        ? "text-on-surface-variant hover:bg-surface-container hover:text-on-surface font-semibold cursor-pointer"
                        : "text-on-surface-variant/45 font-medium cursor-not-allowed"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shadow-xs ${
                      active
                        ? "bg-white text-primary"
                        : "bg-white/80 text-primary"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => setShowTip((v) => !v)}
              aria-label="Hướng dẫn nhanh"
              className="w-10 h-10 rounded-full bg-white/85 backdrop-blur-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface flex items-center justify-center transition-all shadow-[0_2px_8px_rgba(0,0,0,0.04)] active:scale-95"
            >
              <MdHelp size={20} />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-container to-primary flex items-center justify-center shadow-sm ml-0.5 text-white">
              <MdPerson size={18} />
            </div>
          </div>
        </div>

        {/* Quick Hint Popover Banner */}
        {showTip && (
          <div className="bg-white/95 backdrop-blur-xl border-t border-primary-fixed/60 px-4 py-2.5">
            <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm text-on-surface-variant">
              <span>
                Mẹo: Chọn khung → Chụp liên tục 8 tấm → Xem/tải Timelapse → Chọn
                4 ảnh đẹp nhất → Trang trí &amp; tải khung hoàn chỉnh.
              </span>
              <button
                type="button"
                onClick={() => setShowTip(false)}
                className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-xs flex-shrink-0"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full pt-24 pb-8">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          {step === "landing" && (
            <Landing
              selectedTemplate={template}
              onStart={(tpl) => {
                if (tpl) setTemplate(tpl);
                setStep("camera");
              }}
            />
          )}

          {step === "camera" && (
            <CameraView
              onChangeTemplate={() => setStep("landing")}
              onDone={(p, v) => {
                setPhotos(p);
                setVideoBlob(v);
                setSelected([]);
                setStep("review");
              }}
            />
          )}

          {step === "review" && (
            <ReviewTimelapse
              photos={photos}
              videoBlob={videoBlob}
              onRetake={() => resetSession("camera")}
              onNext={() => setStep("select")}
            />
          )}

          {step === "select" && (
            <PhotoSelect
              photos={photos}
              selected={selected}
              setSelected={setSelected}
              videoBlob={videoBlob}
              onRetakeAll={() => resetSession("camera")}
              onNext={() => setStep("final")}
            />
          )}

          {step === "final" && (
            <FinalComposite
              photos={photos}
              selected={selected}
              template={template}
              videoBlob={videoBlob}
              onBackToSelect={() => setStep("select")}
              onRestart={() => resetSession("landing")}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white/65 backdrop-blur-lg border-t border-white/70 mt-auto">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-on-surface-variant">
          <div>© 2026 Photobooth Studio. Chạm kỷ niệm xinh xắn của bạn.</div>
          <div className="flex items-center gap-4 font-semibold">
            <span className="inline-flex items-center gap-1 text-primary">
              Vintage Korean Style
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 text-secondary">
              Instant Strip Export
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
