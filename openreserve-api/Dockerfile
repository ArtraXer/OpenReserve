# Descargar node 22
FROM node:22-alpine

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

# Exponer el puerto 3000
EXPOSE 3000

# Ejecutar npm run dev
CMD ["npm", "run", "dev"]