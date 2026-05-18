import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function downloadResumePdf(element, fileName = 'resume.pdf') {
  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
  });

  const image = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const width = pdf.internal.pageSize.getWidth();
  const height = (canvas.height * width) / canvas.width;
  pdf.addImage(image, 'PNG', 0, 0, width, height);
  pdf.save(fileName);
}
