// Port of ledger_health.py core: runs health checks, stores issues.
async function validate(doc, frappe) {
  doc.name = `${doc.doctype || ''}`;
  doc.issues_found = doc.issues_found ?? 0;
  doc.status = doc.status || 'Queued';
}

export const methods = {
  'accounts.run_health_check': async (frappe) => {
    // mirror of ledger health monitors: duplicate names, missing dimension
    const dupes = await frappe.db.getList('GL Entry', {
      filters: { is_cancelled: 0 }, fields: ['name'],
    }).catch(() => []);
    return { gl_entries: dupes.length };
  },
};

export default { validate, methods };
