FROM node:24-slim AS builder
WORKDIR /app
# vite has to run on node (TypeScript 7's API fails under bun); bun installs and runs the tests
COPY --from=oven/bun:1 /usr/local/bin/bun /usr/local/bin/bun
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
# a bad note fails here, so the running site is never replaced by a broken one
RUN bun run test && bun run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=builder /app/package.json ./
COPY --from=builder /app/build ./build
COPY --from=builder /app/content ./content
USER node
EXPOSE 3000
CMD ["node", "build"]
