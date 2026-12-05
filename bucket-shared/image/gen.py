#!/usr/bin/env python3
"""Generate one image with OpenAI's image API (key injected by the network proxy for api.openai.com).

  python3 bucket-shared/image/gen.py "<prompt>" out.png [--size 1024x1536] [--transparent] [--quality high]
                                     [--ref sheet.png ...] [--model gpt-image-2]
--ref sends reference images (character sheets) through /v1/images/edits so poses stay on-model.
Skips the call when out.png exists (delete it to re-take). Writes out.png.prompt.txt next to it.
"""
import argparse, base64, json, os, ssl, sys, uuid, urllib.request

ap = argparse.ArgumentParser()
ap.add_argument('prompt'); ap.add_argument('out')
ap.add_argument('--size', default='1024x1536'); ap.add_argument('--quality', default='high')
ap.add_argument('--transparent', action='store_true'); ap.add_argument('--ref', action='append', default=[])
ap.add_argument('--model', default=os.environ.get('IMAGE_MODEL', 'gpt-image-2.6-sunburst')); ap.add_argument('--force', action='store_true')
a = ap.parse_args()
if os.path.exists(a.out) and not a.force: print('cached', a.out); sys.exit(0)
ca = '/root/.ccr/ca-bundle.crt'
ctx = ssl.create_default_context(cafile=ca if os.path.exists(ca) else None)
hdr = {'Authorization': 'Bearer proxy-injected'}
fields = {'model': a.model, 'prompt': a.prompt, 'size': a.size, 'quality': a.quality, }
if a.transparent: fields['background'] = 'transparent'; fields['output_format'] = 'png'
if a.ref:
    b = uuid.uuid4().hex; body = b''
    for k, v in fields.items(): body += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    for p in a.ref: body += f'--{b}\r\nContent-Disposition: form-data; name="image[]"; filename="{os.path.basename(p)}"\r\nContent-Type: image/png\r\n\r\n'.encode() + open(p, 'rb').read() + b'\r\n'
    body += f'--{b}--\r\n'.encode(); hdr['Content-Type'] = f'multipart/form-data; boundary={b}'; url = 'https://api.openai.com/v1/images/edits'
else:
    body = json.dumps(fields).encode(); hdr['Content-Type'] = 'application/json'; url = 'https://api.openai.com/v1/images/generations'
try:
    r = urllib.request.urlopen(urllib.request.Request(url, body, hdr), context=ctx, timeout=600)
except urllib.error.HTTPError as e:
    print('HTTP', e.code, e.read().decode()[:800]); sys.exit(2)
d = json.loads(r.read())
os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
open(a.out, 'wb').write(base64.b64decode(d['data'][0]['b64_json']))
open(a.out + '.prompt.txt', 'w').write(f'model: {a.model}\nrefs: {a.ref}\n\n{a.prompt}\n')
print('wrote', a.out, d.get('usage', {}))
