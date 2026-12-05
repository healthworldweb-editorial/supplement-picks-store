import globimport glob
S='<script data-goatcounter="https://hww-editorial.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>'
C='<script>/*hwwclick*/document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&a.href.indexOf("/ct/")>-1&&window.goatcounter&&goatcounter.count){goatcounter.count({path:"out/"+a.hostname,title:(a.textContent||"").trim().slice(0,60),event:true})}},true)</script>'
for f in glob.glob('*.html'): t=open(f,encoding='utf8').read(); a='' if 'data-goatcounter' in t else S; n=t if 'hwwclick' in t else t+a+C; open(f,'w',encoding='utf8').write(n)
