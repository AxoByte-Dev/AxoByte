# 1. Imagen base: Node 20 (requerido por Next 16)
FROM node:20-alpine

# 2. Directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiamos solo package.json y lock primero
COPY package*.json ./

# 4. Instalamos dependencias (usa ci para que coincida con package-lock)
RUN npm ci

# 5. Copiamos el resto del código
COPY . .

# 6. Build de Next.js en modo producción
RUN npm run build

# 7. Configuración de entorno dentro del contenedor
ENV NODE_ENV=production
ENV PORT=3000

# 8. Exponemos el puerto interno donde correrá Next
EXPOSE 3000

# 9. Comando de inicio: usa el script "start" (next start -p 3000)
CMD ["npm", "start"]
