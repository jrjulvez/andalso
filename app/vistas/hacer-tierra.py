# and also · vistas · genera el contorno del mundo que lleva dentro app/vistas/vistas.js (bloque TIERRA)
# Fuente: vendor/d3/countries-110m.json (world-atlas, ISC; datos de Natural Earth, dominio público).
# Uso: python3 -I app/vistas/hacer-tierra.py > /tmp/tierra.js   (y pegar el bloque en vistas.js)
# Cuantiza a 0,1° (unos 11 km: la resolución 110m no da más) y codifica cada arco en deltas.
import json, math, sys, os

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
d = json.load(open(os.path.join(RAIZ, 'vendor', 'd3', 'countries-110m.json')))
sx, sy = d['transform']['scale']; tx, ty = d['transform']['translate']

arcos = []
for a in d['arcs']:
    x = y = 0; pts = []
    for dx, dy in a:
        x += dx; y += dy
        pts.append((round((x * sx + tx) * 10), round((y * sy + ty) * 10)))
    lim = [pts[0]]
    for p in pts[1:-1]:
        if p != lim[-1]: lim.append(p)
    if len(pts) > 1: lim.append(pts[-1])
    arcos.append(lim)

AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
def vint(n):
    z = (-n << 1) - 1 if n < 0 else n << 1  # zigzag: 0, -1, 1, -2… → 0, 1, 2, 3…
    s = ''
    while True:
        c = z & 31; z >>= 5
        if z: s += AL[c | 32]
        else: s += AL[c]; break
    return s

cod = []
for pts in arcos:
    s = vint(pts[0][0] + 1800) + vint(pts[0][1] + 900)
    for i in range(1, len(pts)):
        s += vint(pts[i][0] - pts[i - 1][0]) + vint(pts[i][1] - pts[i - 1][1])
    cod.append(s)

land = d['objects']['land']['geometries'][0]
anillos = []
usados = set()
polys = land['arcs'] if land['type'] == 'MultiPolygon' else [land['arcs']]
for poly in polys:
    for ring in poly:
        anillos.append(ring)
        for i in ring: usados.add(i if i >= 0 else ~i)

fronteras = set()
for g in d['objects']['countries']['geometries']:
    ps = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
    for poly in ps:
        for ring in poly:
            for i in ring:
                j = i if i >= 0 else ~i
                if j not in usados: fronteras.add(j)

