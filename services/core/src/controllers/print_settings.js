async function validate(doc, frappe) {
  doc.pdf_page_size = doc.pdf_page_size || 'A4';
  doc.pdf_page_height = doc.pdf_page_height ?? 0;
  doc.pdf_page_width = doc.pdf_page_width ?? 0;
}
export default { validate };
