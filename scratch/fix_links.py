import os
import re

root_dir = r"d:\2406107 AZHARI\KKN Tematik 2026_Kelompok 11\Web Desa"
pages_dir = os.path.join(root_dir, "pages")

files_to_process = [os.path.join(root_dir, "index.html")]
if os.path.exists(pages_dir):
    for f in os.listdir(pages_dir):
        if f.endswith(".html"):
            files_to_process.append(os.path.join(pages_dir, f))

fixes = []

def replace_href(match, is_root, filename):
    href = match.group(1)
    
    if href.startswith("http") or href.startswith("mailto:") or href.startswith("tel:") or href.startswith("javascript:"):
        return match.group(0)
        
    if href == "#":
        new_href = "javascript:void(0)"
    else:
        new_href = href
        if is_root:
            if href == "../index.html": new_href = "index.html"
            elif href == "profil.html": new_href = "pages/profil.html"
            elif href == "informasi.html": new_href = "pages/informasi.html"
            elif href == "pengumuman.html": new_href = "pages/pengumuman.html"
            elif href == "agenda.html": new_href = "pages/agenda.html"
            elif href == "umkm.html": new_href = "pages/umkm.html"
            elif href == "galeri.html": new_href = "pages/galeri.html"
            elif href == "kontak.html": new_href = "pages/kontak.html"
            elif href == "detail-berita.html": new_href = "pages/detail-berita.html"
            elif href == "detail-pengumuman.html": new_href = "pages/detail-pengumuman.html"
            elif href == "detail-umkm.html": new_href = "pages/detail-umkm.html"
            elif href == "../assets/css/style.css": new_href = "assets/css/style.css"
            elif href == "../assets/js/main.js": new_href = "assets/js/main.js"
        else:
            if href == "index.html": new_href = "../index.html"
            elif href == "pages/profil.html": new_href = "profil.html"
            elif href == "pages/informasi.html": new_href = "informasi.html"
            elif href == "pages/pengumuman.html": new_href = "pengumuman.html"
            elif href == "pages/agenda.html": new_href = "agenda.html"
            elif href == "pages/umkm.html": new_href = "umkm.html"
            elif href == "pages/galeri.html": new_href = "galeri.html"
            elif href == "pages/kontak.html": new_href = "kontak.html"
            elif href == "pages/detail-berita.html": new_href = "detail-berita.html"
            elif href == "assets/css/style.css": new_href = "../assets/css/style.css"
            
    if new_href != href:
        fixes.append(f"{filename}: {href} -> {new_href}")
        
    return f'href="{new_href}"'

for fpath in files_to_process:
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()
        
    is_root = fpath == os.path.join(root_dir, "index.html")
    filename = os.path.basename(fpath)
    
    new_content = re.sub(r'href="([^"]+)"', lambda m: replace_href(m, is_root, filename), content)
    
    if new_content != content:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(new_content)

print(f"Fixed {len(fixes)} links.")
for fix in fixes:
    print(fix)