# nombres en castellano; sin nombre los territorios en disputa (neutralidad) y lo que no hace falta
ES = {'Afghanistan':'Afganistán','Albania':'Albania','Algeria':'Argelia','Angola':'Angola','Argentina':'Argentina','Armenia':'Armenia','Australia':'Australia','Austria':'Austria','Azerbaijan':'Azerbaiyán','Bahamas':'Bahamas','Bangladesh':'Bangladés','Belarus':'Bielorrusia','Belgium':'Bélgica','Belize':'Belice','Benin':'Benín','Bhutan':'Bután','Bolivia':'Bolivia','Bosnia and Herz.':'Bosnia y Herzegovina','Botswana':'Botsuana','Brazil':'Brasil','Brunei':'Brunéi','Bulgaria':'Bulgaria','Burkina Faso':'Burkina Faso','Burundi':'Burundi','Cambodia':'Camboya','Cameroon':'Camerún','Canada':'Canadá','Central African Rep.':'República Centroafricana','Chad':'Chad','Chile':'Chile','China':'China','Colombia':'Colombia','Congo':'Congo','Costa Rica':'Costa Rica','Croatia':'Croacia','Cuba':'Cuba','Cyprus':'Chipre','Czechia':'Chequia',"Côte d'Ivoire":'Costa de Marfil','Dem. Rep. Congo':'R. D. del Congo','Denmark':'Dinamarca','Djibouti':'Yibuti','Dominican Rep.':'República Dominicana','Ecuador':'Ecuador','Egypt':'Egipto','El Salvador':'El Salvador','Eq. Guinea':'Guinea Ecuatorial','Eritrea':'Eritrea','Estonia':'Estonia','Ethiopia':'Etiopía','Fiji':'Fiyi','Finland':'Finlandia','France':'Francia','Gabon':'Gabón','Gambia':'Gambia','Georgia':'Georgia','Germany':'Alemania','Ghana':'Ghana','Greece':'Grecia','Greenland':'Groenlandia','Guatemala':'Guatemala','Guinea':'Guinea','Guinea-Bissau':'Guinea-Bisáu','Guyana':'Guyana','Haiti':'Haití','Honduras':'Honduras','Hungary':'Hungría','Iceland':'Islandia','India':'India','Indonesia':'Indonesia','Iran':'Irán','Iraq':'Irak','Ireland':'Irlanda','Italy':'Italia','Jamaica':'Jamaica','Japan':'Japón','Jordan':'Jordania','Kazakhstan':'Kazajistán','Kenya':'Kenia','Kuwait':'Kuwait','Kyrgyzstan':'Kirguistán','Laos':'Laos','Latvia':'Letonia','Lebanon':'Líbano','Lesotho':'Lesoto','Liberia':'Liberia','Libya':'Libia','Lithuania':'Lituania','Luxembourg':'Luxemburgo','Macedonia':'Macedonia del Norte','Madagascar':'Madagascar','Malawi':'Malaui','Malaysia':'Malasia','Mali':'Malí','Mauritania':'Mauritania','Mexico':'México','Moldova':'Moldavia','Mongolia':'Mongolia','Montenegro':'Montenegro','Morocco':'Marruecos','Mozambique':'Mozambique','Myanmar':'Birmania','Namibia':'Namibia','Nepal':'Nepal','Netherlands':'Países Bajos','New Caledonia':'Nueva Caledonia','New Zealand':'Nueva Zelanda','Nicaragua':'Nicaragua','Niger':'Níger','Nigeria':'Nigeria','North Korea':'Corea del Norte','Norway':'Noruega','Oman':'Omán','Pakistan':'Pakistán','Panama':'Panamá','Papua New Guinea':'Papúa Nueva Guinea','Paraguay':'Paraguay','Peru':'Perú','Philippines':'Filipinas','Poland':'Polonia','Portugal':'Portugal','Puerto Rico':'Puerto Rico','Qatar':'Catar','Romania':'Rumanía','Russia':'Rusia','Rwanda':'Ruanda','S. Sudan':'Sudán del Sur','Saudi Arabia':'Arabia Saudí','Senegal':'Senegal','Serbia':'Serbia','Sierra Leone':'Sierra Leona','Slovakia':'Eslovaquia','Slovenia':'Eslovenia','Solomon Is.':'Islas Salomón','Somalia':'Somalia','South Africa':'Sudáfrica','South Korea':'Corea del Sur','Spain':'España','Sri Lanka':'Sri Lanka','Sudan':'Sudán','Suriname':'Surinam','Sweden':'Suecia','Switzerland':'Suiza','Syria':'Siria','Tajikistan':'Tayikistán','Tanzania':'Tanzania','Thailand':'Tailandia','Timor-Leste':'Timor Oriental','Togo':'Togo','Trinidad and Tobago':'Trinidad y Tobago','Tunisia':'Túnez','Turkey':'Turquía','Turkmenistan':'Turkmenistán','Uganda':'Uganda','Ukraine':'Ucrania','United Arab Emirates':'Emiratos Árabes Unidos','United Kingdom':'Reino Unido','United States of America':'Estados Unidos','Uruguay':'Uruguay','Uzbekistan':'Uzbekistán','Vanuatu':'Vanuatu','Venezuela':'Venezuela','Vietnam':'Vietnam','Yemen':'Yemen','Zambia':'Zambia','Zimbabwe':'Zimbabue','eSwatini':'Esuatini'}

def anillo_pts(ring):
    out = []
    for i in ring:
        pts = arcos[i] if i >= 0 else arcos[~i][::-1]
        out.extend(pts if not out else pts[1:])
    return out

def area_centro(p):
    a = cx = cy = 0
    for i in range(len(p) - 1):
        x0, y0 = p[i]; x1, y1 = p[i + 1]
        c = x0 * y1 - x1 * y0
        a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    if a == 0: return 0, p[0][0], p[0][1]
    return abs(a) / 2, cx / (3 * a), cy / (3 * a)

paises = []
for g in d['objects']['countries']['geometries']:
    n = g['properties']['name']
    if n not in ES: continue
    ps = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
    mejor = None
    for poly in ps:
        p = anillo_pts(poly[0])
        a, cx, cy = area_centro(p)
        xs = [q[0] for q in p]; ys = [q[1] for q in p]
        if not mejor or a > mejor[0]: mejor = (a, cx, cy, max(xs) - min(xs), max(ys) - min(ys))
    a, cx, cy, w, h = mejor
    paises.append([ES[n], round(cx) / 10, round(cy) / 10, round(w) / 10, round(h) / 10])

out = {
  'arcos': '.'.join(cod),
  'costa': anillos,
  'fronteras': sorted(fronteras),
  'paises': paises
}
sys.stdout.write('const TIERRA = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
