"""Genera las páginas de departamento de enkmina2shop.es a partir de index.html y js/products.js.

Uso (desde la raíz del repo):  python -P _tools/generar_paginas.py
Necesita node para leer js/products.js. Vuelve a ejecutarlo cada vez que cambien
los productos o las secciones de la portada (Navidad -> Reyes, catálogo de enero...).
"""
import html, json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://enkmina2shop.es"
TAG = "enkmina2shop-21"
LINK_ATTRS = 'target="_blank" rel="nofollow sponsored noopener"'
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")

# ---------- datos de productos (js/products.js) ----------
js = r"""
const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');
const d=new Function(src+'; return {PRODUCTS_DATA, LISTAS_FECHA, BRAND_COLORS};')();
process.stdout.write(JSON.stringify(d));
"""
data = json.loads(subprocess.run(["node", "-e", js, str(ROOT / "js/products.js")],
                                 capture_output=True, text=True, encoding="utf-8", check=True).stdout)
PRODUCTS, FECHA, COLORS = data["PRODUCTS_DATA"], data["LISTAS_FECHA"], data["BRAND_COLORS"]

# ---------- trozos que se copian de la portada ----------
def between(start, end, text=INDEX):
    i = text.index(start)
    j = text.index(end, i)
    return text[i:j + len(end)]

CSP = re.search(r'  <meta http-equiv="Content-Security-Policy"[^>]*>', INDEX).group(0)
COOKIES = between("  <!-- Cookie Compliance", '<script src="./js/banner-es.js" defer></script>')
GA = between("  <!-- Google tag (gtag.js)", "  </script>")
DISCLAIMER = between('      <div class="affiliate-disclaimer-card">', "      </div>")
CSS_VER = re.search(r'tema-calido\.css\?v=(\w+)', INDEX).group(1)


def section_body(sec_id):
    """Rejilla de una sección de la portada (sin su título ni su intro)."""
    sec = between(f'<section id="{sec_id}"', "</section>")
    m = re.search(r'<(div class="(?:dept-grid|book-row)[^"]*")', sec)
    body = sec[m.start():sec.rindex("</div>\n    </section>")]
    return rootify(body)


def rootify(s):
    s = s.replace("url(img/", "url(/img/").replace('src="img/', 'src="/img/').replace('src="./img/', 'src="/img/')
    return s


def amazon(asin):
    return f"https://www.amazon.es/dp/{asin}?tag={TAG}"


ICON = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" '
        'stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>'
        '<polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>')
VERSION = {"hombre": "Modelo de hombre", "mujer": "Modelo de mujer", "unisex": "Unisex"}


def card(p, only=None):
    """Tarjeta de zapatilla igual que la de la portada (estática, sin JavaScript)."""
    c1, c2 = COLORS.get(p["brand"], ["#1f2937", "#4b5563"])
    asins = p["asins"]
    if only and only in asins:
        asins = {only: asins[only]}
    if "hombre" in asins and "mujer" in asins:
        btns = (f'<div class="amazon-btn-pair"><a class="amb-btn" href="{amazon(asins["hombre"])}" {LINK_ATTRS}>Hombre {ICON}</a>'
                f'<a class="amb-btn" href="{amazon(asins["mujer"])}" {LINK_ATTRS}>Mujer {ICON}</a></div>')
    else:
        ver, asin = next(iter(asins.items()))
        btns = (f'<a class="amb-btn" href="{amazon(asin)}" {LINK_ATTRS}>Ver en Amazon {ICON}</a>'
                f'<div class="version-note">{VERSION[ver]}</div>')
    badge = p.get("badge", "").replace("${LISTAS_FECHA}", FECHA)
    alt = html.escape(p.get("ambientAlt") or f'{p["brand"]} {p["name"]}')
    img = f'<img src="/{p["ambientImage"]}" alt="{alt}" loading="lazy" width="704" height="1408">' if p.get("ambientImage") else ""
    return f'''
          <article class="product-card amb-card">
            <div class="amb-media"><div class="brand-visual" style="background: linear-gradient(135deg, {c1}, {c2});"><span class="brand-visual-brand">{p["brand"]}</span><span class="brand-visual-model">{p["name"]}</span>{img}</div></div>
            <span class="amb-note">Imagen de ambiente</span>
            <div class="amb-overlay">
              {f'<span class="amb-badge">{badge}</span>' if badge else ''}
              <div class="amb-brand">{p["brand"]}</div>
              <h3 class="amb-model">{p["name"]}</h3>
              <div class="amb-actions">{btns}</div>
            </div>
          </article>'''


