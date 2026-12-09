"""Download original assets from the client site into assets-original/ (git-ignored).
Usage: python scripts/fetch-assets.py <list-file>   (one /wp-content/... path per line)"""
import sys, os, re, urllib.request
root = os.path.join(os.path.dirname(__file__), '..', 'assets-original')
os.makedirs(root, exist_ok=True)
for line in open(sys.argv[1], encoding='utf8'):
    p = line.strip()
    if not p or p.startswith('#'): continue
    # prefer the full-size original over WordPress thumbnails (-300x200)
    full = re.sub(r'-\d{2,4}x\d{2,4}(?=\.\w+$)', '', p)
    name = os.path.basename(full)
    dest = os.path.join(root, name)
    if os.path.exists(dest): continue
    for cand in ([full, p] if full != p else [p]):
        url = 'https://www.amrtasiddhi.com' + cand if cand.startswith('/') else cand
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            data = urllib.request.urlopen(req, timeout=60).read()
            open(dest, 'wb').write(data); print('ok', name, len(data)); break
        except Exception as e:
            print('fail', cand, e)
