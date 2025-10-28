# 1. Adım: Node.js 20'nin oldugu bir Linux imaji ile basla
FROM node:20-slim

# 2. Adım: Calisma klasoru olustur
WORKDIR /app

# 3. Adım: (EN ONEMLI KISIM) canvas'in ihtiyac duydugu 'mutfak araclarini' kur
RUN apt-get update && apt-get install -y \
    libcairo2-dev \
    libpango1.0-dev \
    libjpeg-dev \
    libgif-dev \
    librsvg2-dev \
 && apt-get clean && rm -rf /var/lib/apt/lists/*

# 4. Adım: package.json dosyasini kopyala ve malzemeleri (paketleri) yukle
# Bu adim, 'canvas'in dogru sekilde (Linux icinde) derlenmesini saglar
COPY package.json package-lock.json* ./
RUN npm install

# 5. Adım: Geri kalan tum kodumuzu (server.js) kopyala
COPY . .

# 6. Adım: Uygulamanin disariya acik olan portunu belirt
EXPOSE 3000

# 7. Adım: Konteyner calistiginda hangi komutu calistiracagini soyle
CMD [ "npm", "start" ]