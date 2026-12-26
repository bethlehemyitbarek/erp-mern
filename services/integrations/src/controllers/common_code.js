// Port of common_code.py: shared identifier codes.
function autoname(doc) { doc.name = doc.common_code || doc.code; }
export default { autoname };
