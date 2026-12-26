// Port of project.py core: status, % complete from tasks, dates.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.status = doc.status || 'Open';
  if (doc.expected_end_date && doc.expected_start_date &&
      new Date(doc.expected_end_date) < new Date(doc.expected_start_date)) {
    frappe.throw('Expected End Date cannot be before Expected Start Date');
  }
}

async function onUpdate(doc, frappe) {
  // recompute percent_complete from tasks
  const tasks = await frappe.db.getList('Task', {
    filters: { project: doc.name }, fields: ['status', 'progress'] })
    .catch(() => []);
  if (tasks.length) {
    const done = tasks.filter((t) => t.status === 'Completed').length;
    const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
    if (pct !== doc.percent_complete) {
      await frappe.db.setValue('Project', doc.name, { percent_complete: pct });
    }
  }
}

export default { validate, onUpdate };
