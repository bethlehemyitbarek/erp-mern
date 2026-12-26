# Per-service image — build from the REPO ROOT:
#   docker build -f services/maintenance/Dockerfile -t erp-maintenance .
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
EXPOSE 8013
CMD ["node", "services/maintenance/index.js"]
