# Md. Makfuzer Rahman portfolio (Next.js + Prisma) — small production image (~200MB instead of 1.5GB+)
# Dokploy: Build Type = Dockerfile, Docker File = Dockerfile, Docker Context Path = .
# All env vars (DATABASE_URL, ADMIN_*, CLOUDINARY_*, ...) go in Dokploy's Environment tab:
# they are read at runtime, nothing is baked into the image.
# DB migrations are NOT run here — run `npm run db:deploy` from your PC when the schema changes.

# 1) Install dependencies (cached until package-lock.json changes); postinstall runs "prisma generate"
FROM node:22-alpine AS deps
RUN apk add --no-cache openssl
WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci --no-audit --no-fund

# 2) Build the standalone server
FROM node:22-alpine AS build
RUN apk add --no-cache openssl
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_STANDALONE=1 \
    NEXT_TELEMETRY_DISABLED=1
RUN npx next build

# 3) Run: only the standalone server, static files and public folder
FROM node:22-alpine AS run
RUN apk add --no-cache openssl
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=build --chown=nextjs:nodejs /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
