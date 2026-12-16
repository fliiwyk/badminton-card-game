"""Generate private files beside the local film. The public build never imports them."""
from pathlib import Path
import base64
import json

root = Path(__file__).resolve().parents[1] / 'arena'
build = (root / 'dist/index.html').read_bytes()
assert b'id="keepsake"' not in build and b'id="online"' in build and build.count(b'</body>')==1

def encode(content):
    return base64.b64encode(content).decode('ascii')

def embed(name, mime):
    return 'data:' + mime + ';base64,' + encode(Path(name).read_bytes())

def serialize(value):
    return json.dumps(value,ensure_ascii=False).replace('<','\\u003c')

note=json.loads(Path('message.json').read_text())
note.update(cover=embed('cover.webp','image/webp'),end=embed('end.webp','image/webp'),movie=embed('cadeau.mp4','video/mp4'))
extra=b'<script type="application/json" id="keepsake">'+serialize(note).encode()+b'</script>'
Path("BadmintonCard-Pour-Papa.html").write_bytes(build.replace(b'</body>',extra+b'</body>'))
Path("BadmintonCard-Arena.html").write_bytes(build)
template=Path(__file__).with_name('editor.html').read_text()
template=template.replace('MARK_FILE',embed(root/'media/BadmintonCard.svg','image/svg+xml'))
template=template.replace('FONT_FILE',embed(root/'media/outfit.woff2','font/woff2'))
editor=template.replace('GIFT_DATA',serialize(dict(note=note,template=encode(build))))
Path('BadmintonCard-Dedicace.html').write_text(editor)
