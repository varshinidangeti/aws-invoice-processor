from fpdf import FPDF
from datetime import date, timedelta
import os

# Output directory
output_dir = "sample_invoices"
os.makedirs(output_dir, exist_ok=True)

# Sample customer data
customers = [
    ("Varshini Enterprises", "varshini@example.com", "+91-9876543210", "GSTIN: 29ABCDE1234F2Z5", "Hyderabad, India"),
    ("TechNova Pvt Ltd", "info@technova.com", "+91-9988776655", "GSTIN: 07AABCT1234F1Z6", "Bangalore, India"),
    ("GreenCore Inc", "support@greencore.com", "+91-9123456789", "GSTIN: 09XYZAB1234P9Z4", "Mumbai, India"),
    ("BrightSoft Ltd", "contact@brightsoft.com", "+91-9876501234", "GSTIN: 19LMNOP4567R2Z1", "Pune, India"),
    ("NextGen Solutions", "hello@nextgen.io", "+91-7008123456", "GSTIN: 33QWERT5678T8Z9", "Chennai, India")
]

# Generate 5 invoices
for i in range(5):
    customer = customers[i]
    invoice_number = f"INV-20{i+1}"
    invoice_date = date.today() - timedelta(days=i)
    due_date = invoice_date + timedelta(days=10)
    total_amount = f"Rs. {8000 + i * 250:.2f}"

    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)

    # Add invoice content
    pdf.cell(200, 10, f"Invoice Number: {invoice_number}", ln=True)
    pdf.cell(200, 10, f"Invoice Date: {invoice_date}", ln=True)
    pdf.cell(200, 10, f"Due Date: {due_date}", ln=True)
    pdf.cell(200, 10, f"Billed To: {customer[0]}", ln=True)
    pdf.cell(200, 10, f"Email: {customer[1]}", ln=True)
    pdf.cell(200, 10, f"Phone: {customer[2]}", ln=True)
    pdf.cell(200, 10, f"{customer[3]}", ln=True)
    pdf.cell(200, 10, f"Address: {customer[4]}", ln=True)
    pdf.cell(200, 10, f"Total Amount: {total_amount}", ln=True)

    # Save file
    filename = f"invoice_sample_{i+1}.pdf"
    pdf.output(os.path.join(output_dir, filename))

print("✅ 5 invoice PDFs generated in the 'sample_invoices' folder.")