def grid(products, only=None):
    return '<div class="products-grid">' + "".join(card(p, only) for p in products) + "\n        </div>"


def by_cat(cat):
    return [p for p in PRODUCTS if cat in p["categories"]]


NOTE = '\n      <p class="dept-note">Cada botón abre Amazon.es. Precio, tallas y disponibilidad, siempre en Amazon.</p>'

# ---------- páginas ----------
NAV = [("zapatillas", "Zapatillas"), ("sudaderas", "Sudaderas"), ("accesorios", "Accesorios"),
       ("nieve-snowboard", "Nieve"), ("libros-cristianos", "Libros y Biblias"), ("regalos", "Regalos")]

PAGES = {}

PAGES["zapatillas"] = dict(
    title="Zapatillas más vendidas en Amazon.es: running, baloncesto y urbanas | ENKMINA2 SHOP",
    h1="Zapatillas de marca más vendidas",
    desc=("Las zapatillas más vendidas de Amazon.es en running, baloncesto y estilo urbano: adidas, Nike, "
          "Asics, Skechers, New Balance, Puma y más, para hombre y mujer."),
    intro=[f"Hemos elegido estas zapatillas de las listas de <strong>más vendidos de Amazon.es</strong> ({FECHA}). "
           "Cada modelo tiene su versión de hombre y de mujer cuando existe, y el botón te lleva directamente a su ficha en Amazon, "
           "donde ves el precio, las tallas y las opiniones de otros compradores.",
           "Si buscas unas zapatillas para empezar a correr, mira la sección de running. Para el día a día, las urbanas "
           "y casual combinan con vaqueros y sudadera. Y si juegas en pista, tienes las de baloncesto y court."],
    body=lambda: "".join(
        f'\n      <h2 class="page-sub">{t}</h2>\n      <p class="page-text">{d}</p>\n        {grid(by_cat(c))}'
        for c, t, d in [
            ("running", "Zapatillas de running", "Amortiguación y ligereza para correr por asfalto, parque o cinta: las favoritas de quienes empiezan y de quienes ya hacen kilómetros."),
            ("urbano", "Zapatillas urbanas y casual", "Clásicas de calle y modelos cómodos para caminar todo el día, en blanco, negro y colores de temporada."),
            ("baloncesto", "Zapatillas de baloncesto y court", "Agarre y sujeción para la pista, y modelos court que también se llevan fuera de ella."),
        ]),
)

PAGES["sudaderas"] = dict(
    title="Sudaderas de marca para hombre y mujer: adidas, Nike, Puma | ENKMINA2 SHOP",
    h1="Sudaderas de marca para hombre y mujer",
    desc="Sudaderas con y sin capucha de adidas, Nike, Puma, Under Armour y Champion para hombre y mujer, con enlace directo a Amazon.es.",
    intro=["Las sudaderas de las mismas marcas que las zapatillas: con capucha, sin capucha, de felpa o técnicas para entrenar con frío. "
           "Cada botón abre Amazon.es con la búsqueda de esa marca para hombre o para mujer, para que elijas talla y color.",
           "Una sudadera gris o verde oliva con zapatillas blancas es la combinación de esta temporada en París, Milán y Nueva York, "
           "y queda igual de bien debajo de un abrigo de lana."],
    body=lambda: section_body("sudaderas"),
)

