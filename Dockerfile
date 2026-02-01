# ========================
# Stage 1: Build
# ========================
FROM node:20 AS builder

WORKDIR /app

# Copiar package.json y lock
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el código
COPY . .

# Build NestJS
RUN npm run build

# ========================
# Stage 2: Runtime
# ========================
FROM node:20-slim

WORKDIR /app

# Copiar node_modules y build desde el stage builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Exponer puerto
EXPOSE 3005

CMD ["node", "dist/main.js"]
