// Hàm vẽ ảnh cắt cúp (cover) để không bị méo
const drawImageCover = (ctx, img, x, y, w, h) => {
  const imgRatio = img.width / img.height;
  const containerRatio = w / h;
  let sx, sy, sw, sh;

  if (imgRatio > containerRatio) {
    // Ảnh rộng hơn khung -> cắt 2 bên
    sh = img.height;
    sw = sh * containerRatio;
    sx = (img.width - sw) / 2;
    sy = 0;
  } else {
    // Ảnh cao hơn khung -> cắt trên dưới
    sw = img.width;
    sh = sw / containerRatio;
    sx = 0;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
};

export async function composite(
  photos,
  template = "strip",
  filter = "natural",
) {
  const loadImg = (src) =>
    new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im);
      im.src = src;
    });

  // Load và áp dụng bộ lọc
  let imgs = await Promise.all(photos.map(loadImg));

  if (filter !== "natural") {
    imgs = await Promise.all(
      imgs.map((img) => {
        return new Promise((res) => {
          const filteredCanvas = document.createElement("canvas");
          filteredCanvas.width = img.width;
          filteredCanvas.height = img.height;
          const ctx = filteredCanvas.getContext("2d");
          ctx.drawImage(img, 0, 0);

          if (filter === "vintage") {
            ctx.fillStyle = "rgba(244, 114, 182, 0.15)"; // Lớp phủ hồng nhạt
            ctx.fillRect(0, 0, filteredCanvas.width, filteredCanvas.height);
            ctx.globalCompositeOperation = "overlay";
            ctx.fillStyle = "rgba(255, 216, 231, 0.2)";
            ctx.fillRect(0, 0, filteredCanvas.width, filteredCanvas.height);
          } else if (filter === "bw") {
            const imageData = ctx.getImageData(
              0,
              0,
              filteredCanvas.width,
              filteredCanvas.height,
            );
            const data = imageData.data;
            for (let i = 0; i < data.length; i += 4) {
              const gray =
                data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;
              data[i] = data[i + 1] = data[i + 2] = gray;
            }
            ctx.putImageData(imageData, 0, 0);
          }

          const newImg = new Image();
          newImg.onload = () => res(newImg);
          newImg.src = filteredCanvas.toDataURL();
        });
      }),
    );
  }

  const isStrip = template === "strip";
  const pad = 40;
  const gap = 16;
  const dateStr = new Date().toLocaleDateString("vi-VN");

  // ================= TEMPLATE STRIP =================
  if (isStrip) {
    const imgW = 480;
    const imgH = 360; // Tỷ lệ 4:3
    const W = imgW + pad * 2;
    const H = pad * 2 + imgH * 4 + gap * 3 + 100;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // 1. Nền trắng sữa
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // 2. Viền gradient hồng tím
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#fbcfe8"); // pink-200
    grad.addColorStop(1, "#e9d5ff"); // purple-200
    ctx.fillStyle = grad;
    ctx.fillRect(10, 10, W - 20, H - 20);

    // 3. Nền trắng bên trong
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(20, 20, W - 40, H - 40);

    // 4. Vẽ 4 ảnh
    imgs.forEach((im, i) => {
      const y = 40 + i * (imgH + gap);
      // Bo góc ảnh
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(pad, y, imgW, imgH, 16);
      ctx.clip();
      drawImageCover(ctx, im, pad, y, imgW, imgH);
      ctx.restore();
    });

    // 5. Chữ bên dưới
    ctx.fillStyle = "#a43073"; // primary
    ctx.font = "bold 36px Quicksand, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Photobooth Studio", W / 2, H - 55);

    ctx.fillStyle = "#87717a"; // outline
    ctx.font = "500 18px Quicksand, sans-serif";
    ctx.fillText(`SWEET MEMORIES • ${dateStr}`, W / 2, H - 25);

    return canvas.toDataURL("image/jpeg", 0.95);
  }

  // ================= TEMPLATE GRID 2x2 =================
  const imgW = 400;
  const imgH = 300; // 4:3
  const W = pad * 2 + imgW * 2 + gap;
  const H = pad * 2 + imgH * 2 + gap + 100;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Nền
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#e9d5ff"); // purple
  grad.addColorStop(1, "#bfdbfe"); // blue
  ctx.fillStyle = grad;
  ctx.fillRect(10, 10, W - 20, H - 20);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(20, 20, W - 40, H - 40);

  imgs.forEach((im, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = pad + col * (imgW + gap);
    const y = 40 + row * (imgH + gap);

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, imgW, imgH, 16);
    ctx.clip();
    drawImageCover(ctx, im, x, y, imgW, imgH);
    ctx.restore();
  });

  ctx.fillStyle = "#7b41b4"; // secondary
  ctx.font = "bold 36px Quicksand, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Photobooth Studio", W / 2, H - 55);

  ctx.fillStyle = "#87717a";
  ctx.font = "500 18px Quicksand, sans-serif";
  ctx.fillText(`SEOUL STYLE • ${dateStr}`, W / 2, H - 25);

  return canvas.toDataURL("image/jpeg", 0.95);
}