PAGES["accesorios"] = dict(
    title="Accesorios deportivos: mochilas, gorras, relojes y cuidado de zapatillas | ENKMINA2 SHOP",
    h1="Accesorios deportivos y para tus zapatillas",
    desc="Mochilas, gorras, gorros, calcetines, relojes deportivos y productos para cuidar tus zapatillas, elegidos entre lo más vendido de Amazon.es.",
    intro=["Todo lo que acompaña a unas buenas zapatillas: mochilas y bolsas de deporte, gorras y gorros, calcetines técnicos, "
           "relojes deportivos y productos para limpiar e impermeabilizar el calzado.",
           "Los marcados como <strong>Top en Moda</strong> están entre los más vendidos de toda la sección de moda de Amazon.es."],
    body=lambda: section_body("accesorios"),
)

PAGES["nieve-snowboard"] = dict(
    title="Esquí y snowboard: bragas de cuello, gafas, guantes y cascos | ENKMINA2 SHOP",
    h1="Nieve y snowboard",
    desc="Bragas de cuello, pasamontañas, gafas de snowboard, guantes, cascos, chaquetas y ropa térmica para esquí y snowboard, de lo más vendido en Amazon.es.",
    intro=["Equípate para la nieve: <strong>bragas de cuello y pasamontañas</strong> contra el viento, <strong>gafas de snowboard</strong> "
           "con lente antivaho, guantes impermeables, cascos, chaquetas y ropa térmica.",
           "Son también un buen regalo para quien se va a la montaña estas fiestas. Cada botón abre Amazon.es con los modelos más vendidos."],
    body=lambda: section_body("nieve"),
)

PAGES["libros-cristianos"] = dict(
    title="Libros cristianos y Biblias: Reina Valera 1960, devocionales y novelas | ENKMINA2 SHOP",
    h1="Libros cristianos y Biblias",
    desc="Biblias Reina Valera 1960, Biblias de estudio, devocionales, diarios de oración y novelas cristianas de Encaminados por Jesús, en Amazon.es.",
    intro=["Nuestras novelas cristianas, <strong>«La Profecía»</strong> y <strong>«Todo lo que podía salir mal»</strong>, junto a una "
           "selección para leer la Palabra y orar cada día: Biblias Reina Valera 1960, Biblias de estudio, devocionales y diarios de oración.",
           "Un libro que habla de Cristo es uno de los mejores regalos que se pueden hacer. Todos los enlaces llevan a Amazon.es."],
    body=lambda: section_body("libros"),
)


def regalos_body():
    top = [p for p in PRODUCTS if "badge" in p and re.search(r"Nº|Top", p.get("badge", ""))]
    him = [p for p in top if "hombre" in p["asins"]][:6]
    her = [p for p in top if "mujer" in p["asins"]][:6]
    nieve = section_body("nieve")
    libros = section_body("libros")
    return f'''
      <h2 class="page-sub">Regalos para él</h2>
      <p class="page-text">Zapatillas que están entre las más vendidas de Amazon.es, en su versión de hombre.</p>
        {grid(him, "hombre")}
      <h2 class="page-sub">Regalos para ella</h2>
      <p class="page-text">Las mismas zapatillas favoritas, en su versión de mujer.</p>
        {grid(her, "mujer")}
      <h2 class="page-sub">Para quien se va a la nieve</h2>
      <p class="page-text">Bragas de cuello, gafas, guantes y todo para el esquí y el snowboard.</p>
        {nieve}
      <h2 class="page-sub">Regalos con fe</h2>
      <p class="page-text">Biblias, devocionales y novelas cristianas para regalar esperanza.</p>
        {libros}
      <p class="page-text">¿Buscas más? Mira las <a href="/sudaderas/">sudaderas de marca</a> y los <a href="/accesorios/">accesorios</a>.</p>'''


PAGES["regalos"] = dict(
    title="Ideas para regalar en Navidad y Reyes 2026: deporte, moda y libros | ENKMINA2 SHOP",
    h1="Ideas para regalar en Navidad y Reyes",
    desc="Ideas de regalo para Navidad y Reyes: zapatillas más vendidas para él y para ella, ropa de nieve, sudaderas, accesorios y libros cristianos, en Amazon.es.",
    intro=["¿No sabes qué regalar? Aquí tienes regalos que aciertan: zapatillas que están entre las más vendidas de Amazon.es, "
           "todo para la nieve y libros con un mensaje que perdura.",
           "Consejo: en Amazon.es muchos productos llegan en uno o dos días, y la mayoría admiten devolución si la talla no es la buena. "
           "Revisa las fechas de entrega en cada ficha antes de Nochebuena y de Reyes."],
    body=regalos_body,
)


