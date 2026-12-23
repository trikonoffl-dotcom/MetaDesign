"""Builds the AI image pack zip. Usage: python3 build-zip.py OUTPUT.zip"""
import json,sys,zipfile,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
P=json.load(open('image-prompts.json'));T='illawarra-ai-image-pack/'
start='''ILLAWARRA PLUMBING - AI IMAGE PACK

FASTEST WAY: ONE IMAGE AT A TIME
1. Open a folder in "1-give-to-ai". Each folder is one website image.
2. Upload every ref-*.jpg in it to your image AI. (No ref file? Just use the prompt.)
3. Paste all of prompt.txt.
4. Generate 4 versions and pick one using check.txt.
5. Crop to the size in check.txt and save with the file name given there.

USING AN AI CHAT OR AGENT
Upload this whole zip and say:
"Read image-prompts.json. For each asset, generate the image from its prompt, reference_instruction and reference_images. Avoid everything in negative_prompt. Save it as file_name at the listed size."

FOLDERS
image-prompts.json    All 39 prompts in one file
references/           The reference photos named in the JSON
1-give-to-ai/         The same prompts and photos, sorted into one folder per image
2-use-as-is/          Real award and job photos. Do not run these through AI
3-icons/              18 SVG icons, plus icons.css

RULES
- Do not ask the AI to add the logo or business name.
- Do not use AI images in Recent Projects or Gallery.
'''
with zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr(T+'START-HERE.txt',start);z.write('image-prompts.json',T+'image-prompts.json')
    for f in sorted(os.listdir('references')):z.write('references/'+f,T+'references/'+f)
    for n,a in enumerate(P['assets'],1):
        d=f"{T}1-give-to-ai/{n:02d}-{a['id']}/";s=a['size']
        z.writestr(d+'prompt.txt','\n\n'.join(x for x in [a['prompt'],a['reference_instruction'],f"Aspect ratio {a['generate']['aspect_ratio']}.",'Avoid: '+a['negative_prompt']+'.'] if x)+'\n')
        z.writestr(d+'check.txt',f"Page: {a['page']}\nSection: {a['section']}\nSave as: {a['file_name']}\nFinal size: {s['width']}x{s['height']} (2x: {s['export_2x']})\nCheck: {a['check_before_use']}\nAlt text: {a['alt_text']}\n"+(f"Badge text: {' / '.join(a['badge_text'])}\n" if 'badge_text' in a else ''))
        for i,r in enumerate(a['reference_images'],1):z.write(r['file'],f"{d}ref-{i}-{os.path.basename(r['file'])}")
    for src,dst in (('crops','2-use-as-is/awards'),('real-photos','2-use-as-is/service-photos'),('icons','3-icons')):
        for f in sorted(os.listdir(src)):z.write(f'{src}/{f}',f'{T}{dst}/{f}')
z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None
print(len(z.namelist()),'files',round(os.path.getsize(sys.argv[1])/1e6,1),'MB; no refs:',[a['id'] for a in P['assets'] if not a['reference_images']])
