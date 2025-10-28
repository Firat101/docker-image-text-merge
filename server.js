const express = require('express');
const { createCanvas, loadImage } = require('canvas');

const app = express();
const PORT = process.env.PORT || 3000; // Render.com gibi platformlar PORT'u kendi ayarlar

// GET /generate?imageUrl=...&text=... endpoint'i
app.post('/generate', async (req, res) => {
  const { imageUrl, list_options, items } = req.body;

  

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
    let currentY = list_options.start_y;
    context.font = `${list_options.font_size}px Arial`;
    context.fillStyle = list_options.color;

    // Metni ortala
    items.forEach((itemText) => {
    // Metni yaz
    context.fillText(itemText, list_options.start_x, currentY);
    
    // Bir sonraki satir icin Y konumunu artir
    currentY += list_options.line_height; 
  });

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