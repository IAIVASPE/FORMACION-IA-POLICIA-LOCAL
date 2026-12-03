"""
REVISAR EL CAMPUS antes de publicarlo
=====================================

Comprueba la carpeta docs/ después de editar contenido/curso.js:

  1. Errores típicos al editar curso.js con el Bloc de notas
     (comas olvidadas, llaves o corchetes sin cerrar).
  2. Que existe cada archivo enlazado («archivo: ...»), también los de
     «Test Alumnos» y «Otros datos de interés».
  3. Que el tamaño escrito en «tamano» se parece al real.
  4. Que cada práctica de un módulo existe, y al revés.
  5. Que no aparecen nombres institucionales (IVASPE, Generalitat…).
  6. Que no hay material del profesor (soluciones, exámenes, Kahoot…).
  7. Que la web no carga nada de internet (CDN, fuentes externas).
  8. Avisos: correo de ejemplo, prácticas provisionales, contraseña.

Cómo usarlo (en la carpeta del repositorio):
    py revisar_campus.py          (o: python revisar_campus.py)

Solo lee archivos: no cambia nada. Es una ayuda, no una garantía:
después, abre docs/index.html con doble clic y prueba lo que hayas tocado.
"""
import math
import zipfile
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
DOCS = RAIZ / "docs"
CURSO = DOCS / "contenido" / "curso.js"

# Añade aquí otras palabras que no deban aparecer en la web
PROHIBIDAS = ["ivaspe", "generalitat", "cheste", "seguretat", "agència", "agencia valenciana"]
# Pistas de material del profesor en nombres de archivo
SOSPECHOSOS = ["solucion", "soluciones", "examen", "kahoot", "kaput", "profesor", "ponente", "notas del"]

errores, avisos = [], []


def error(t):
    errores.append(t)


def aviso(t):
    avisos.append(t)


def leer(p):
    return p.read_text(encoding="utf-8-sig", errors="replace")


# ---------------------------------------------------------------- 1. Sintaxis
def quitar_cadenas_y_comentarios(js, conservar_cadenas=False):
    """Cambia el contenido de cadenas y comentarios por espacios (conserva las líneas).
    Con conservar_cadenas=True solo quita los comentarios."""
    out, i, n = [], 0, len(js)
    while i < n:
        c = js[i]
        if js.startswith("//", i):
            j = js.find("\n", i)
            j = n if j == -1 else j
            out.append(" " * (j - i)); i = j
        elif js.startswith("/*", i):
            j = js.find("*/", i + 2)
            j = n if j == -1 else j + 2
            out.append(re.sub(r"[^\n]", " ", js[i:j])); i = j
        elif c in "\"'`":
            j = i + 1
            while j < n and js[j] != c:
                if js[j] == "\\":
                    j += 1
                elif js[j] == "\n" and c != "`":
                    break
                j += 1
            if j >= n or js[j] != c:
                if not conservar_cadenas:
                    linea = js.count("\n", 0, i) + 1
                    error(f"curso.js, línea {linea}: hay unas comillas sin cerrar.")
                j = min(j, n - 1)
            if conservar_cadenas:
                out.append(js[i:j + 1])
            else:
                out.append(c + re.sub(r"[^\n]", " ", js[i + 1:j]) + c)
            i = j + 1
        else:
            out.append(c); i += 1
    return "".join(out)


def revisar_sintaxis(js):
    limpio = quitar_cadenas_y_comentarios(js)
    pila, pares = [], {")": "(", "]": "[", "}": "{"}
    for num, linea in enumerate(limpio.split("\n"), 1):
        for c in linea:
            if c in "([{":
                pila.append((c, num))
            elif c in ")]}":
                if not pila or pila[-1][0] != pares[c]:
                    error(f"curso.js, línea {num}: sobra un «{c}» o falta abrir uno.")
                    return
                pila.pop()
    if pila:
        c, num = pila[-1]
        error(f"curso.js: el «{c}» de la línea {num} no se cierra.")

    # Comas olvidadas: una línea termina un valor y la siguiente empieza otro
    lineas = limpio.split("\n")
    significativas = [(i + 1, l.strip()) for i, l in enumerate(lineas) if l.strip()]
    for (n1, a), (n2, b) in zip(significativas, significativas[1:]):
        termina_valor = re.search(r'(["\'`\]}]|\d|true|false)$', a) and not a.endswith(("{", "[", ","))
        empieza_valor = re.match(r'([A-Za-z_]\w*\s*:|"[^"]*"\s*:|["\'`{\[])', b)
        if termina_valor and empieza_valor:
            error(f"curso.js, línea {n1}: parece que falta una coma al final.")


