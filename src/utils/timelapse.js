export async function makeTimelapse(sourceBlob, speed = 2) {
  // Đã đổi 4 thành 2
  const url = URL.createObjectURL(sourceBlob);
  const video = document.createElement("video");
  video.src = url;
  video.muted = true;
  await new Promise((r) => (video.onloadedmetadata = r));

  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");

  const stream = canvas.captureStream(30);
  const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : "video/webm";
  const rec = new MediaRecorder(stream, { mimeType: mime });
  const chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start();

  video.playbackRate = speed;
  await video.play();

  const draw = () => {
    if (video.ended) {
      rec.stop();
      return;
    }

    // LẬT NGƯỢC VIDEO LẠI CHO GIỐNG GƯƠNG
    ctx.save();
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.restore();

    requestAnimationFrame(draw);
  };
  draw();

  return new Promise((resolve) => {
    rec.onstop = () => {
      URL.revokeObjectURL(url);
      resolve(new Blob(chunks, { type: "video/webm" }));
    };
  });
}
