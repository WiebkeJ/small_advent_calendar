FROM oven/bun:latest AS base

WORKDIR /app

COPY backend/package.json backend/bun.lock* ./

RUN bun install --frozen-lockfile

COPY backend/ .

ENV PORT=3000

EXPOSE 3000

CMD ["bun", "run", "start"]
