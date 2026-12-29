import base64,glob,os,json
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
F='/home/claude/v/plex/package/fonts/complete/woff2/IBMPlexSansArabic-%s.woff2'
fonts=''.join(f"@font-face{{font-family:'IBM Plex Sans Arabic';font-weight:{w};src:url(data:font/woff2;base64,{b(F%n)}) format('woff2')}}" for n,w in(('Regular',400),('Medium',500),('SemiBold',600),('Bold',700)))
A={os.path.basename(p)[:-5]:'data:image/webp;base64,'+b(p) for p in glob.glob('img/*.webp')}
data=open('data.json').read().replace('</','<\\/')
html=f'''<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>تطبيق أكاديمية طويق، نموذج طلابي</title>
<meta name="claude:search" content="نموذج جوال تفاعلي بالعربية لتطبيق أكاديمية طويق، مشروع تخرج طلابي غير رسمي. يختار الزائر رحلة من أربع ويمشي في شاشاتها: زائرة تقدّم على برنامج، وطالبة ترفع عذر غياب، وخريج يتابع طلبه، وولي أمر يتابع ابنه. واجهة بنفسجية بوضعين فاتح وداكن، وكل البيانات وهمية.">
<style>{fonts}{open('engine.css').read()}</style>
</head>
<body>
<div id="phone"><button id="back" aria-label="رجوع لاختيار الرحلة"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10H4M9 5l-5 5 5 5"/></svg><span>الرحلات</span></button><p id="note">نموذج طلابي غير رسمي، وجميع البيانات وهمية</p></div>
<script type="application/json" id="data">{data}</script>
<script>const ASSETS={json.dumps(A)};</script>
<script>
{open('engine.js').read()}
</script>
</body>
</html>'''
open('tuwaiq-app.html','w').write(html);print(len(html)//1024,'KB')
