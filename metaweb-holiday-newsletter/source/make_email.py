"""python3 source/make_email.py -> the two email HTML files and zips"""
import os,json,zipfile
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');c=json.load(open(f'{R}/metaweb-asset-prompts-v2.json'))['copy']
F="font-family:Arial,Helvetica,sans-serif;"
CARD="background-color:#8c1122;border:1px solid #d9606a;border-top-color:#ffd0c4;border-left-color:#f59a94;border-radius:24px;border-collapse:separate;overflow:hidden;"
def nb(s): a,b=s.rsplit(' ',1); return a+'&nbsp;'+b
def p(t,m=16): return f'<p style="margin:0 0 {m}px;font-size:17px;line-height:27px;color:#ffeceb;">{nb(t)}</p>'
def build(anim):
    h,z=('hero.gif','closing.gif') if anim else ('hero.jpg','closing.jpg')
    img=lambda n,w,alt:f'<img class="full" src="images/{n}" width="{w}" alt="{alt}" style="display:block;width:{w}px;height:auto;">'
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>{c["subject_line"]}</title>
<style>
body{{margin:0;padding:0;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}}
img{{display:block;border:0;line-height:0}}
@media (max-width:599px){{
.wrap{{width:100%!important}}
.full{{width:100%!important;height:auto!important}}
.sp{{padding-left:14px!important;padding-right:14px!important}}
.msg{{padding-left:24px!important;padding-right:24px!important}}
.ct{{padding:12px 20px 24px!important}}
}}
</style>
</head>
<body bgcolor="#3d040d" style="margin:0;padding:0;background-color:#3d040d;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">{c["preview_text"]}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#3d040d">
<tr><td align="center">
<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#6d0815" style="width:600px;background-color:#6d0815;">
<tr><td style="{F}font-size:28px;color:#ffffff;text-align:center;">{img(h,600,"MetaWeb. Happy Holidays. Thank you for growing with us")}</td></tr>
<tr><td class="sp" style="padding:0 25px 18px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#8c1122" style="{CARD}">
<tr><td>{img("gift.jpg",548,"")}</td></tr>
<tr><td class="msg" align="center" bgcolor="#8c1122" style="padding:12px 44px 34px;background-color:#8c1122;{F}"><h2 style="margin:0 0 14px;font-size:27px;line-height:34px;font-weight:bold;color:#ffffff;">{c["greeting"]}</h2>
{p(c["message"][0])}
{p(c["message"][1],0)}</td></tr></table></td></tr>
<tr><td class="sp" style="padding:8px 25px 18px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#8c1122" style="{CARD}">
<tr><td style="{F}font-size:18px;color:#ffffff;text-align:center;"><a href="{c["video"]["link"]}" target="_blank" style="color:#ffffff;text-decoration:none;">{img("video.jpg",548,"Play our Merry Christmas video")}</a></td></tr>
<tr><td class="msg" align="center" bgcolor="#8c1122" style="padding:12px 44px 34px;background-color:#8c1122;{F}"><h2 style="margin:0 0 10px;font-size:25px;line-height:32px;font-weight:bold;color:#ffffff;">{c["video"]["title"]}</h2>
{p(c["video"]["text"],20)}
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="#ffc24b" style="background-color:#ffc24b;border-radius:30px;"><a href="{c["video"]["link"]}" target="_blank" style="display:inline-block;padding:15px 36px;{F}font-size:18px;line-height:24px;font-weight:bold;color:#4a0610;text-decoration:none;">{c["video"]["button"]}</a></td></tr></table></td></tr></table></td></tr>
<tr><td class="msg" align="center" style="padding:22px 50px 26px;{F}">
{p(c["closing"].replace(" See you in 2027.",""))}
<p style="margin:0;font-size:17px;line-height:27px;color:#ffeceb;">Warm wishes,<br><strong style="color:#ffffff;">The MetaWeb team</strong></p></td></tr>
<tr><td style="{F}font-size:24px;color:#ffffff;text-align:center;">{img(z,600,"See you in 2027")}</td></tr>
<tr><td align="center" bgcolor="#4c040e" style="padding:14px 28px 30px;background-color:#4c040e;{F}font-size:13px;line-height:21px;color:#f3cfcb;">
{c["footer"][0]}<br>
{c["footer"][1]}<br>
1300 262 987 &nbsp;|&nbsp; <a href="https://metaweb.com.au/" style="color:#ffd08a;text-decoration:underline;">metaweb.com.au</a><br>
<a href="{{$unsubscribe}}" style="color:#ffd08a;text-decoration:underline;">Unsubscribe</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
'''
for anim,f in((0,'metaweb-holiday-newsletter'),(1,'metaweb-holiday-newsletter-animated')):
    t=build(anim);open(f'{R}/{f}.html','w').write(t)
    e='gif' if anim else 'jpg'
    with zipfile.ZipFile(f'{R}/exports/{f}.zip','w',8) as z:
        z.writestr('index.html',t)
        for n in('hero.'+e,'gift.jpg','video.jpg','closing.'+e): z.write(f'{R}/images/{n}','images/'+n)
