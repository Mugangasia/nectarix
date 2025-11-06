
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CartItem } from '@/contexts/CartContext';

// Define interface for order details
interface OrderDetails {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerAddress: string;
  items: CartItem[];
  total: number;
}

// Generate PDF with Nectarix branding and order details
export const generateOrderPdf = async (orderDetails: OrderDetails): Promise<Blob> => {
  // Create new PDF document
  const doc = new jsPDF();
  
  // Set document properties
  doc.setProperties({
    title: `Nectarix Order ${orderDetails.orderNumber}`,
    subject: 'Order Confirmation',
    author: 'Nectarix Premium Syrups',
    creator: 'Nectarix E-commerce System'
  });
  
  // Add Nectarix branding header
  // Logo placeholder - in a real implementation, you would add a real logo
  doc.setFillColor(255, 140, 0); // Nectarix orange color
  doc.rect(0, 0, doc.internal.pageSize.width, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('NECTARIX', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Premium Cocktail & Mocktail Syrups', 105, 30, { align: 'center' });
  
  // Reset text color for the rest of the document
  doc.setTextColor(0, 0, 0);
  
  // Add order information
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Order Confirmation', 20, 60);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Order #:', 20, 75);
  doc.setFont('helvetica', 'normal');
  doc.text(orderDetails.orderNumber, 55, 75);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Date:', 20, 85);
  doc.setFont('helvetica', 'normal');
  doc.text(new Date().toLocaleDateString(), 55, 85);
  
  // Customer information
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Customer Information', 20, 105);
  
  doc.setFontSize(12);
  doc.text('Name:', 20, 120);
  doc.setFont('helvetica', 'normal');
  doc.text(orderDetails.customerName, 55, 120);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Phone:', 20, 130);
  doc.setFont('helvetica', 'normal');
  doc.text(orderDetails.customerPhone, 55, 130);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Email:', 20, 140);
  doc.setFont('helvetica', 'normal');
  doc.text(orderDetails.customerEmail, 55, 140);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Address:', 20, 150);
  doc.setFont('helvetica', 'normal');
  doc.text(orderDetails.customerAddress, 55, 150, { maxWidth: 100 });
  
  // Order details table
  autoTable(doc, {
    startY: 170,
    head: [['Item', 'Volume', 'Quantity', 'Unit Price', 'Total']],
    body: orderDetails.items.map(item => [
      item.name,
      item.volume,
      item.quantity.toString(),
      `KES ${item.priceWithVat.toFixed(2)}`,
      `KES ${(item.quantity * item.priceWithVat).toFixed(2)}`
    ]),
    foot: [
      ['', '', '', 'Total:', `KES ${orderDetails.total.toFixed(2)}`]
    ],
    theme: 'striped',
    headStyles: {
      fillColor: [255, 140, 0],
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    footStyles: {
      fillColor: [240, 240, 240],
      fontStyle: 'bold'
    }
  });
  
  // Footer with thank you message
  // @ts-ignore - TypeScript doesn't know about the lastAutoTable property
  const finalY = (doc as any).lastAutoTable.finalY || 200;
  
  doc.setFontSize(11);
  doc.text(
    'Thank you for your order! For any questions, please contact us at support@nectarix.com',
    105, 
    finalY + 20, 
    { align: 'center', maxWidth: 170 }
  );
  
  // Add a border at the bottom with Nectarix branding color
  doc.setFillColor(255, 140, 0);
  doc.rect(0, 280, doc.internal.pageSize.width, 15, 'F');
  
  // Convert the PDF to a blob and return it
  return doc.output('blob');
};