def page(slug, p):
    url = f"{SITE}/{slug}/"
    nav = "".join(f'<li><a href="/{s}/"{" aria-current=\"page\"" if s == slug else ""}>{n}</a></li>' for s, n in NAV)
    others = "".join(f'<a class="page-chip" href="/{s}/">{n}</a>' for s, n in NAV if s != slug)
    intro = "".join(f'\n      <p class="page-text">{t}</p>' for t in p["intro"])
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "CollectionPage", "@id": url, "url": url, "name": p["h1"], "description": p["desc"],
         "inLanguage": "es-ES", "isPartOf": {"@id": f"{SITE}/#web"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": f"{SITE}/"},
            {"@type": "ListItem", "position": 2, "name": p["h1"], "item": url}]}]}
    body = p["body"]()
    head_cookies = COOKIES.replace('src="./js/', 'src="/js/')
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
{CSP}
{head_cookies}
  <meta name="description" content="{p["desc"]}">
  <meta name="theme-color" content="#0B1F4D">
  <title>{p["title"]}</title>
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ENKMINA2 SHOP">
  <meta property="og:title" content="{p["title"]}">
  <meta property="og:description" content="{p["desc"]}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}/compartir.jpg">
  <meta property="og:locale" content="es_ES">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="{url}">
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap">
  <link rel="stylesheet" href="/css/style.css?v=2">
  <link rel="stylesheet" href="/css/tema-calido.css?v={CSS_VER}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="/img/logo/favicon-32.png">
  <link rel="apple-touch-icon" href="/img/logo/apple-touch-icon.png">
{GA}
</head>
<body class="subpage">
  <header class="site-header">
    <div class="container">
      <div class="header-inner">
        <a href="/" class="logo" aria-label="ENKMINA2 SHOP - Camina con propósito, ir a la portada">
          <img src="/img/logo/logo-128.webp" srcset="/img/logo/logo-64.webp 64w, /img/logo/logo-128.webp 128w, /img/logo/logo-256.webp 256w" sizes="54px" width="54" height="54" alt="Logo ENKMINA2" class="brand-logo-img">
          <div class="logo-text-group">
            <div class="logo-title-row"><span class="logo-name">ENKMINA2</span><span class="logo-shop">SHOP</span></div>
            <span class="logo-slogan">Camina con propósito</span>
          </div>
        </a>
        <nav class="main-nav" aria-label="Departamentos">
          <ul class="nav-links">{nav}</ul>
        </nav>
      </div>
    </div>
  </header>

  <main class="page-main">
    <div class="container">
      <nav class="breadcrumb" aria-label="Estás en"><a href="/">Inicio</a> › <span>{p["h1"]}</span></nav>
      <h1 class="page-title">{p["h1"]}</h1>{intro}
      {body}{"" if 'class="dept-note"' in body else NOTE}
      <h2 class="page-sub">Otros departamentos</h2>
      <div class="page-chips"><a class="page-chip" href="/">Portada</a>{others}</div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
{DISCLAIMER}
      <div class="footer-bottom">
        <div>&copy; 2026 ENKMINA2 SHOP. «Camina con propósito». Marcas y logotipos pertenecen a sus respectivos propietarios.</div>
        <div class="footer-legal-links"><a href="/">Portada</a><a href="/privacidad.html">Privacidad y cookies</a></div>
      </div>
    </div>
  </footer>
</body>
</html>
'''


if __name__ == "__main__":
    for slug, p in PAGES.items():
        out = ROOT / slug / "index.html"
        out.parent.mkdir(exist_ok=True)
        out.write_text(page(slug, p), encoding="utf-8", newline="\n")
        print("ok", slug, len(out.read_text(encoding="utf-8")))
    sys.exit(0)
