# syntax=docker/dockerfile:1

FROM node:24-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=8080 \
    STATIC_DIR=dist/ho_so_vu_an_02

RUN apt-get update \
    && apt-get install -y --no-install-recommends espeak-ng \
    && rm -rf /var/lib/apt/lists/*

COPY server.mjs ./server.mjs
COPY vite.vietnameseTtsProxy.js ./vite.vietnameseTtsProxy.js
COPY --from=build /app/dist/ho_so_vu_an_02 ./dist/ho_so_vu_an_02

EXPOSE 8080
CMD ["node", "server.mjs"]
