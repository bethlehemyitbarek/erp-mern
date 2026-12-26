// Port of location.py (NestedSet tree): coordinate bounds, GeoJSON area
// roll-up into ancestors, tree guards. lft/rgt are engine-managed defaults.
const EARTH_RADIUS = 6378137;

const getFeatures = (doc) => {
  if (!doc.location) return [];
  try {
    let features = JSON.parse(doc.location).features;
    if (!Array.isArray(features)) features = JSON.parse(features);
    return Array.isArray(features) ? features : [];
  } catch {
    return [];
  }
};

const setFeatures = (doc, features) => {
  const loc = doc.location
    ? JSON.parse(doc.location)
    : { type: 'FeatureCollection', features: [] };
  loc.features = features;
  doc.location = JSON.stringify(loc);
};

function ringArea(coords) {
  let area = 0;
  const n = coords.length;
  if (n > 2) {
    for (let i = 0; i < n; i++) {
      const [lo, mi, up] =
        i === n - 2 ? [n - 2, n - 1, 0]
        : i === n - 1 ? [n - 1, 0, 1]
        : [i, i + 1, i + 2];
      area +=
        ((coords[up][0] * Math.PI) / 180 - (coords[lo][0] * Math.PI) / 180) *
        Math.sin((coords[mi][1] * Math.PI) / 180);
    }
    area = (area * EARTH_RADIUS * EARTH_RADIUS) / 2;
  }
  return area;
}

function polygonArea(coords) {
  if (!coords) return 0;
  let area = Math.abs(ringArea(coords[0]));
  for (let i = 1; i < coords.length; i++) area -= Math.abs(ringArea(coords[i]));
  return area;
}

function computeArea(features) {
  let total = 0;
  for (const f of features) {
    const t = f?.geometry?.type;
    if (t === 'Polygon') total += polygonArea(f.geometry.coordinates);
    else if (t === 'Point' && f?.properties?.point_type === 'circle')
      total += Math.PI * Math.pow(f.properties.radius, 2);
  }
  return total;
}

// walk the parent_location chain upward (engine keeps no lft/rgt index)
async function ancestorsOf(doc, frappe) {
  const out = [];
  const seen = new Set();
  let cur = doc.parent_location;
  while (cur && !seen.has(cur)) {
    seen.add(cur);
    out.push(cur);
    const parent = await frappe.db.getDoc('Location', cur).catch(() => null);
    cur = parent?.parent_location;
  }
  return out;
}

async function descendantsOf(name, frappe) {
  const out = [];
  let frontier = [name];
  while (frontier.length) {
    const rows = await frappe.db
      .getList('Location', {
        filters: { parent_location: ['in', frontier] },
        fields: ['name'],
      })
      .catch(() => []);
    frontier = rows.map((r) => r.name).filter(Boolean);
    out.push(...frontier);
  }
  return out;
}

// features drawn on `doc` itself, tagged with its location_name
const ownFeatures = (doc, subtree) =>
  getFeatures(doc)
    .filter((f) => !(f?.properties?.feature_of in subtree) || f.properties.feature_of === doc.name)
    .map((f) => ({
      ...f,
      properties: { ...(f.properties || {}), child_feature: true, feature_of: doc.location_name },
    }));

async function validate(doc, frappe) {
  doc.location_name = (doc.location_name || '').trim();
  if (Math.abs(Number(doc.latitude) || 0) > 90)
    frappe.throw('Latitude must be between -90 and 90');
  if (Math.abs(Number(doc.longitude) || 0) > 180)
    frappe.throw('Longitude must be between -180 and 180');
  doc.area = computeArea(getFeatures(doc));
  if (doc.parent_location === doc.name)
    frappe.throw('Location cannot be its own parent');
  doc.is_group = doc.is_group ?? 0;
  doc.is_container = doc.is_container ?? 0;
  doc.lft = doc.lft ?? 0;
  doc.rgt = doc.rgt ?? 0;
  // ancestors BEFORE this save — so onUpdate can strip stale features on reparent
  const saved = doc.name
    ? await frappe.db.getDoc('Location', doc.name).catch(() => null)
    : null;
  doc._prevAncestors = saved ? await ancestorsOf(saved, frappe) : [];
}

async function onUpdate(doc, frappe) {
  const ancestors = await ancestorsOf(doc, frappe);
  const prev = (doc._prevAncestors || []).filter((a) => !ancestors.includes(a));
  if (!ancestors.length && !prev.length) return;

  const descendants = await descendantsOf(doc.name, frappe);
  const subtree = new Set([doc.name, ...descendants]);
  const features = ownFeatures(doc, subtree);
  for (const dName of descendants) {
    const d = await frappe.db.getDoc('Location', dName).catch(() => null);
    if (d) features.push(...ownFeatures(d, subtree));
  }

  for (const ancestor of prev) {
    const anc = await frappe.db.getDoc('Location', ancestor).catch(() => null);
    if (!anc) continue;
    const kept = getFeatures(anc).filter(
      (f) => !subtree.has(f?.properties?.feature_of)
    );
    setFeatures(anc, kept);
    await frappe.db.setValue('Location', ancestor, {
      location: anc.location,
      area: computeArea(kept),
    });
  }
  for (const ancestor of ancestors) {
    const anc = await frappe.db.getDoc('Location', ancestor).catch(() => null);
    if (!anc) continue;
    const kept = getFeatures(anc).filter(
      (f) => !subtree.has(f?.properties?.feature_of)
    );
    const merged = [...kept, ...features];
    setFeatures(anc, merged);
    await frappe.db.setValue('Location', ancestor, {
      location: anc.location,
      area: computeArea(merged),
    });
  }
}

async function onTrash(doc, frappe) {
  const children = await frappe.db
    .getList('Location', {
      filters: { parent_location: doc.name },
      fields: ['name'],
      limit: 1,
    })
    .catch(() => []);
  if (children.length) frappe.throw(`Location ${doc.name} has child locations`);
}

export default { validate, onUpdate, onTrash };
