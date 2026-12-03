# --- build: full deps + sources, produces .next/standalone ---
FROM node:20-bookworm-slim AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# prisma.config.ts and route collection need *a* URL at build time; the real one comes from
# the container environment at runtime. Secrets are deliberately not baked into the image.
ARG DATABASE_URL=postgresql://build:build@localhost:5432/build
ENV DATABASE_URL=$DATABASE_URL
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npx prisma generate
RUN npm run build

RUN mkdir -p .next/standalone/.next \
 && cp -r .next/static .next/standalone/.next/static \
 && cp -r public .next/standalone/

# --- runtime: only the standalone server (no sources, no dev deps) ---
FROM node:20-bookworm-slim AS runner

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3001

# Same path as before: the uploads volume is mounted at /app/.next/standalone/public/files/uploads.
# Runs as root like the previous image, because files already in that volume are owned by root.
WORKDIR /app/.next/standalone
COPY --from=builder /app/.next/standalone ./

EXPOSE 3001

CMD ["node", "server.js"]
