import re,sys
css=open('dash.cab.css').read()+'\n'+open('dash.css').read()
css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
KF=['nace','sube','entra','entraI','pop','fundido','hoja','late']
for k in KF:
    css=re.sub(r'@keyframes '+k+r'\b','@keyframes dx'+k,css)
    css=re.sub(r'(animation:[^;}]*?)\b'+k+r'\b',lambda m:m.group(1)+'dx'+k,css)
P='#temaV .vx '
def pref(sel):
    out=[]
    for s in sel.split(','):
        s=s.strip()
        if not s: continue
        if s.startswith('[data-fondo'):
            m=re.match(r'(\[data-fondo[^\]]*\])(.*)',s); out.append(P+'#dx'+m.group(1)+m.group(2))
        elif s.startswith('.tactil '): out.append('.tactil '+P+s[8:])
        else: out.append(P+s)
    return ','.join(out)
def proc(t):
    res='';i=0
    while i<len(t):
        j=t.find('{',i)
        if j<0: res+=t[i:];break
        head=t[i:j].strip()
        if head.startswith('@media'):
            # find matching brace
            d=1;k=j+1
            while d: 
                if t[k]=='{': d+=1
                elif t[k]=='}': d-=1
                k+=1
            res+=head+'{'+proc(t[j+1:k-1])+'}\n'; i=k
        elif head.startswith('@keyframes'):
            d=1;k=j+1
            while d:
                if t[k]=='{': d+=1
                elif t[k]=='}': d-=1
                k+=1
            res+=head+t[j:k]+'\n'; i=k
        else:
            k=t.find('}',j); res+=pref(head)+t[j:k+1]+'\n'; i=k+1
    return res
open('dash.pref.css','w').write(proc(css))