# ---------------------------------------------------------------- 2-4. Contenido
def tamano_texto(kb):
    return f"{kb / 1024:.1f} MB".replace(".", ",") if kb >= 1024 else f"{max(1, math.ceil(kb))} KB"


def kb_escritos(tam):
    """«850 KB» → 850; «8,1 MB» → 8294. None si no se entiende."""
    m = re.match(r"\s*([\d.,]+)\s*(KB|MB)\s*$", tam, flags=re.I)
    if not m:
        return None
    n = float(m.group(1).replace(".", "").replace(",", ".")) if "," in m.group(1) else float(m.group(1))
    return n * 1024 if m.group(2).upper() == "MB" else n


def revisar_contenido(js):
    # Archivos enlazados (temario, materiales, Test Alumnos, otros apartados) y tamaños.
    # Los ejemplos escritos dentro de comentarios no cuentan.
    js_sin_comentarios = quitar_cadenas_y_comentarios(js, conservar_cadenas=True)
    for m in re.finditer(r'archivo:\s*"([^"]*)"(?:\s*,\s*tamano:\s*"([^"]*)")?', js_sin_comentarios):
        ruta, tam = m.group(1), m.group(2)
        linea = js.count("\n", 0, m.start()) + 1
        if not ruta or ruta.startswith(("http://", "https://")):
            continue
        p = DOCS / ruta
        if not p.is_file():
            error(f"curso.js, línea {linea}: no existe el archivo docs/{ruta}")
            continue
        if tam:
            real_kb = p.stat().st_size / 1024
            escrito = kb_escritos(tam)
            if escrito is None:
                aviso(f"curso.js, línea {linea}: no entiendo el tamaño «{tam}» (usa, por ejemplo, «120 KB» o «8,1 MB»).")
            elif abs(escrito - real_kb) > max(2, real_kb * 0.2):
                aviso(f"curso.js, línea {linea}: {ruta} pone «{tam}», pero ocupa {tamano_texto(real_kb)}.")

    # Prácticas en HTML que se abren desde el campus («abrir»)
    for m in re.finditer(r'abrir:\s*"([^"]*)"', js_sin_comentarios):
        linea = js.count("\n", 0, m.start()) + 1
        if not (DOCS / m.group(1)).is_file():
            error(f"curso.js, línea {linea}: no existe la práctica docs/{m.group(1)}")

    # Prácticas: las de cada módulo existen y todas están en algún módulo
    referidas = []
    for m in re.finditer(r"practicas:\s*\[([^\]]*)\]", js):
        referidas += re.findall(r'"([^"]+)"', m.group(1))
    bloque = js[js.find("practicas: {"):] if "practicas: {" in js else ""
    definidas = re.findall(r'^\s{4}"([^"]+)":\s*\{', bloque, flags=re.M)
    for pid in referidas:
        if pid not in definidas:
            error(f"curso.js: un módulo cita la práctica «{pid}», pero no está definida en «practicas».")
    for pid in definidas:
        if pid not in referidas:
            aviso(f"curso.js: la práctica «{pid}» no aparece en ningún módulo, así que nadie la verá.")
    if len(set(definidas)) != len(definidas):
        error("curso.js: hay dos prácticas con el mismo número.")

    # Ajustes
    h = re.search(r'hashContrasena:\s*"([^"]*)"', js)
    if not h or not re.fullmatch(r"[0-9a-f]{64}", h.group(1)):
        error("curso.js: «hashContrasena» no es un código válido (64 caracteres). Usa herramientas/cambiar-clave.html.")
    c = re.search(r'correoProfesorado:\s*"([^"]*)"', js)
    if not c or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", c.group(1)):
        aviso("curso.js: el correo del profesorado no parece válido.")
    elif re.search(r"@example\.(com|org|net)$", c.group(1)):
        aviso("curso.js: el correo del profesorado es el de ejemplo (sale como contacto en el aviso legal y la privacidad).")
    codigo = quitar_cadenas_y_comentarios(js)  # sin comentarios: no cuenta los ejemplos explicativos
    for m in re.finditer(r"provisional:\s*true", codigo):
        linea = js.count("\n", 0, m.start()) + 1
        aviso(f"curso.js, línea {linea}: hay una práctica marcada como provisional.")
    pendientes = [str(js.count("\n", 0, m.start()) + 1) for m in re.finditer(r"pendiente:\s*true", codigo)]
    if pendientes:
        aviso(f"curso.js: hay {len(pendientes)} material(es) marcados como «Próximamente» (líneas {', '.join(pendientes)}).")


