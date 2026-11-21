FROM docker.io/oven/bun:alpine AS prod

WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./
RUN bun ci

# Copy rest of the required code
COPY ./cleanup ./cleanup
COPY ./server ./server
COPY ./shared ./shared

ENTRYPOINT ["bun", "cleanup/cleanup.ts"]
