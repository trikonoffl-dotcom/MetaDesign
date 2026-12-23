"""python3 source/make_email.py -> the two email HTML files and zips"""
import os,json,zipfile
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');c=json.load(open(f'{R}/metaweb-asset-prompts.json'))['copy']
F="font-family:Arial,Helvetica,sans-serif;"
CARD="background-color:#4a0d18;border:1px solid #9a3f4d;border-top-color:#e59aa0;border-left-color:#c06a74;border-radius:24px;border-collapse:separate;overflow:hidden;"
def nb(s): a,b=s.rsplit(' ',1); return a+'&nbsp;'+b
def p(t,m=16): return f'<p style="margin:0 0 {m}px;font-size:17px;line-height:27px;color:#fbe3e3;">{nb(t)}</p>'
def card(k,x,left):
    n={'05':'search','06':'website','07':'voice'}[x['icon'][:2]]
    i=f'<td class="ic" width="176" valign="middle" bgcolor="#4a0d18" style="width:176px;background-color:#4a0d18;"><img src="images/{n}.jpg" class="ici" width="176" alt="" style="display:block;width:176px;height:auto;"></td>'
    t=f'<td class="ct" valign="middle" bgcolor="#4a0d18" style="padding:24px {"28px 24px 8px" if left else "8px 24px 28px"};background-color:#4a0d18;{F}"><h3 style="margin:0 0 8px;font-size:21px;line-height:27px;font-weight:bold;color:#ffffff;">{x["title"]}</h3><p style="margin:0;font-size:16px;line-height:25px;color:#fbe3e3;">{nb(x["text"])}</p></td>'
    return f'''<tr><td class="sp" style="padding:0 25px 16px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#4a0d18" style="{CARD}"><tr>{i+t if left else t+i}</tr></table></td></tr>
'''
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
.ic,.ici{{width:104px!important}}
.ct{{padding:20px 16px!important}}
}}
</style>
</head>
<body bgcolor="#1e0206" style="margin:0;padding:0;background-color:#1e0206;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">{c["preview_text"]}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#1e0206">
<tr><td align="center">
<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#2a0408" style="width:600px;background-color:#2a0408;">
<tr><td style="{F}font-size:28px;color:#ffffff;text-align:center;">{img(h,600,"MetaWeb. Happy Holidays. Thank you for growing with us")}</td></tr>
<tr><td class="sp" style="padding:0 25px 40px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#4a0d18" style="{CARD}">
<tr><td>{img("gift.jpg",548,"")}</td></tr>
<tr><td class="msg" align="center" bgcolor="#4a0d18" style="padding:12px 44px 34px;background-color:#4a0d18;{F}"><h2 style="margin:0 0 14px;font-size:27px;line-height:34px;font-weight:bold;color:#ffffff;">{c["greeting"]}</h2>
{p(c["message"][0])}
{p(c["message"][1],0)}</td></tr></table></td></tr>
<tr><td align="center" style="padding:0 25px 20px;{F}font-size:27px;line-height:34px;font-weight:bold;color:#ffffff;">{c["section_heading"]}</td></tr>
{"".join(card(k,x,k!=1) for k,x in enumerate(c["cards"]))}<tr><td class="msg" align="center" style="padding:20px 50px 44px;{F}">
{p(c["call_to_action"]["text"],22)}
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="#f05a27" style="background-color:#f05a27;border-radius:30px;"><a href="{c["call_to_action"]["button_link"]}" style="display:inline-block;padding:16px 38px;{F}font-size:18px;line-height:24px;font-weight:bold;color:#1e0206;text-decoration:none;">{c["call_to_action"]["button_label"]}</a></td></tr></table></td></tr>
<tr><td class="msg" align="center" style="padding:0 50px 26px;{F}">
{p(c["closing"].replace(" See you in 2027.",""))}
<p style="margin:0;font-size:17px;line-height:27px;color:#fbe3e3;">Warm wishes,<br><strong style="color:#ffffff;">The MetaWeb team</strong></p></td></tr>
<tr><td style="{F}font-size:24px;color:#ffffff;text-align:center;">{img(z,600,"See you in 2027")}</td></tr>
<tr><td align="center" bgcolor="#220106" style="padding:14px 28px 30px;background-color:#220106;{F}font-size:13px;line-height:21px;color:#e3b9b9;">
{c["footer"][0]}<br>
{c["footer"][1]}<br>
1300 262 987 &nbsp;|&nbsp; <a href="https://metaweb.com.au/" style="color:#ffb08f;text-decoration:underline;">metaweb.com.au</a><br>
<a href="{{$unsubscribe}}" style="color:#ffb08f;text-decoration:underline;">Unsubscribe</a>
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
        for n in('hero.'+e,'gift.jpg','search.jpg','website.jpg','voice.jpg','closing.'+e): z.write(f'{R}/images/{n}','images/'+n)
