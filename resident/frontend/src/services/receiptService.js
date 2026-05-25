/**
 * generateReceipt — Downloads a styled PDF payment receipt.
 * Works with jsPDF v4 (no jspdf-autotable dependency needed).
 */
export const generateReceipt = (bill) => {
    // Dynamically import jsPDF to avoid SSR issues
    import('jspdf').then(({ jsPDF }) => {
        const doc = new jsPDF({ unit: 'pt', format: 'a4' });
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // ── Header Background ─────────────────────────────────────────────────
        doc.setFillColor(79, 70, 229); // Indigo-600
        doc.rect(0, 0, pageWidth, 90, 'F');

        // ── Accent stripe ─────────────────────────────────────────────────────
        doc.setFillColor(99, 102, 241); // Indigo-500
        doc.rect(0, 85, pageWidth, 5, 'F');

        // ── Brand name ────────────────────────────────────────────────────────
        doc.setFontSize(28);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(255, 255, 255);
        doc.text('ResidentPro', 40, 42);

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(199, 210, 254); // indigo-200
        doc.text('MODERN HOUSING MANAGEMENT SYSTEM', 40, 58);

        // ── Receipt label (right side) ────────────────────────────────────────
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(255, 255, 255);
        doc.text('PAYMENT RECEIPT', pageWidth - 40, 42, { align: 'right' });

        const receiptNo = `REC-${Date.now().toString().slice(-8)}`;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(199, 210, 254);
        doc.text(`Receipt No: ${receiptNo}`, pageWidth - 40, 58, { align: 'right' });

        // ── Success badge ─────────────────────────────────────────────────────
        doc.setFillColor(16, 185, 129); // emerald-500
        doc.roundedRect(pageWidth - 150, 60, 110, 20, 4, 4, 'F');
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(255, 255, 255);
        doc.text('✓  PAYMENT VERIFIED', pageWidth - 95, 73, { align: 'center' });

        // ── Billed To section ─────────────────────────────────────────────────
        let y = 130;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(107, 114, 128); // gray-500
        doc.text('BILLED TO', 40, y);

        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(17, 24, 39); // gray-900
        doc.text('Valued Resident Member', 40, y + 16);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(75, 85, 99); // gray-600
        doc.text('ResidentPro Housing Society', 40, y + 30);

        // ── Payment Info section (right) ──────────────────────────────────────
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(107, 114, 128);
        doc.text('PAYMENT INFORMATION', pageWidth / 2 + 40, y);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(75, 85, 99);
        doc.text(`Date: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, pageWidth / 2 + 40, y + 16);
        doc.text(`Paid On: ${bill.paidDate || new Date().toISOString().split('T')[0]}`, pageWidth / 2 + 40, y + 30);
        doc.text('Method: Online Payment', pageWidth / 2 + 40, y + 44);
        doc.text('Status: SUCCESSFUL', pageWidth / 2 + 40, y + 58);

        // ── Divider ───────────────────────────────────────────────────────────
        y = 220;
        doc.setDrawColor(229, 231, 235); // gray-200
        doc.setLineWidth(1);
        doc.line(40, y, pageWidth - 40, y);

        // ── Table Header ──────────────────────────────────────────────────────
        y = 240;
        doc.setFillColor(238, 242, 255); // indigo-50
        doc.rect(40, y, pageWidth - 80, 26, 'F');

        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(79, 70, 229); // indigo-600
        doc.text('DESCRIPTION', 55, y + 17);
        doc.text('CATEGORY', pageWidth / 2 - 60, y + 17);
        doc.text('DATE', pageWidth / 2 + 50, y + 17);
        doc.text('AMOUNT', pageWidth - 55, y + 17, { align: 'right' });

        // ── Table Row ─────────────────────────────────────────────────────────
        y = 266;
        doc.setFillColor(255, 255, 255);
        doc.rect(40, y, pageWidth - 80, 32, 'F');
        doc.setDrawColor(229, 231, 235);
        doc.rect(40, y, pageWidth - 80, 32, 'S');

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(17, 24, 39);
        doc.text(`${bill.name} – ${bill.type}`, 55, y + 20);

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(75, 85, 99);
        doc.text((bill.category || 'maintenance').toUpperCase(), pageWidth / 2 - 60, y + 20);
        doc.text(bill.date || new Date().toISOString().split('T')[0], pageWidth / 2 + 50, y + 20);

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(17, 24, 39);
        doc.text(`INR ${bill.amount.toLocaleString('en-IN')}`, pageWidth - 55, y + 20, { align: 'right' });

        // ── Total ─────────────────────────────────────────────────────────────
        y = 330;
        doc.setFillColor(79, 70, 229);
        doc.rect(40, y, pageWidth - 80, 36, 'F');

        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(255, 255, 255);
        doc.text('TOTAL AMOUNT PAID', 55, y + 23);
        doc.setFontSize(14);
        doc.text(`₹ ${bill.amount.toLocaleString('en-IN')}`, pageWidth - 55, y + 23, { align: 'right' });

        // ── Note ─────────────────────────────────────────────────────────────
        y = 400;
        doc.setFillColor(240, 253, 244); // green-50
        doc.roundedRect(40, y, pageWidth - 80, 50, 6, 6, 'F');
        doc.setFillColor(16, 185, 129);
        doc.roundedRect(40, y, 4, 50, 2, 2, 'F');

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(5, 150, 105); // emerald-600
        doc.text('Payment Successful', 55, y + 18);

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(52, 211, 153); // emerald-400
        doc.text('This is a system-generated receipt and is valid without a signature.', 55, y + 33);
        doc.text(`Transaction ID: TXN-${Date.now().toString(36).toUpperCase()}`, 55, y + 45);

        // ── Footer ────────────────────────────────────────────────────────────
        doc.setFillColor(249, 250, 251); // gray-50
        doc.rect(0, pageHeight - 50, pageWidth, 50, 'F');

        doc.setFontSize(8);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(156, 163, 175); // gray-400
        doc.text('ResidentPro — Modern Housing Management System', pageWidth / 2, pageHeight - 28, { align: 'center' });
        doc.text('For support: support@residentpro.in  |  www.residentpro.in', pageWidth / 2, pageHeight - 15, { align: 'center' });

        // ── Save ──────────────────────────────────────────────────────────────
        const filename = `Receipt_${(bill.name || 'Bill').replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
        doc.save(filename);
    }).catch((err) => {
        console.error('Failed to generate receipt:', err);
        // Error is handled silently — the calling component should handle UI feedback
    });
};