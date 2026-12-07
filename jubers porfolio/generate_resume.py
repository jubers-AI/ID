import os

def create_resume_pdf(filename):
    # Pure Python PDF 1.4 Generator matching the user's exact Resume layout
    
    stream_lines = []
    w, h = 595.28, 841.89
    left_m = 42.0
    right_m = 553.0

    def add_line(x1, y1, x2, y2, r=0.0, g=0.0, b=0.0, width=0.6):
        stream_lines.append(f"{r:.3f} {g:.3f} {b:.3f} RG {width} w {x1:.2f} {y1:.2f} m {x2:.2f} {y2:.2f} l S\n")

    def add_text(text, x, y, font="F1", size=10, r=0.0, g=0.0, b=0.0):
        clean_text = text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
        s = f"BT /{font} {size} Tf {r:.3f} {g:.3f} {b:.3f} rg {x:.2f} {y:.2f} Td ({clean_text}) Tj ET\n"
        stream_lines.append(s)

    def draw_section_heading(title, y):
        add_text(title.upper(), left_m, y, font="F2", size=10.5, r=0.0, g=0.0, b=0.0)
        add_line(left_m, y - 3, right_m, y - 3, r=0.0, g=0.0, b=0.0, width=0.6)
        return y - 13.5

    # =========================================================================
    # HEADER (Name on top, Contact info placed strictly UNDER the name)
    # =========================================================================
    curr_y = h - 45
    
    # 1. Large Bold Name
    add_text("Juber Shaikh", left_m, curr_y, font="F2", size=24, r=0.0, g=0.0, b=0.0)
    
    # 2. Contact details UNDER the name (Row 1)
    curr_y -= 17.5
    add_text("9 0 2 2 5 0 0 5 3 1  |", left_m, curr_y, font="F1", size=9.5, r=0.1, g=0.1, b=0.1)
    add_text("jubers.0531@gmail.com  |", left_m + 325, curr_y, font="F1", size=9.5, r=0.1, g=0.2, b=0.7)
    
    # 3. Contact details UNDER the name (Row 2)
    curr_y -= 12.5
    add_text("github.com/jubers-AI  |", left_m, curr_y, font="F1", size=9.5, r=0.1, g=0.2, b=0.7)
    add_text("linkedin.com/in/jubers  |", left_m + 325, curr_y, font="F1", size=9.5, r=0.1, g=0.2, b=0.7)

    curr_y -= 18.0

    # =========================================================================
    # 1. TECHNICAL SKILLS
    # =========================================================================
    curr_y = draw_section_heading("TECHNICAL SKILLS", curr_y)
    
    add_text("Languages:", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("Java, Python, C/C++, SQL (Postgres), Flutter, HTML/CSS, R", left_m + 72, curr_y, font="F1", size=9.5)
    curr_y -= 12

    add_text("Frameworks:", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("React, Node.js, Flask, JUnit, WordPress, Material-UI, FastAPI", left_m + 77, curr_y, font="F1", size=9.5)
    curr_y -= 12

    add_text("Developer Tools:", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("Git, MS Office (Word, PowerPoint), VS Code, Visual Studio, PyCharm, IntelliJ, Eclipse", left_m + 92, curr_y, font="F1", size=9.5)
    curr_y -= 12

    add_text("Libraries:", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("pandas, NumPy, Matplotlib", left_m + 56, curr_y, font="F1", size=9.5)
    curr_y -= 17

    # =========================================================================
    # 2. EXPERIENCE
    # =========================================================================
    curr_y = draw_section_heading("EXPERIENCE", curr_y)
    
    add_text("Internship", left_m + 8, curr_y, font="F2", size=10)
    add_text("May 2025 - Aug. 2025", right_m - 105, curr_y, font="F3", size=9.5)
    curr_y -= 11
    
    add_text("Domain Computer", left_m + 8, curr_y, font="F3", size=9.5)
    add_text("Kolhapur,", right_m - 55, curr_y, font="F3", size=9.5)
    curr_y -= 11.5

    # Bullet 1
    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Developed a Number Plate Detection System using Python and OpenCV to accurately extract vehicle data from", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 10.5
    add_text("images.", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 11

    # Bullet 2
    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Built data analytics pipelines using Pandas and NumPy to clean, process, and structure raw vehicle records.", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 11

    # Bullet 3
    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Utilized Seaborn and Scikit-learn to perform exploratory data analysis (EDA) and visualize key vehicle traffic trends", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 17

    # =========================================================================
    # 3. PROJECTS
    # =========================================================================
    curr_y = draw_section_heading("PROJECTS", curr_y)

    # Project 1: AI assistant
    add_text("AI assistant", left_m + 8, curr_y, font="F2", size=10)
    add_text("|  Python, Flask, Flutter, Firebase", left_m + 68, curr_y, font="F3", size=9.5)
    add_text("June 2025 - Present", right_m - 98, curr_y, font="F3", size=9.5)
    curr_y -= 11

    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Developed a supportive personal assistant using with Python serving a REST API with Flutter as the frontend", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 11

    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Implemented GitHub OAuth to get data from user's repositories", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 11

    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Visualized GitHub data to show collaboration", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 11

    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Use LLMs, NLP to train AI model", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 14.5

    # Project 2: USCA
    add_text("USCA", left_m + 8, curr_y, font="F2", size=10)
    add_text("|  Firebase API, Python, Flutter, Git", left_m + 42, curr_y, font="F3", size=9.5)
    add_text("May 2025 - March 2026", right_m - 110, curr_y, font="F3", size=9.5)
    curr_y -= 11

    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Developed Safe Seva, an AI-powered mobile cybersecurity assistant built with Flutter and FastAPI, integrating", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 10.5
    add_text("XGBoost and TensorFlow models for real-time threat detection with explainability via SHAP and LIME.", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 11

    add_text("*", left_m + 16, curr_y, font="F1", size=8)
    add_text("Implemented a privacy suite featuring AES-256 encrypted password manager, VPN integration, and tracker", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 10.5
    add_text("blocker to ensure end-to-end user data protection on mobile devices.", left_m + 26, curr_y, font="F1", size=9.2)
    curr_y -= 17

    # =========================================================================
    # 4. EDUCATION
    # =========================================================================
    curr_y = draw_section_heading("EDUCATION", curr_y)

    add_text("Rajarshi Chhatrapati Shahu Public School", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("Bhogawati,", right_m - 62, curr_y, font="F3", size=9.5)
    curr_y -= 11
    add_text("Secondary School Certificate (SSC)", left_m + 8, curr_y, font="F3", size=9)
    add_text("Aug. 2013 - March 2023", right_m - 105, curr_y, font="F3", size=9)
    curr_y -= 12.5

    add_text("Ashokrao Mane Polytechnic", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("Vathar,", right_m - 44, curr_y, font="F3", size=9.5)
    curr_y -= 11
    add_text("Diploma in Computer Engineering", left_m + 8, curr_y, font="F3", size=9)
    add_text("Aug. 2023 - May 2026", right_m - 100, curr_y, font="F3", size=9)
    curr_y -= 12.5

    add_text("Lovely Professional University", left_m + 8, curr_y, font="F2", size=9.5)
    add_text("Punjab,", right_m - 46, curr_y, font="F3", size=9.5)
    curr_y -= 11
    add_text("B.Tech", left_m + 8, curr_y, font="F3", size=9)
    add_text("Aug. 2026 - May 2029", right_m - 100, curr_y, font="F3", size=9)
    curr_y -= 17

    # =========================================================================
    # 5. SOFT SKILLS
    # =========================================================================
    curr_y = draw_section_heading("SOFT SKILLS", curr_y)

    add_text("Interpersonal:", left_m + 8, curr_y, font="F2", size=9.2)
    add_text("Presentation, Communication, Teamwork & Collaboration", left_m + 82, curr_y, font="F1", size=9.2)
    curr_y -= 11
    add_text("Execution:", left_m + 8, curr_y, font="F2", size=9.2)
    add_text("Problem Solving, Technical Documentation, Time Management", left_m + 65, curr_y, font="F1", size=9.2)
    curr_y -= 17

    # =========================================================================
    # 6. ACHIEVEMENTS & CERTIFICATIONS
    # =========================================================================
    curr_y = draw_section_heading("ACHIEVEMENTS & CERTIFICATIONS", curr_y)

    add_text("Campus Placement:", left_m + 8, curr_y, font="F2", size=9.2)
    add_text("Secured a 7 LPA job offer during on-campus placement, clearing rigorous technical", left_m + 110, curr_y, font="F1", size=9.2)
    curr_y -= 10.5
    add_text("and behavioral rounds", left_m + 8, curr_y, font="F1", size=9.2)
    curr_y -= 11

    add_text("Project Leadership:", left_m + 8, curr_y, font="F2", size=9.2)
    add_text("Served as Team Leader for college projects, managing task delegation and delivering all", left_m + 104, curr_y, font="F1", size=9.2)
    curr_y -= 10.5
    add_text("milestones on schedule.", left_m + 8, curr_y, font="F1", size=9.2)
    curr_y -= 11

    add_text("Technical Certification:", left_m + 8, curr_y, font="F2", size=9.2)
    add_text("Earned the AWS Certified Cloud Practitioner credential, validating foundational cloud", left_m + 120, curr_y, font="F1", size=9.2)
    curr_y -= 10.5
    add_text("architecture skills.", left_m + 8, curr_y, font="F1", size=9.2)

    # Build PDF binary structure
    stream_data = "".join(stream_lines).encode("latin1")
    stream_len = len(stream_data)

    objects = []
    objects.append(b"<< /Type /Catalog /Pages 2 0 R >>")
    objects.append(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    objects.append(f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {w:.2f} {h:.2f}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>".encode("latin1"))
    objects.append(f"<< /Length {stream_len} >>\nstream\n".encode("latin1") + stream_data + b"\nendstream")
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>")
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>")
    objects.append(b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>")

    out = [b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"]
    offsets = []
    
    for i, obj in enumerate(objects, start=1):
        pos = sum(len(x) for x in out)
        offsets.append(pos)
        out.append(f"{i} 0 obj\n".encode("latin1") + obj + b"\nendobj\n")
        
    xref_pos = sum(len(x) for x in out)
    out.append(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode("latin1"))
    for pos in offsets:
        out.append(f"{pos:010d} 00000 n \n".encode("latin1"))
    out.append(f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("latin1"))

    with open(filename, "wb") as f:
        f.write(b"".join(out))
    print(f"Generated Resume PDF: {filename} ({os.path.getsize(filename)} bytes)")

if __name__ == "__main__":
    create_resume_pdf("Resume Juber.pdf")
    create_resume_pdf("Resume_Juber_Shaikh.pdf")
