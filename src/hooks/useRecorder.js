import { useRef } from "react";

export default function useRecorder() {
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  const start = (stream) => {
    chunksRef.current = [];
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";
    const rec = new MediaRecorder(stream, { mimeType: mime });
    rec.ondataavailable = (e) => e.data.size && chunksRef.current.push(e.data);
    rec.start(100);
    recorderRef.current = rec;
  };

  const stop = () =>
    new Promise((resolve) => {
      const rec = recorderRef.current;
      if (!rec) return resolve(null);
      rec.onstop = () => {
        resolve(new Blob(chunksRef.current, { type: "video/webm" }));
      };
      rec.stop();
    });

  return { start, stop };
}
