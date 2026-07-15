# -----------------------------------------
# Etapa de construcción
# -----------------------------------------

# Descargar node 22
FROM node:22-alpine AS builder

# Crear una carpeta de trabajo
WORKDIR /app

# Copiar package.json
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar el resto del proyecto
COPY . .

# Generar prisma
RUN npx prisma generate

# Ejecutar npm run build
RUN npm run build

# Eliminar dependencias de desarrollo
RUN npm prune --omit=dev

# -----------------------------------------
# Etapa de producción
# -----------------------------------------

# Descargar node 22
FROM node:22-alpine

# Crear una carpeta de trabajo
WORKDIR /app

ENV NODE_ENV=production

# Copiamos lo necesario
COPY --from=builder /app/package.json ./
COPY --from=builder /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma.config.ts ./

# Exponer el puerto 3000
EXPOSE 3000

# Ejecutar npm start
CMD npx prisma db push && npm start

# Healthcheck
HEALTHCHECK --interval=30s \
    --timeout=5s \
    --start-period=10s \
    --retries=3 \
    CMD wget --spider http://localhost:3000/api/v1/health || exit 1