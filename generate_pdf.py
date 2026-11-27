import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748b"))

        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(36, 810, "CampusNotice — Department-Wise Digital Notice Board")
            self.drawRightString(A4[0] - 36, 810, "Project Documentation")
            self.setStrokeColor(colors.HexColor("#e2e8f0"))
            self.setLineWidth(0.5)
            self.line(36, 804, A4[0] - 36, 804)

        # Footer
        self.setStrokeColor(colors.HexColor("#e2e8f0"))
        self.setLineWidth(0.5)
        self.line(36, 36, A4[0] - 36, 36)
        
        self.drawString(36, 24, "Department-Wise Digital Notice Board • College Project Documentation")
        self.drawRightString(A4[0] - 36, 24, f"Page {self._pageNumber} of {page_count}")
        self.restoreState()

def build_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=A4,
        leftMargin=36,
        rightMargin=36,
        topMargin=46,
        bottomMargin=46
    )

    styles = getSampleStyleSheet()

    # Custom styles
    primary_color = colors.HexColor("#0f172a")
    blue_accent = colors.HexColor("#2563eb")

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=primary_color,
        spaceAfter=6
    )

    badge_style = ParagraphStyle(
        'Badge',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=blue_accent,
        spaceAfter=6
    )

    subtitle_style = ParagraphStyle(
        'Subtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#475569"),
        spaceAfter=14
    )

    h1_style = ParagraphStyle(
        'H1',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=16,
        textColor=primary_color,
        spaceBefore=14,
        spaceAfter=8,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'H2',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor("#1e293b"),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor("#334155"),
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#334155"),
        leftIndent=14,
        firstLineIndent=-10,
        spaceAfter=3
    )

    callout_style = ParagraphStyle(
        'Callout',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#1e293b")
    )

    code_style = ParagraphStyle(
        'CodeText',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#f8fafc")
    )

    story = []

    # Title & Badge
    story.append(Paragraph("PROJECT SPECIFICATION &amp; TECHNICAL DOCUMENTATION", badge_style))
    story.append(Paragraph("🎓 CampusNotice &mdash; Digital Notice Board", title_style))
    story.append(Paragraph(
        "A modern, production-grade, frontend-only college portal engineered to digitize college announcements, "
        "examination schedules, event invitations, academic circulars, and campus recruitment drives.",
        subtitle_style
    ))
    story.append(HRFlowable(width="100%", thickness=1.5, color=blue_accent, spaceBefore=0, spaceAfter=12))

    # Section 1: How to Deploy on Render
    story.append(Paragraph("🚀 How to Deploy on Render (Free &amp; 1-Click)", h1_style))
    story.append(Paragraph(
        "This project is pre-configured for instant zero-configuration deployment on <b>Render.com</b> as a <b>Static Site</b>.",
        body_style
    ))

    # Callout Box for SPA routing
    callout_data = [[
        Paragraph(
            "<b>Single-Page Application (SPA) Routing:</b> The project includes <code>public/_redirects</code> and "
            "<code>render.yaml</code>, ensuring page refreshes and direct links like <code>/student/dashboard</code> and "
            "<code>/admin/manage-notices</code> never encounter 404 errors.",
            callout_style
        )
    ]]
    callout_table = Table(callout_data, colWidths=[A4[0] - 72])
    callout_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#f0fdf4")),
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#16a34a")),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('TOPPADDING', (0, 0), (-1, -1), 7),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 7),
    ]))
    story.append(callout_table)
    story.append(Spacer(1, 8))

    story.append(Paragraph("Method 1: Using Render Dashboard (Recommended)", h2_style))
    steps_method1 = [
        "<b>1.</b> Log in to <b>dashboard.render.com</b>.",
        "<b>2.</b> Click <b>'New +'</b> in the top navigation bar and select <b>'Static Site'</b>.",
        "<b>3.</b> Connect GitHub and choose: <code>nitinsharma22112004-alt/-Department-Wise-Digital-Notice-Board</code>.",
        "<b>4.</b> Set settings: <b>Name:</b> <code>campus-digital-notice-board</code> | <b>Branch:</b> <code>main</code> | <b>Build Command:</b> <code>npm install &amp;&amp; npm run build</code> | <b>Publish Directory:</b> <code>dist</code>.",
        "<b>5.</b> Click <b>'Create Static Site'</b>. Render deploys your live site in ~1 minute at a custom <code>.onrender.com</code> URL."
    ]
    for step in steps_method1:
        story.append(Paragraph(step, bullet_style))

    story.append(Spacer(1, 4))
    story.append(Paragraph("Method 2: Using Render Blueprint", h2_style))
    steps_method2 = [
        "<b>1.</b> In Render Dashboard, click <b>'New +'</b> &rarr; <b>'Blueprint'</b>.",
        "<b>2.</b> Select your repository. Render automatically parses the root <code>render.yaml</code> configuration.",
        "<b>3.</b> Click <b>'Apply'</b>."
    ]
    for step in steps_method2:
        story.append(Paragraph(step, bullet_style))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e2e8f0"), spaceBefore=10, spaceAfter=10))

    # Section 2: Simulated Login Credentials Table
    story.append(Paragraph("🔑 Simulated Login Credentials", h1_style))
    story.append(Paragraph(
        "For frontend evaluation, role permissions and session states are simulated using <code>localStorage</code>:",
        body_style
    ))

    table_data = [
        [
            Paragraph("<b>Role</b>", body_style),
            Paragraph("<b>Demo Email</b>", body_style),
            Paragraph("<b>Password</b>", body_style),
            Paragraph("<b>Destination Portal</b>", body_style)
        ],
        [
            Paragraph("<b>Administrator</b>", body_style),
            Paragraph("<code>admin@campusnotice.com</code>", body_style),
            Paragraph("<code>admin123</code>", body_style),
            Paragraph("Admin Console (<code>/admin/dashboard</code>)", body_style)
        ],
        [
            Paragraph("<b>Student</b>", body_style),
            Paragraph("<code>student@campusnotice.com</code>", body_style),
            Paragraph("<code>student123</code>", body_style),
            Paragraph("Student Hub (<code>/student/dashboard</code>)", body_style)
        ]
    ]

    col_widths = [110, 160, 90, 163]
    t = Table(table_data, colWidths=col_widths)
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#f8fafc")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
    ]))
    story.append(t)
    story.append(Spacer(1, 4))
    story.append(Paragraph("<em>*Note: The <code>/login</code> page features 1-click auto-fill pill buttons for effortless testing.</em>", bullet_style))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e2e8f0"), spaceBefore=10, spaceAfter=10))

    # Section 3: Page Routes & Core Features
    story.append(Paragraph("🧭 Application Architecture &amp; Key Modules", h1_style))

    story.append(Paragraph("1. Public Portal (Open Access)", h2_style))
    public_items = [
        "<b>Home Page (<code>/</code>):</b> Hero section, emergency ticker, live statistics counter (5,200+ students, 6 divisions, 1,450+ circulars), core feature cards, latest notices grid, department showcase, and accreditation footer.",
        "<b>Notice Explorer (<code>/notices</code>):</b> Real-time keyword search, multi-tier filtering (Department, Category, Academic Year), sorting (Newest, Priority, Oldest), and load-more pagination.",
        "<b>Notice Details (<code>/notices/:id</code>):</b> Full decree document view, verified issuing authority, target semester, simulated PDF download, print circular, and copy share link.",
        "<b>About &amp; Contact (<code>/about</code>, <code>/contact</code>):</b> College mission, AICTE/NAAC accreditation pillars, campus office hours, and simulated student inquiry submission form.",
        "<b>Login Portal (<code>/login</code>):</b> Student vs. Admin role switcher, password reveal toggle, remember-me checkbox, and route protection."
    ]
    for it in public_items:
        story.append(Paragraph(f"• {it}", bullet_style))

    story.append(Paragraph("2. Student Dashboard (<code>/student/*</code>)", h2_style))
    student_items = [
        "<b>Dashboard Home (<code>/student/dashboard</code>):</b> Personalized welcome banner (Name: <em>Aarav Sharma</em>, Roll No: <em>23CS1084</em>), branch notice filters, and category metrics.",
        "<b>Category Feeds (<code>/student/notices</code>):</b> Stream-filtered circulars by category (Examination, Events, Holidays, Academic, Placement).",
        "<b>Student Profile (<code>/student/profile</code>):</b> View and edit roll number, department, academic year, and contact details with instant local persistence."
    ]
    for it in student_items:
        story.append(Paragraph(f"• {it}", bullet_style))

    story.append(Paragraph("3. Admin Management Console (<code>/admin/*</code>)", h2_style))
    admin_items = [
        "<b>Dashboard (<code>/admin/dashboard</code>):</b> Central overview cards (Total circulars, Published, Drafts, Departments), recent circulars table with status badges, and audit activity timeline.",
        "<b>Manage Notices (<code>/admin/manage-notices</code>):</b> Full management table with inline edit modal and delete confirmation dialogs.",
        "<b>Create Notice (<code>/admin/create-notice</code>):</b> Form with Title, Category, Department, Year, Priority (Normal, High, Urgent), Expiry date, summary, and simulated PDF upload dropzone.",
        "<b>Department Management (<code>/admin/departments</code>):</b> Create, update, and manage faculties (CSE, IT, ECE, MECH, CIVIL, AIML).",
        "<b>Category Management (<code>/admin/categories</code>):</b> Custom color picker, descriptions, and taxonomy management.",
        "<b>Admin Profile (<code>/admin/profile</code>):</b> Administrator staff profile management with instant local persistence."
    ]
    for it in admin_items:
        story.append(Paragraph(f"• {it}", bullet_style))

    story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#e2e8f0"), spaceBefore=10, spaceAfter=10))

    # Section 4: Technical Specs & Local Commands
    story.append(Paragraph("💻 Technical Specifications &amp; Commands", h1_style))
    tech_data = [
        [
            Paragraph("<b>Frontend Framework:</b> React 18, Vite 6, React Router DOM, Lucide Icons", body_style),
            Paragraph("<b>Persistence:</b> React Context + LocalStorage", body_style)
        ],
        [
            Paragraph("<b>Styling:</b> Modern CSS3 variables, deep navy aesthetic, responsive grid", body_style),
            Paragraph("<b>Backend Separation:</b> Decoupled data layer ready for future APIs", body_style)
        ]
    ]
    tech_table = Table(tech_data, colWidths=[261, 262])
    tech_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#f8fafc")),
        ('BOX', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(tech_table)
    story.append(Spacer(1, 8))

    # Code snippet block
    code_content = """# Install project dependencies
npm install

# Start local development server
npm run dev

# Compile production-ready bundle
npm run build"""
    code_para = Paragraph(code_content.replace("\n", "<br/>").replace(" ", "&nbsp;"), code_style)
    code_table = Table([[code_para]], colWidths=[A4[0] - 72])
    code_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#0f172a")),
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#1e293b")),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(code_table)

    # Build document
    doc.build(story, canvasmaker=NumberedCanvas)

if __name__ == "__main__":
    out_dir = r"c:\Users\nitin\OneDrive\Desktop\Digital Notice Board"
    pdf_path = os.path.join(out_dir, "README.pdf")
    build_pdf(pdf_path)
    print(f"Generated PDF successfully at: {pdf_path}")
