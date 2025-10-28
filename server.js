const express = require('express');
const { createCanvas, loadImage } = require('canvas');

const app = express();
const PORT = process.env.PORT || 3000; // Render.com gibi platformlar PORT'u kendi ayarlar

// GET /generate?imageUrl=...&text=... endpoint'i
app.get('/generate', async (req, res) => {
  const { imageUrl, text } = req.query;

  if (!imageUrl || !text) {
    return res.status(400).send({ error: 'Lutfen "imageUrl" ve "text" parametrelerini gonderin.' });
  }

  try {
    // 1. Arka plan resmini URL'den yukle
    const background = await loadImage(imageUrl);
    const width = background.width;
    const height = background.height;

    // 2. Canvas'i olustur
    const canvas = createCanvas(width, height);
    const context = canvas.getContext('2d');

    // 3. Arka plan resmini ciz
    context.drawImage(background, 0, 0, width, height);

    // 4. Metni ekle (Placeholder'i doldur)
    // Bu kismi istedigin gibi gelistirebilirsin (font, boyut, konum vb.)
    const fontSize = height / 10; // Resim yuksekligine gore dinamik font boyutu
    context.fillStyle = '#FFFFFF';
    context.font = `bold ${fontSize}px Arial`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    // Metni ortala
    context.fillText(text, width / 2, height / 2);

    // 5. Resmi buffer'a cevir ve dondur
    const buffer = canvas.toBuffer('image/png');
    res.setHeader('Content-Type', 'image/png');
    res.send(buffer);

  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Resim olusturulurken bir hata olustu.', details: error.message });
  }
});

// Sunucuyu baslat
app.listen(PORT, () => {
  console.log(`Resim API sunucusu ${PORT} portunda calisiyor...`);
});