import re,glob,os,shutil
HERE=os.path.dirname(os.path.abspath(__file__))
ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
W=ROOT+'/out'
O=ROOT+'/.enlace'
shutil.rmtree(O,ignore_errors=True); os.makedirs(O)
shutil.copytree(W+'/assets',O+'/assets'); shutil.copytree(W+'/videos',O+'/videos')
css=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(W+'/_next/static/chunks/*.css')))
css=re.sub(r'@font-face\{[^}]*\}','',css)          # fuentes: se cargan desde Google Fonts
css=":root{--font-michroma:'Michroma';--font-inter:'Inter'}"+css
def body(path):
    h=open(path,encoding='utf8').read()
    b=re.search(r'<body[^>]*>(.*)</body>',h,re.S).group(1)
    b=re.sub(r'<script.*?</script>','',b,flags=re.S)
    b=re.sub(r'<link[^>]*activar[^>]*>','',b)
    b=re.sub(r'<next-route-announcer.*?</next-route-announcer>','',b,flags=re.S)
    return b
def fix(b):
    b=re.sub(r'(src|href|poster)="/(assets|videos)/',r'\1="\2/',b)
    b=re.sub(r'href="/mas/([a-z]+)"',r'href="mas-\1.html"',b).replace('href="/#videos"','href="index.html#videos"').replace('href="/#planes"','href="index.html#planes"')
    b=b.replace('href="/legal#','href="legal.html#').replace('href="/legal"','href="legal.html"').replace('href="/?','href="index.html?').replace('href="/"','href="index.html"')
    return b
JS=open(os.path.join(HERE,'site.js'),encoding='utf8').read()+'\n'+open(ROOT+'/public/activar.js',encoding='utf8').read()+'\n'+open(ROOT+'/public/ui.js',encoding='utf8').read()+'\n'+open(ROOT+'/public/demo.js',encoding='utf8').read()
JS=JS.replace('/videos/','videos/')   # en el enlace de revisión las rutas son relativas
GF='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Michroma&display=swap">'
index='<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<title>THREE3</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n'+GF+'\n<style>'+css+'</style>\n'+fix(body(W+'/index.html'))+'\n<script>'+JS+'</script>\n'
open(O+'/index.html','w',encoding='utf8').write(index)
# /legal: documento completo, solo texto estático
lh=open(W+'/legal.html',encoding='utf8').read()
lcss=re.search(r'<style[^>]*>(.*?)</style>',lh,re.S)
doc='<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>THREE3 Información legal</title><style>body{margin:0;background:#fff}'+css+'</style></head><body>'+fix(body(W+'/legal.html'))+'</body></html>'
open(O+'/legal.html','w',encoding='utf8').write(doc)

# /presentacion: documento completo con su propio script
PJ=open(ROOT+'/public/presentacion.js',encoding='utf8').read()
pres='<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>THREE3 Presentación</title>'+GF+'<style>'+css+'</style></head><body>'+fix(body(W+'/presentacion.html')).replace('href="index.html"','href="index.html"')+'<script>'+PJ+'</script></body></html>'
open(O+'/presentacion.html','w',encoding='utf8').write(pres)

# /ig y /ig/<campaña>: páginas del enlace de la biografía (documentos completos)
EV=open(ROOT+'/public/eventos.js',encoding='utf8').read()
def pagina_ig(origen,destino):
    d='<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>THREE3 Enlaces</title>'+GF+'<style>'+css+'</style></head><body>'+fix(body(origen))+'<script>'+EV+'</script></body></html>'
    open(O+'/'+destino,'w',encoding='utf8').write(d); return len(d)
igdoc=' '*pagina_ig(W+'/ig.html','ig.html')
for f in sorted(glob.glob(W+'/ig/*.html')):
    pagina_ig(f,'ig-'+os.path.basename(f))
print(len(index),len(doc),sorted(os.listdir(O)))

# /mas/*: páginas de detalle de "Mira cómo funciona"
MJ=open(ROOT+'/public/mas.js',encoding='utf8').read().replace('/videos/','videos/')
for f in glob.glob(W+'/mas/*.html'):
    n=os.path.basename(f)[:-5]
    pg='<!doctype html><html lang="es-PE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>THREE3 '+n+'</title>'+GF+'<style>'+css+'</style></head><body>'+fix(body(f)).replace('href="/diagnostico"','href="index.html#planes"')+'<script>'+MJ+'</script></body></html>'
    open(O+'/mas-'+n+'.html','w',encoding='utf8').write(pg)

# /cafeterias: página estática propia (public/cafeterias.html) con sus imágenes, videos y estilos
shutil.copytree(ROOT+'/public/cafeterias',O+'/cafeterias',ignore=shutil.ignore_patterns('rockafe.*'))
ch=open(ROOT+'/public/cafeterias.html',encoding='utf8').read()
ch=re.sub(r'(src|href|poster)="/cafeterias/',r'\1="cafeterias/',ch).replace('url(/cafeterias/','url(').replace('src="/assets/','src="assets/').replace('href="/legal"','href="legal.html"').replace('href="/"','href="index.html"')
open(O+'/cafeterias.html','w',encoding='utf8').write(ch)
cc=open(O+'/cafeterias/cafeteria.css',encoding='utf8').read().replace('url(/cafeterias/images/','url(images/')
open(O+'/cafeterias/cafeteria.css','w',encoding='utf8').write(cc)
for f in glob.glob(O+'/*.html'):
    t=open(f,encoding='utf8').read().replace('href="/cafeterias"','href="cafeterias.html"')
    open(f,'w',encoding='utf8').write(t)
