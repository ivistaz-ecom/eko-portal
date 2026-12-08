"""
Builds the brand files that the Toolkit and Brand Assets buttons download.

    python3 design/build_downloads.py

Writes into design/content/downloads/ (copied to public/eko/content/downloads by the importer):
  virtual backgrounds (1920 x 1080 JPG), LinkedIn banners (1584 x 396 JPG),
  a 16:9 PowerPoint template, a Word document header, a letterhead and an email
  signature template (DOCX).

Documents HR owns (handbook, policies, checklist, induction deck) and the TCCC Unity
font files are NOT generated: drop the real files into design/content/downloads/ with
the names listed in DOWNLOAD_FILES (design/overrides.py) and the buttons pick them up.
"""
from __future__ import annotations

import io
import zipfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).resolve().parent
OUT = HERE / "content" / "downloads"
BRAND = HERE / "content" / "brand"
PHOTOS = HERE / "content" / "values"

GRAD = [(0.0106, "#F50002"), (0.3364, "#FD6310"), (0.5591, "#FFB655"), (0.8377, "#6BCE7F"), (1.0, "#6AC6CD")]
FONT_B = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
FONT_M = "/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf"
CO = "Hindustan Coca-Cola Beverages Pvt Ltd"


def rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def lerp(stops, t):
    t = max(0.0, min(1.0, t))
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        if t <= p1:
            k = 0 if p1 == p0 else (t - p0) / (p1 - p0)
            a, b = rgb(c0), rgb(c1)
            return tuple(round(a[i] + (b[i] - a[i]) * k) for i in range(3))
    return rgb(stops[-1][1])


def gradient(w, h, stops, angle="h"):
    im = Image.new("RGB", (w, h))
    px = im.load()
    for x in range(w):
        for y in range(h) if angle == "d" else [0]:
            t = x / (w - 1) if angle == "h" else (x / w * 0.6 + y / h * 0.4)
            c = lerp(stops, max(0.0, min(1.0, t)))
            if angle == "d":
                px[x, y] = c
            else:
                for yy in range(h):
                    px[x, yy] = c
    return im


def logo(colour: str) -> Image.Image:
    """colour: 'black' or 'white' (cropped to the artwork)."""
    with zipfile.ZipFile(BRAND / "HCC-Logo-Transparent.zip") as z:
        im = Image.open(io.BytesIO(z.read("1.png" if colour == "black" else "2.png"))).convert("RGBA")
    return im.crop(im.split()[3].getbbox())


def paste_logo(canvas: Image.Image, colour: str, width: int, xy: tuple[int, int]):
    lg = logo(colour)
    lg = lg.resize((width, round(lg.height * width / lg.width)), Image.LANCZOS)
    canvas.paste(lg, xy, lg)
    return lg.size


def colour_bar(w, h):
    return gradient(w, h, GRAD)


def cover(img: Image.Image, w: int, h: int, focus=(0.5, 0.35)) -> Image.Image:
    s = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x = round((img.width - w) * focus[0])
    y = round((img.height - h) * focus[1])
    return img.crop((x, y, x + w, y + h))


def save_jpg(im: Image.Image, name: str):
    im.convert("RGB").save(OUT / name, "JPEG", quality=90, optimize=True, progressive=True)


# ------------------------------------------------------------------ images
def virtual_backgrounds():
    W, H = 1920, 1080
    # Colour bar
    im = gradient(W, H, [(0, "#F50002"), (0.2, "#FD6310"), (0.4, "#F49900"), (0.6, "#D7B959"), (0.8, "#6BCE7F"), (1, "#6AC6CD")])
    paste_logo(im, "white", 300, (W - 360, 56))
    save_jpg(im, "HCC-Virtual-Background-Colour-Bar.jpg")
    # Charcoal
    im = Image.new("RGB", (W, H), rgb("#343434"))
    im.paste(colour_bar(W, 14), (0, H - 14))
    paste_logo(im, "white", 300, (W - 360, 56))
    save_jpg(im, "HCC-Virtual-Background-Charcoal.jpg")
    # Sunrise
    im = gradient(W, H, [(0, "#F50002"), (0.55, "#FD6310"), (1, "#F49900")], angle="d")
    paste_logo(im, "white", 300, (W - 360, 56))
    save_jpg(im, "HCC-Virtual-Background-Sunrise.jpg")
    # Clean white
    im = Image.new("RGB", (W, H), rgb("#FEF4E3"))
    im.paste(colour_bar(W, 14), (0, H - 14))
    paste_logo(im, "black", 300, (W - 360, 56))
    save_jpg(im, "HCC-Virtual-Background-Clean-White.jpg")


