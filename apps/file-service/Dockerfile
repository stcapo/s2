# ---------------------------------------
# Stage 1: Builder
# ---------------------------------------
FROM node:18-alpine AS builder

RUN npm config set registry https://registry.npmmirror.com/

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY tsconfig.base.json ./
COPY nx.json ./

COPY apps/file-service ./apps/file-service
COPY libs ./libs

ENV NX_DAEMON=false
RUN npx nx build file-service --prod

# ---------------------------------------
# Stage 2: Runtime
# ---------------------------------------
FROM node:18-alpine

RUN npm config set registry https://registry.npmmirror.com/

WORKDIR /app

RUN apk add --no-cache dumb-init

COPY package*.json ./

RUN npm install --legacy-peer-deps --only=production && npm cache clean --force

COPY --from=builder /app/dist/apps/file-service ./dist

RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001
USER nestjs

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3006/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

EXPOSE 3006

ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/main.js"]
