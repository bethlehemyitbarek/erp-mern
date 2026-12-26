# Per-service image — build from the REPO ROOT:
#   docker build -f services/payroll/Dockerfile -t erp-payroll .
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
EXPOSE 8018
CMD ["node", "services/payroll/index.js"]
