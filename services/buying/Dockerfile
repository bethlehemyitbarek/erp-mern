# Per-service image — build from the REPO ROOT:
#   docker build -f services/buying/Dockerfile -t erp-buying .
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
COPY packages/doc-engine/package.json packages/doc-engine/
COPY packages/erp-lib/package.json packages/erp-lib/
COPY services/ services/
COPY packages/ packages/
COPY manifest.json .
RUN npm install --omit=dev
ENV COMPOSE_MODE=1
EXPOSE 8006
CMD ["node", "services/buying/index.js"]
