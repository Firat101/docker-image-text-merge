const express = require('express');
const { createCanvas, loadImage } = require('canvas');

const app = express();
const PORT = process.env.PORT || 3000;

// !!! EKSİK SATIR BURAYA EKLENDİ !!!
// Gelen JSON verilerini (req.body) okuyabilmek için bu satır şart.
app.use(express.json()); 

// POST /generate endpoint'i
app.post('/generate', async (req, res) => {
  const { imageUrl, list_options, items } = req.body;

  // JSON'un dogru gelip gelmedigini kontrol et
  if (!imageUrl || !list_options || !items) {
    return res.status(400).send({ error: 'Eksik parametre: imageUrl, list_options ve items gereklidir.' });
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

    // 4. Metni ekle
    let currentY = list_options.start_y;
    context.font = `${list_options.font_size}px Arial`;
    context.fillStyle = list_options.color;

    items.forEach((itemText) => {
      context.fillText(itemText, list_options.start_x, currentY);
      currentY += list_options.line_height; 
    });

    // 5. Resmi buffer'a cevir ve dondur
    const buffer = canvas.toBuffer('image/png');
    res.setHeader('Content-Type', 'image/png');
    res.send(buffer);

  } catch (error) {
    console.error(error);
    // Hatanin nedenini JSON olarak goster
    res.status(500).send({ error: 'Resim olusturulurken bir hata olustu.', details: error.message });
  }
});

// Sunucuyu baslat
app.listen(PORT, () => {
  console.log(`Resim API sunucusu ${PORT} portunda calisiyor...`);
});