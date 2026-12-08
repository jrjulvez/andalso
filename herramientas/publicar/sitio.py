#!/usr/bin/env python3
"""Monta la web pública de and also en _site/ con una lista cerrada.

Solo sale lo que usa la gente (la app, las páginas de la casa, el motor, las
fuentes y las imágenes). Maquetas, documentos internos, finanzas y apps
retiradas se quedan en el repositorio pero no se publican.

Uso: python3 herramientas/publicar/sitio.py [destino]   (por defecto _site)
Sale con error si una página publicada enlaza a un archivo local que no está.
"""
import os, re, shutil, sys

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
DEST = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, '_site'))

ARCHIVOS = [
    'index.html', '404.html', 'app.js', 'config.js', 'motor.js', 'andalso.css',
    'sw.js', 'manifest.webmanifest', 'robots.txt', 'sitemap.xml', 'CNAME',
    'favicon.ico', 'empresa.html', 'about.html', 'privacidad.html', 'privacy.html',
    'mesa/index.html', 'extension/andalso-extension.zip',
]
CARPETAS = [
    'fonts', 'icons', 'vendor', 'motor', 'marca/aplicaciones', 'docs/contenido',
    'mesa/img', 'mesa/guardar', 'mesa/v2', 'mesa/diseno/fuentes',
    'mesa/diseno/rediseno/fuentes', 'prototipos',
]
FUERA = ['mesa/v2/ideas', 'mesa/v2/esquema/index.html', 'mesa/v2/esquema/ejemplo.json']
OCULTOS = re.compile(r'(^|/)(\.|__pycache__|.*\.(md|py|mjs|sh)$)')


def copia():
    if os.path.exists(DEST):
        shutil.rmtree(DEST)
    os.makedirs(DEST)
    def pon(rel):
        if any(rel == f or rel.startswith(f + '/') for f in FUERA) or OCULTOS.search(rel):
            return
        o = os.path.join(RAIZ, rel); d = os.path.join(DEST, rel)
        os.makedirs(os.path.dirname(d), exist_ok=True)
        shutil.copy2(o, d)
    for f in ARCHIVOS:
        if not os.path.isfile(os.path.join(RAIZ, f)):
            sys.exit('Falta en el repositorio: ' + f)
        pon(f)
    for c in CARPETAS:
        for base, dirs, fs in os.walk(os.path.join(RAIZ, c)):
            dirs.sort()
            for f in sorted(fs):
                pon(os.path.relpath(os.path.join(base, f), RAIZ))
    open(os.path.join(DEST, '.nojekyll'), 'w').close()


REF = re.compile(r'''(?:\b(?:src|href)\s*=\s*["']([^"'${}]+)["']|url\(\s*["']?([^"')${}]+)["']?\s*\))''')


def comprueba():
    faltan = []
    for base, _, fs in os.walk(DEST):
        for f in fs:
            if not f.endswith(('.html', '.css')):
                continue
            ruta = os.path.join(base, f)
            txt = open(ruta, encoding='utf-8', errors='replace').read()
            for m in REF.finditer(txt):
                u = (m.group(1) or m.group(2)).strip()
                if re.match(r'^(https?:|mailto:|data:|blob:|javascript:|#|//|tel:)', u) or not u:
                    continue
                u = u.split('#')[0].split('?')[0]
                if not u:
                    continue
                dest = os.path.normpath(os.path.join(DEST, u.lstrip('/')) if u.startswith('/')
                                        else os.path.join(base, u))
                if u.endswith('/'):
                    dest = os.path.join(dest, 'index.html')
                if not os.path.exists(dest):
                    faltan.append(os.path.relpath(ruta, DEST) + ' → ' + u)
    return faltan


if __name__ == '__main__':
    copia()
    faltan = comprueba()
    n = sum(len(fs) for _, _, fs in os.walk(DEST))
    if faltan:
        print('Enlaces rotos en la web publicada:')
        print('\n'.join('  ' + x for x in sorted(set(faltan))))
        sys.exit(1)
    print(f'Web montada en {DEST}: {n} archivos, sin enlaces rotos.')
