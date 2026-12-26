function autoname(doc) { doc.name = doc.communication_medium || doc.communication_channel || doc.name; }
export default { autoname };
