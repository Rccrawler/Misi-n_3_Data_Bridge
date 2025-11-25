FROM node:20-alpine AS deps
# Fase 1: instalar dependencias y preparar entorno de desarrollo
WORKDIR /app
COPY package*.json ./
RUN npm install --include=dev


FROM node:20-alpine AS builder

# Fase 2: construir la app (ts -> js)
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner

# Fase 3: imagen final para producción
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm ci --omit=dev && addgroup -S nodegrp && adduser -S nodeusr -G nodegrp && chown -R nodeusr:nodegrp /app
USER nodeusr
EXPOSE 3000
CMD ["node", "dist/main.js"]