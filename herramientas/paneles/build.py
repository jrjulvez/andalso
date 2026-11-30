import re,subprocess
subprocess.run(['python3','/home/claude/work/prefija.py'],cwd="/home/claude/work",check=True)
P='/home/claude/andalso/mesa/index.html'
s=open(P).read()
css=open('/home/claude/work/dash.pref.css').read()+'\n'+open('/home/claude/work/dash.skin.css').read()
js=open('/home/claude/work/dash.js').read()
if '<style id="dash-css">' not in s:
    s=s.replace('</style>\n</head>','</style>\n<style id="dash-css">\n</style>\n</head>',1)
    s=s.replace('<script>\n(function () {','<script id="dash-js">\n</script>\n<script>\n(function () {',1)
s=re.sub(r'(<style id="dash-css">\n).*?(</style>)',lambda m:m.group(1)+'/* paneles del tema (Conexiones, Tiempo, Causa y efecto): piel Mesa/Papel, todo acotado a #temaV .vx */\n'+css+'\n'+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="dash-js">\n).*?(</script>)',lambda m:m.group(1)+js+'\n'+m.group(2),s,flags=re.S)
open(P,'w').write(s)
print('ok')
