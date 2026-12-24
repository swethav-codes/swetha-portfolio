from playwright.sync_api import sync_playwright
import subprocess,time
s=subprocess.Popen('npx vite preview --port 4173',shell=True,stdout=subprocess.DEVNULL);time.sleep(3)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (360,768,1280):
        g=b.new_page(viewport={'width':w,'height':800});err=[]
        g.on('console',lambda m:m.type=='error' and err.append(m.text))
        g.goto('http://localhost:4173');g.wait_for_timeout(1200)
        g.screenshot(path=f'/tmp/{w}.png')
        print(w,'overflow',g.evaluate('document.documentElement.scrollWidth-innerWidth'),'errors',err,
         'bad anchors',g.evaluate("[...document.querySelectorAll('a[href^=\"#\"]')].filter(a=>!document.querySelector(a.getAttribute('href'))).length"))
    b.close()
s.kill()