def linkedin_banners():
    W, H = 1584, 396
    big = ImageFont.truetype(FONT_B, 64)
    # Colour bar
    im = colour_bar(W, H)
    paste_logo(im, "white", 260, (W - 320, H // 2 - 70))
    save_jpg(im, "HCC-LinkedIn-Banner-Colour-Bar.jpg")
    # Refresh the nation
    im = Image.new("RGB", (W, H), rgb("#F50002"))
    d = ImageDraw.Draw(im)
    d.text((W - 80, H // 2 + 6), "Refresh the nation.", font=big, fill="white", anchor="rm")
    paste_logo(im, "white", 200, (W - 280, 44))
    im.paste(colour_bar(W, 10), (0, H - 10))
    save_jpg(im, "HCC-LinkedIn-Banner-Refresh-the-Nation.jpg")
    # Our people: photo strip on the right, dark panel on the left
    im = Image.new("RGB", (W, H), rgb("#16120F"))
    shots = [PHOTOS / n for n in ("why.webp", "own.webp", "grow.webp", "win.webp")]
    tile_w = 230
    x = W - tile_w * len(shots)
    for p in shots:
        if p.exists():
            im.paste(cover(Image.open(p).convert("RGB"), tile_w - 6, H - 40, (0.5, 0.25)), (x, 20))
        x += tile_w
    shade = Image.new("L", (W, H), 0)
    sd = ImageDraw.Draw(shade)
    for i in range(420):
        sd.line([(W - tile_w * 4 - 60 + i, 0), (W - tile_w * 4 - 60 + i, H)], fill=max(0, 255 - i * 255 // 420))
    im.paste(Image.new("RGB", (W, H), rgb("#16120F")), (0, 0), shade)
    d = ImageDraw.Draw(im)
    d.text((W - tile_w * 4 - 40, H // 2), "Our people.", font=big, fill="white", anchor="rm")
    im.paste(colour_bar(W, 10), (0, H - 10))
    save_jpg(im, "HCC-LinkedIn-Banner-Our-People.jpg")


# ------------------------------------------------------------------ documents
def _png(im: Image.Image) -> io.BytesIO:
    b = io.BytesIO()
    im.save(b, "PNG")
    b.seek(0)
    return b


def pptx_template():
    from pptx import Presentation
    from pptx.dml.color import RGBColor
    from pptx.util import Emu, Pt

    prs = Presentation()
    prs.slide_width, prs.slide_height = Emu(12192000), Emu(6858000)  # 16:9
    W, H = prs.slide_width, prs.slide_height
    blank = prs.slide_layouts[6]
    bar = _png(colour_bar(1600, 12))
    lw, lb = _png(logo("white")), _png(logo("black"))

    def bg(slide, hexc):
        f = slide.background.fill
        f.solid()
        f.fore_color.rgb = RGBColor.from_string(hexc.lstrip("#"))

    def text(slide, x, y, w, h, s, size, bold=False, colour="16120F"):
        tb = slide.shapes.add_textbox(x, y, w, h)
        tf = tb.text_frame
        tf.word_wrap = True
        lines = s if isinstance(s, list) else [s]
        for i, line in enumerate(lines):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.text = line
            p.font.size, p.font.bold, p.font.name = Pt(size), bold, "Arial"
            p.font.color.rgb = RGBColor.from_string(colour)
            p.space_after = Pt(10)
        return tb

    def chrome(slide, dark=False):
        bar.seek(0)
        slide.shapes.add_picture(bar, 0, H - Emu(90000), W, Emu(90000))
        src = lw if dark else lb
        src.seek(0)
        slide.shapes.add_picture(src, W - Emu(1900000), Emu(330000), width=Emu(1500000))

    s = prs.slides.add_slide(blank)
    bg(s, "#F50002")
    chrome(s, dark=True)
    text(s, Emu(700000), Emu(2300000), Emu(9000000), Emu(1400000), "Presentation title", 48, True, "FFFFFF")
    text(s, Emu(700000), Emu(3600000), Emu(9000000), Emu(800000), "Subtitle, presenter name and date", 20, False, "FFFFFF")

    s = prs.slides.add_slide(blank)
    bg(s, "#343434")
    chrome(s, dark=True)
    text(s, Emu(700000), Emu(2700000), Emu(9000000), Emu(1200000), "Section title", 40, True, "FFFFFF")

    s = prs.slides.add_slide(blank)
    bg(s, "#FFFFFF")
    chrome(s)
    text(s, Emu(700000), Emu(500000), Emu(8500000), Emu(900000), "Slide title", 32, True)
    text(s, Emu(700000), Emu(1600000), Emu(10500000), Emu(4200000),
         ["First key point", "Second key point", "Third key point"], 20, False, "343434")

    s = prs.slides.add_slide(blank)
    bg(s, "#FFFFFF")
    chrome(s)
    text(s, Emu(700000), Emu(500000), Emu(8500000), Emu(900000), "Two-column slide", 32, True)
    text(s, Emu(700000), Emu(1600000), Emu(5100000), Emu(4200000), ["Left column heading", "Supporting text"], 20, False, "343434")
    text(s, Emu(6300000), Emu(1600000), Emu(5100000), Emu(4200000), ["Right column heading", "Supporting text"], 20, False, "343434")

    s = prs.slides.add_slide(blank)
    bg(s, "#F50002")
    chrome(s, dark=True)
    text(s, Emu(700000), Emu(2700000), Emu(9000000), Emu(1200000), "Thank you", 48, True, "FFFFFF")
    prs.save(OUT / "HCC-PowerPoint-Template.pptx")


def _doc_base(title_line: str | None):
    from docx import Document
    from docx.shared import Cm, Pt, RGBColor

    doc = Document()
    sec = doc.sections[0]
    sec.page_height, sec.page_width = Cm(29.7), Cm(21.0)
    sec.left_margin = sec.right_margin = Cm(2.2)
    sec.top_margin, sec.header_distance = Cm(3.2), Cm(1.0)
    st = doc.styles["Normal"]
    st.font.name, st.font.size = "Arial", Pt(11)
    hdr = sec.header.paragraphs[0]
    hdr.add_run().add_picture(_png(logo("black")), width=Cm(3.6))
    if title_line:
        r = hdr.add_run("\t\t" + title_line)
        r.font.size, r.font.bold = Pt(10), True
        r.font.color.rgb = RGBColor(0x34, 0x34, 0x34)
    bar_p = sec.header.add_paragraph()
    bar_p.paragraph_format.space_before = Pt(6)
    bar_p.add_run().add_picture(_png(colour_bar(1600, 10)), width=Cm(16.6))
    f = sec.footer.paragraphs[0]
    f.add_run().add_picture(_png(colour_bar(1600, 10)), width=Cm(16.6))
    fr = sec.footer.add_paragraph().add_run(CO)
    fr.font.size = Pt(8)
    fr.font.color.rgb = RGBColor(0x6B, 0x65, 0x62)
    return doc


def docx_files():
    from docx.shared import Pt

    doc = _doc_base(None)
    for line in ("[Date]", "", "[Recipient name]", "[Address line 1]", "[Address line 2]", "", "Dear [Name],", "",
                 "[Letter text]", "", "Yours sincerely,", "", "", "[Name]", "[Designation]"):
        doc.add_paragraph(line)
    doc.save(OUT / "HCC-Letterhead.docx")

    doc = _doc_base("[Document title]")
    h = doc.add_paragraph()
    r = h.add_run("[Document title]")
    r.bold, r.font.size = True, Pt(20)
    doc.add_paragraph("[Start typing your document here.]")
    doc.save(OUT / "HCC-Word-Document-Header.docx")

    from docx import Document
    from docx.shared import Cm, RGBColor
    doc = Document()
    doc.styles["Normal"].font.name = "Arial"
    doc.add_paragraph("Standard email signature. Replace the text in brackets, then copy the block below into your email signature settings.").runs[0].font.size = Pt(9)
    doc.add_paragraph()
    for txt, size, bold, col in (("[Your name]", 12, True, "16120F"), ("[Designation, function]", 10, False, "343434"),
                                 (CO, 10, True, "F50002"), ("[Phone] | [Email]", 10, False, "343434")):
        r = doc.add_paragraph().add_run(txt)
        r.font.size, r.bold = Pt(size), bold
        r.font.color.rgb = RGBColor.from_string(col)
    doc.add_paragraph().add_run().add_picture(_png(logo("black")), width=Cm(3.2))
    doc.add_paragraph().add_run().add_picture(_png(colour_bar(1200, 8)), width=Cm(8))
    doc.save(OUT / "HCC-Email-Signature-Template.docx")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    virtual_backgrounds()
    linkedin_banners()
    pptx_template()
    docx_files()
    for p in sorted(OUT.iterdir()):
        print(f"{p.name:48s} {p.stat().st_size // 1024:6d} KB")
