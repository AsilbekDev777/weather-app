# Base image
FROM node:22-alpine

# Ishlash papkasi
WORKDIR /app

# package.json va package-lock.json ni copy qilib, dependencies o'rnatamiz
COPY package*.json ./
RUN npm install

# App fayllarini copy qilamiz
COPY . .

# Angular serverni container ichida ham hostdan ochish uchun port
EXPOSE 4200

# npm start ni 0.0.0.0 ga bind qilamiz
CMD ["npm", "start", "--", "--host", "0.0.0.0"]
