import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const HtmlDocx: any = require('html-docx-js/dist/html-docx');

export async function exportAsPDF(elementId: string, fileName: string) {
  const el = document.getElementById(elementId);
  if (!el) throw new Error(`Element #${elementId} not found`);

  const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
  const img = canvas.toDataURL('image/png');

  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(img, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    pdf.addPage();
    position = 0;
    pdf.addImage(img, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(`${fileName}.pdf`);
}

export function exportAsWord(elementId: string, fileName: string) {
  const el = document.getElementById(elementId);
  if (!el) throw new Error(`Element #${elementId} not found`);

  const html = `
    <!DOCTYPE html>
    <html><head><meta charset="utf-8" /></head>
    <body>${el.outerHTML}</body></html>
  `;
  const blob = HtmlDocx.asBlob(html, { orientation: 'portrait' });
  saveAs(blob, `${fileName}.docx`);
}
