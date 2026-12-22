"""Execute com Python 3, requests e Pillow. O catálogo associa termos PT-BR a páginas verificáveis."""
import json, re, time, hashlib
from pathlib import Path
from io import BytesIO
from urllib.parse import unquote, quote
import requests
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'atlas'
CACHE = ROOT / 'checks/output/wiki'
SKIP = set('hair nightwalkers adam_splint harpers coruscation mental sentinel halberd callous silversword'.split())
API = 'https://bg3.wiki/w/api.php'
session = requests.Session()
session.headers['User-Agent'] = 'GuiaHonra/1.0 (https://github.com/otaviodos/bg3-honra)'


def get(url, **params):
    path = CACHE / hashlib.sha256(str((url, params)).encode()).hexdigest()
    if not path.exists():
        time.sleep(.32)
        res = session.get(url, params=params, timeout=16)
        res.raise_for_status()
        path.write_bytes(res.content)
    return path.read_bytes()


def query(title, prop, **opts):
    data = json.loads(get(API, action='query', titles=title, prop=prop,
                          redirects=1, format='json', **opts))
    return next(iter(data['query']['pages'].values()))


def source(title, group):
    page = query(title, 'pageimages|images', piprop='original', imlimit=50)
    files = [i['title'][5:] for i in page.get('images', [])]
    main = unquote(page.get('original', {}).get('source', '').split('/')[-1]).replace('_', ' ')
    if title == "Timmask Spores" and "Timmask Spores Item Icon.png" in files:
        main = "Timmask Spores Item Icon.png"
    if title == "Channel Divinity" and "Channel Divinity Charges Icon.png" in files:
        main = "Channel Divinity Charges Icon.png"
    if group == 'Retrato':
        if title in {"Shadowheart","Karlach","Gale","Astarion"}:
            files.insert(0, "Portrait "+title+".png")
        name = next((f for f in files if f == 'Portrait '+title+'.png'), main)
    else:
        name = next((f for f in files if f.startswith(title+' Unfaded Icon.')), main)
        if not re.search('Icon|Unfaded|Class |Passive|Action|Condition', name, re.I):
            raise ValueError('Conferir arquivo '+name)
    if not name or re.search('Placeholder|Unknown|Generic|Screenshot', name, re.I):
        raise ValueError('Sem original específico')
    return query('File:'+name, 'imageinfo', iiprop='url')['imageinfo'][0]['url']


def collect():
    html = (ROOT/'index.html').read_text()
    html = re.sub(r'const ART=.*?function chip\(', '', html, flags=re.S)
    for line in Path(__file__).with_name('fontes.txt').read_text().splitlines():
        if line.startswith('# '):
            group = line[2:]
            continue
        pt, title, *aliases = line.split('|')
        key = re.sub('[^a-z0-9]+', '-', title.lower()).strip('-')
        if key in SKIP or not any(t in html for t in [pt, *aliases]):
            continue
        yield key, group, pt, title, aliases


def download(key, group, title, target):
    url = source(title, group)
    print(key, unquote(url.split('/')[-1]), flush=True)
    with Image.open(BytesIO(get(url))) as raw:
        img = raw.convert('RGBA')
        if group == 'Retrato':
            size = min(192, *img.size)
            img = ImageOps.fit(img, (size, size), centering=(.5, .2))
        else:
            img.thumbnail((256, 256), Image.Resampling.LANCZOS)
        buf = BytesIO()
        img.save(buf, target.suffix[1:].upper(), quality=92)
        with target.open('xb') as dest:
            dest.write(buf.getvalue())
    return url


def registry():
    html = (ROOT/'index.html').read_text()
    for table, folder in [('IT', 'itens'), ('SP', 'magias')]:
        block = html.split('const '+table+'={')[1].split('};')[0]
        for key, raw in re.findall(r'^(\w+):(\[.*\]),?$', block, re.M):
            if key in SKIP:
                continue
            row = json.loads(raw)
            ext = row[3] if table == 'SP' and len(row) > 3 else 'png'
            yield ROOT/folder/(key+'.'+ext), row[5 if table == 'IT' else 1]


