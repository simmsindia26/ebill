const express = require("express");
const router = express.Router();
const Bill = require("../models/bill");
const PDFDocument = require("pdfkit");
const path = require("path");


// ================= CREATE BILL =================
router.post("/create-bill", async (req, res) => {
  try {
    const count = await Bill.countDocuments();

    const receiptNumber = `TC-${new Date().getFullYear()}-${count + 1}`;

    const bill = new Bill({
      ...req.body,
      receiptNumber
    });

    await bill.save();

    res.json({
      success: true,
      message: "Bill created",
      bill
    });

  } catch (error) {
    res.status(500).json(error);
  }
});


// ================= GET ALL BILLS =================
router.get("/all-bills", async (req, res) => {
  try {
    const bills = await Bill.find().sort({ date: -1 });
    res.json(bills);
  } catch (error) {
    res.status(500).json(error);
  }
});


// ================= SIMPLE PDF VIEW =================
router.get("/bill-pdf/:id", async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    doc.pipe(res);

    doc.fontSize(20).text("TOPPERS CLASSES", { align: "center" });
    doc.fontSize(14).text("Fee Receipt", { align: "center" });

    doc.moveDown();

    doc.fontSize(12);

    doc.text(`Receipt No : ${bill.receiptNumber}`);
    doc.text(`Branch     : ${bill.branchName}`);
    doc.text(`Student    : ${bill.studentName}`);
    doc.text(`Class      : ${bill.class}`);
    doc.text(`Session    : ${bill.session}`);
    doc.text(`Month      : ${bill.month}`);
    doc.text(`Fee Type   : ${bill.feeType}`);

    doc.moveDown();

    doc.text(`Total Amount : \u20B9${bill.totalAmount}`);
    doc.text(`Paid Amount  : \u20B9${bill.paidAmount}`);

    const balance = bill.totalAmount - bill.paidAmount;

    doc.text(`Balance      : \u20B9${balance}`);

    doc.moveDown();

    doc.text(`Payment Mode : ${bill.paymentMode}`);
    doc.text(`Deposited By : ${bill.depositedBy}`);
    doc.text(`Date         : ${new Date(bill.date).toLocaleDateString()}`);

    doc.end();

  } catch (error) {
    res.status(500).json({ error: "PDF error" });
  }
});


// ================= DOWNLOAD PDF (DESIGNED) =================
router.get("/download-bill/:id", async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);

    const fontPath = path.join(__dirname, "../assets/fonts/Poppins-Regular.ttf");
    const bgPath = path.join(__dirname, "../assets/ebill.png");

    const formatINR = (amount) => {
      return new Intl.NumberFormat("en-IN").format(amount);
    };

    const balance = bill.totalAmount - bill.paidAmount;

    const doc = new PDFDocument({
      size: [350, 600],
      margin: 0
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=receipt-${bill.receiptNumber}.pdf`
    );

    doc.pipe(res);

    // FONT
    doc.registerFont("custom", fontPath);
    doc.font("custom");

    // BACKGROUND
    doc.image(bgPath, 0, 0, {
      width: doc.page.width,
      height: doc.page.height
    });

    // HEADER

    // RECEIPT INFO
    doc.fontSize(10);
    doc.text(`Receipt No : ${bill.receiptNumber}`, 20, 110);
    doc.text(`Date : ${new Date(bill.date).toLocaleDateString()}`, 230, 110);
const drawBox = (label, value, y) => {
  doc.rect(20, y, 310, 25).stroke(); // box border

  doc.fontSize(11);
  doc.fillColor("black");

  doc.text(label, 25, y + 7);

  // right aligned value (clean UI)
  doc.text(value || "-", 150, y + 7, {
    width: 160,
    align: "right"
  });
};
  let y = 140;

// STUDENT DETAILS
drawBox("Branch", bill.branchName, y);
y += 30;

drawBox("Student Name", bill.studentName, y);
y += 30;

drawBox("Class", bill.class, y);
y += 30;

drawBox("Session", bill.session, y);
y += 30;

drawBox("Month", bill.month, y);
y += 30;

drawBox("Fee Type", bill.feeType, y);
y += 30;

// PAYMENT DETAILS
drawBox("Total Amount", `₹ ${formatINR(bill.totalAmount)}`, y);
y += 30;

drawBox("Paid Amount", `₹ ${formatINR(bill.paidAmount)}`, y);
y += 30;

// 🔥 Highlight Balance (Important)


// OTHER DETAILS
drawBox("Payment Mode", bill.paymentMode, y);
y += 30;

drawBox("Deposited By", bill.depositedBy, y);
    // FOOTER
    doc.fontSize(10);
    doc.text(`Signed By : ${bill.signedBy}`, 220, 520);

    doc.end();

  } catch (error) {
    res.status(500).json({ error: "Failed to generate PDF" });
  }
});

module.exports = router;