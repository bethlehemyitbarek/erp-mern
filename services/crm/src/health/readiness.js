// GET /health/ready — 200 only when MongoDB is connected (k8s readiness probe).
export default (registry) => (_req, res) => {
  const up = registry.connection.readyState === 1;
  res.status(up ? 200 : 503).json({
    status: up ? 'ready' : 'not ready',
    mongo: registry.connection.readyState,
  });
};
