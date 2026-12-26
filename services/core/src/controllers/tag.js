// Port of tag.py: name = tag name.
function autoname(doc) { doc.name = doc.name || doc.tag_name; }
export default { autoname };
