// GET /health/live — process is up (no dependency checks; k8s liveness probe).
export default (registry) => (_req, res) => res.json({ status: 'alive' });
