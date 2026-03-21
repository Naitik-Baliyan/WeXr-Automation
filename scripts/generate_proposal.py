from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
import sys
import json

def generate_wexr_proposal(output_filename, client_data, logo_path):
    width, height = A4
    c = canvas.Canvas(output_filename, pagesize=A4)

    # Professional Watermark Layer
    def draw_watermark(canv):
        canv.saveState()
        canv.setFillAlpha(0.05)
        
        # Medium size (40% of page width)
        logo_size = 100 * mm
        
        # Exact Center Positioning
        x = (width - logo_size) / 2
        y = (height - logo_size) / 2
        
        try:
            canv.drawImage(logo_path, x, y, width=logo_size, height=logo_size, mask='auto', preserveAspectRatio=True)
        except:
            pass
        canv.restoreState()

    # Draw on the background layer
    draw_watermark(c)

    # --- Document Content ---
    # Top-Left Minimalist Logo
    header_logo_size = 30 * mm
    c.drawImage(logo_path, 25 * mm, height - 35 * mm, width=header_logo_size, preserveAspectRatio=True, mask='auto')

    # Title
    c.setFont("Helvetica-Bold", 28)
    c.setFillColor(colors.black)
    c.drawString(25 * mm, height - 60 * mm, "Project Proposal")

    # Header Details (Left-Aligned)
    c.setStrokeColor(colors.lightgrey)
    c.setLineWidth(0.5)
    c.line(25 * mm, height - 70 * mm, 35 * mm, height - 70 * mm)

    c.setFont("Helvetica-Bold", 8)
    c.setFillColor(colors.gray)
    c.drawString(25 * mm, height - 85 * mm, "PREPARED FOR")
    c.setFont("Helvetica-Bold", 14)
    c.setFillColor(colors.black)
    c.drawString(25 * mm, height - 95 * mm, str(client_data.get('clientName', 'N/A')))
    c.setFont("Helvetica", 11)
    c.drawString(25 * mm, height - 102 * mm, str(client_data.get('organization', 'N/A')))

    c.setFont("Helvetica-Bold", 8)
    c.setFillColor(colors.gray)
    c.drawString(25 * mm, height - 115 * mm, "PREPARED BY")
    c.setFont("Helvetica-Bold", 11)
    c.setFillColor(colors.black)
    c.drawString(25 * mm, height - 124 * mm, "WeXR Immersive Technology Pvt. Ltd.")
    c.setFont("Helvetica", 9)
    c.drawString(25 * mm, height - 130 * mm, str(client_data.get('date', '2026-03-21')))

    # Content Flow
    y = height - 160 * mm
    def add_section(title, content, y_pos):
        c.setFont("Helvetica-Bold", 10)
        c.setFillColor(colors.black)
        c.drawString(25 * mm, y_pos, title.upper())
        c.setStrokeColor(colors.whitesmoke)
        c.line(25 * mm, y_pos - 3, width - 25 * mm, y_pos - 3)
        
        c.setFont("Helvetica", 10)
        c.setFillColor(colors.darkslategray)
        # Using more explicit type hinting for the linter
        raw_text: str = str(content) if content else ""
        summary_slice: str = raw_text[0:90]
        c.drawString(25 * mm, y_pos - 15, f"{summary_slice}...") 
        return y_pos - 35

    y = add_section("Executive Summary", client_data.get('summary', ''), y)
    y = add_section("Solution Overview", client_data.get('solution', ''), y)

    # Footer
    c.setFont("Helvetica", 8)
    c.setFillColor(colors.lightgrey)
    c.drawString(25 * mm, 15 * mm, "© 2026 WeXR Immersive Technology Pvt. Ltd.")
    c.drawRightString(width - 25 * mm, 15 * mm, "CONFIDENTIAL DOCUMENT")

    c.showPage()
    c.save()

if __name__ == "__main__":
    import os
    # Internal test or CLI bridge
    sample_data = {
        "clientName": "Executive Client",
        "organization": "Global Enterprise Solutions",
        "summary": "This proposal outlines our immersive technology strategic roadmap.",
        "solution": "A comprehensive VR/AR ecosystem designed for internal efficiency."
    }
    output_dir = "outputs"
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    generate_wexr_proposal(os.path.join(output_dir, "sample_proposal.pdf"), sample_data, "public/logo.jpg")
