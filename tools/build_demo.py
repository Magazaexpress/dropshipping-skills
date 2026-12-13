"""Rebuild the static English skills index from the repository root."""
from pathlib import Path
import json,re
items=[]
for slug in re.findall(r'^### \d+\. \[(.*?)\]',Path('docs/prompts.md').read_text(encoding='utf8'),re.M):
    md=Path('skills',slug,'SKILL.md').read_text(encoding='utf8')
    name=slug.replace('-',' ').title().replace('Ugc','UGC').replace('Cod ','COD ').replace('Tiktok','TikTok').replace('Qa','QA').replace(' Or ',' or ')
    name={'dropycash-landing-page':'DropyCash Landing Page','dropshipping':'Dropshipping Planner','ad-library-research':'Ad Library Research'}.get(slug,name)
    def part(key):return md.split('## '+key+'\n\n')[1].split('\n\n')[0]
    steps=re.findall(r'^\d\. (.*)',md,re.M)
    steps=[re.sub(r'\[(.*?)\]\(.*?\)',r'\1',s) for s in steps]
    items.append(dict(id=slug,name=name,description=md.splitlines()[2][13:],inputs=part('Inputs').split(' Use available')[0],steps=steps,output=part('Deliverable'),example=part('Example')[2:].strip()))
assert len(items)==21
for item in items:
    if item['id']=='cod-confirmation':
        item['example']='Draft polite English COD confirmation messages with cancellation options.'
Path('demo/library.js').write_bytes(('const library = '+json.dumps(items,ensure_ascii=False,indent=2)+'\n').encode())