# ---------------------------------------------------------------- 5-7. Carpeta docs
def texto_office(p):
    """Texto de un .docx o .pptx (sin descomprimir a disco)."""
    try:
        with zipfile.ZipFile(p) as z:
            return " ".join(z.read(n).decode("utf8", "ignore") for n in z.namelist() if n.endswith(".xml")).lower()
    except zipfile.BadZipFile:
        error(f"docs/{p.relative_to(DOCS).as_posix()}: el archivo está dañado (no se puede abrir).")
        return ""


def notas_del_ponente(p):
    """Número de diapositivas con notas del ponente en un .pptx."""
    con_notas = 0
    with zipfile.ZipFile(p) as z:
        for n in z.namelist():
            if re.match(r"ppt/notesSlides/notesSlide\d+\.xml$", n):
                t = " ".join(re.findall(r"<a:t>([^<]*)</a:t>", z.read(n).decode("utf8", "ignore"))).strip()
                if len(re.sub(r"^\d+$", "", t)) > 15:
                    con_notas += 1
    return con_notas


def revisar_carpeta():
    textos = (".html", ".js", ".css", ".txt", ".md", ".csv", ".json", ".svg")
    subidos_con_marcas = []  # material subido tal cual (docs/recursos) que lleva nombres institucionales
    for p in sorted(DOCS.rglob("*")):
        if not p.is_file():
            continue
        rel = p.relative_to(DOCS).as_posix()
        nombre = rel.lower()
        es_recurso = nombre.startswith("recursos/")
        for s in SOSPECHOSOS:
            if s == "examen" and "simulacro" in nombre:
                continue  # el simulacro de examen del alumno (Test Alumnos) sí se publica
            if es_recurso and s in nombre:
                error(f"docs/{rel}: el nombre sugiere material del profesor («{s}»). Revísalo.")
                break
        if p.suffix.lower() == ".pptx":
            n = notas_del_ponente(p)
            if n:
                error(f"docs/{rel}: la presentación conserva notas del ponente en {n} diapositiva(s). Súbela sin notas.")
        if p.suffix.lower() in textos:
            contenido = leer(p).lower()
        elif p.suffix.lower() in (".docx", ".pptx"):
            contenido = texto_office(p)
        elif p.suffix.lower() == ".pdf":
            contenido = p.read_bytes().decode("latin-1").lower()
        else:
            continue
        encontradas = [w for w in PROHIBIDAS if w in contenido or w in nombre]
        if encontradas and es_recurso:
            subidos_con_marcas.append(f"{rel} ({', '.join(encontradas)})")
        elif encontradas:
            error(f"docs/{rel}: aparece «{encontradas[0]}» en la propia web.")
        # La propia web (no el material subido tal cual) no debe cargar nada de internet
        if p.suffix.lower() in (".html", ".css") and not es_recurso:
            for m in re.finditer(r'(?:src|href)\s*=\s*["\'](https?:)?//|@import|url\(\s*["\']?https?:', leer(p), flags=re.I):
                fragmento = leer(p)[m.start():m.start() + 80].split("\n")[0]
                if re.match(r'href\s*=\s*["\']https?:', fragmento, flags=re.I) and p.suffix == ".html":
                    continue  # un enlace normal no carga nada
                error(f"docs/{rel}: carga algo de internet: {fragmento}")
    if subidos_con_marcas:
        aviso(f"{len(subidos_con_marcas)} archivo(s) de docs/recursos llevan nombres institucionales "
              "(material subido tal cual). Revísalos si no deben publicarse así:\n      · " + "\n      · ".join(subidos_con_marcas))
    for pagina in DOCS.rglob("*.html"):
        if 'name="robots" content="noindex' not in leer(pagina):
            error(f"docs/{pagina.relative_to(DOCS).as_posix()}: falta <meta name=\"robots\" content=\"noindex, nofollow\">.")
    if not (DOCS / "robots.txt").is_file():
        aviso("docs/robots.txt no existe.")


def main():
    if not CURSO.is_file():
        print("No encuentro docs/contenido/curso.js. Ejecuta el script desde la carpeta del repositorio.")
        return 2
    js = leer(CURSO)
    revisar_sintaxis(js)
    revisar_contenido(js)
    revisar_carpeta()

    print("=" * 60)
    print("REVISIÓN DEL CAMPUS")
    print("=" * 60)
    if errores:
        print(f"\n✗ {len(errores)} ERROR(ES) que hay que corregir:")
        for e in errores:
            print("  -", e)
    if avisos:
        print(f"\n! {len(avisos)} AVISO(S) para revisar:")
        for a in avisos:
            print("  -", a)
    if not errores and not avisos:
        print("\n✓ Todo correcto.")
    elif not errores:
        print("\n✓ Sin errores. Revisa los avisos.")
    print("\nRecuerda: abre docs/index.html con doble clic y prueba lo que hayas cambiado.")
    return 1 if errores else 0


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    sys.exit(main())