def report(entries, art, records, errors):
    groups = sorted({r[1] for r in entries})
    lines = ['# Auditoria de imagens', '',
             'O inventário compara os termos de checks/fontes.txt com o texto do guia. '
             'Cada linha abaixo representa uma associação visual ausente na versão 4bf2454. '
             'Variações de nome contam uma vez. O total exclui os dez PNGs protegidos.', '',
             'Os 82 passos, as 254 instruções originais, as fichas, as regras, o equipamento e as dicas '
             'foram considerados na seleção. Nomes de lugares, objetos sem tipo definido e '
             'verbos de uso geral ficaram em texto. Os símbolos de espaços vazios e as letras '
             'de contingência têm função própria. As manobras, invocações e metamagias já '
             'possuíam arquivos em magias/.', '',
             '| Categoria | Sem associação inicial | Adicionadas | Pendentes |',
             '|---|---:|---:|---:|']
    for group in groups + ['Total']:
        keys = [k for k,g,*_ in entries if group in (g, 'Total')]
        count = sum(k in art for k in keys)
        lines.append(f'| {group} | {len(keys)} | {count} | {len(keys)-count} |')
    lines += ['', '## Catálogo original', '']
    files = list(registry())
    lines.append(f'{len(files)} caminhos de IT e SP no escopo. '
                 f'{sum(not f.exists() for f,_ in files)} arquivos ausentes.')
    for f, title in files:
        if not f.exists():
            lines.append(f'- {f.relative_to(ROOT)} · {title} · conferir fonte original.')
    lines += ['', '## Fontes e situação por elemento', '',
              '| Categoria | Elemento e página | Recurso local e origem ou motivo |',
              '|---|---|---|']
    reasons = {'ability-improvement':'A página usa Generic Feature. Mantido o nome do talento.',
               'reverberation-condition':'A wiki usa Generic Debuff. Mantida a descrição do efeito.',
               'flee-combat':'Sem imagem específica confirmada para o comando de fuga.'}
    for key, group, pt, title, aliases in entries:
        page = 'https://bg3.wiki/wiki/'+quote(title.replace(' ', '_'))
        result = reasons.get(key, errors.get(key, 'Origem ausente'))
        if key in art:
            result = f'[WebP](atlas/{key}.webp) · [original]({records[key]})'
        lines.append(f'| {group} | [{pt}]({page}) | {result} |')
    lines += ['', '## Uso dos recursos', '',
              'Arte de Baldur’s Gate 3, © Larian Studios e respectivos titulares. '
              'Fontes individuais da [BG3 Wiki](https://bg3.wiki/wiki/bg3wiki:Copyrights). '
              'Imagens usadas para identificar elementos do jogo neste guia de fãs. '
              'Conversão para WebP, redução e recorte de retratos. A licença de texto '
              'da wiki não concede direitos sobre a arte do jogo.']
    (ROOT/'PENDENCIAS.md').write_text('\n'.join(lines)+'\n')


if __name__ == '__main__':
    CACHE.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(exist_ok=True)
    db = OUT/'fontes.json'
    records = json.loads(db.read_text()) if db.exists() else {}
    entries = list(collect())
    errors = {}
    pending = [(f, title) for f, title in registry() if not f.exists()]
    for f, title in pending:
        try:
            records[str(f.relative_to(ROOT))] = download(f.stem, 'Catálogo', title, f)
            db.write_text(json.dumps(records, indent=2, ensure_ascii=False)+'\n')
        except (ValueError, OSError, KeyError, IndexError) as exc:
            print(f.name, 'ERRO', exc)
    for key, group, pt, title, aliases in entries:
        if (OUT/(key+'.webp')).exists():
            continue
        try:
            records[key] = download(key, group, title, OUT/(key+'.webp'))
            db.write_text(json.dumps(records, indent=2, ensure_ascii=False)+'\n')
        except (ValueError, OSError, KeyError, IndexError) as exc:
            errors[key] = str(exc)
            print(key, 'ERRO', exc, flush=True)

    art = {k: [pt, title, group, *aliases] for k, group, pt, title, aliases in entries
           if k in records and (OUT/(k+'.webp')).exists()}
    page = ROOT/'index.html'
    data = json.dumps(art, ensure_ascii=False, indent=None).replace('], "', '],\n "')
    html = re.sub(r'const ART=\{.*?\};\n', lambda m: 'const ART='+data+';\n',
                  page.read_text(), count=1, flags=re.S)
    page.write_text(html)
    report(entries, art, records, errors)
