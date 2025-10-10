# --- Build stage ---
FROM node:20-alpine AS build
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Runtime stage ---
FROM node:20-alpine AS runtime
WORKDIR /usr/src/app

# Instala solo deps de producción
COPY --from=build /usr/src/app/package*.json ./
RUN npm ci --omit=dev

# Copia prisma y dist (el orden importa para poder generar)
COPY --from=build /usr/src/app/prisma ./prisma
COPY --from=build /usr/src/app/dist ./dist

# 🔧 Generar el cliente de Prisma en runtime (aunque prisma CLI no esté como devDep)
RUN npx prisma generate

EXPOSE 3000

RUN addgroup -S app && adduser -S app -G app
USER app

# Aplica migraciones y arranca
CMD [ "sh", "-c", "npx prisma migrate deploy && node dist/server.js" ]
