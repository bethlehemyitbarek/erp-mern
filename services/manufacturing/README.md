# @erp/manufacturing

ERPNext-MERN microservice — owns the **manufacturing** domain.

## Layout (BKG standard)

| Path | Contents |
|---|---|
| `src/doctypes/` | 53 DocType JSON specs → Mongoose models (generated; BKG `models/` equivalent) |
| `src/controllers/` | 19 ported business-logic controllers (BKG `controllers/` + `services/` merged) |
| `src/middlewares/` | requestId + rateLimiter auto-mounted; role/validate are route-level factories |
| `src/clients/` | service-JWT HTTP client for cross-service calls |
| `src/utils/` | logger, ApiError, asyncHandler, errorHandler, pagination, pick |
| `src/docs/swagger.js` | OpenAPI generated from metas → `GET /api/docs.json` |
| `src/health/` | liveness + readiness probes |
| `src/{events,jobs,cache,migrations,seeders}` | extension points (empty) |
| `config/` · `scripts/` · `deploy/k8s/` · `tests/` | env config, ops scripts, manifests, tests |

> No `.sequelizerc`/ORM config — models are generated from DocType specs by `@erp/doc-engine`.

## Endpoints

- `GET /health` `/health/live` `/health/ready` — probes
- `GET /manifest` — doctypes owned
- `GET /api/docs.json` — OpenAPI 3 spec
- `/api/resource/<DocType>[/<name>]` — CRUD + lifecycle
- `POST /api/method/<fn>` — whitelisted controller methods

## Run

```bash
make dev              # or: node index.js
```

Port **8010** · Mongo `erp_manufacturing` · Env: `.env.dev.env`
