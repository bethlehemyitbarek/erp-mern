// Port of chart_of_accounts_importer.py core: validates an uploaded tree and
// materializes the chart. File upload/parse is simplified — expects a
// `accounts_tree` JSON payload mapping parent→children.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is mandatory');
}

export const methods = {
  'accounts.import_chart': async (frappe, body) => {
    // body.tree: [{account_name, parent_account, account_type, is_group}]
    const { company, tree } = body;
    if (!Array.isArray(tree) || !tree.length) {
      frappe.throw('Provide a tree array of accounts');
    }
    const created = [];
    for (const node of tree) {
      const acc = await frappe.services.insert('Account', {
        account_name: node.account_name,
        company,
        parent_account: node.parent_account || undefined,
        account_type: node.account_type,
        is_group: node.is_group ? 1 : 0,
        __ignore_mandatory: !node.parent_account && node.is_group ? true : undefined,
      }).catch((e) => ({ name: null, error: e.message }));
      created.push(acc.name || acc.error);
    }
    return { created };
  },
};

export default { validate, methods };
