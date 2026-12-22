"""Builds game/ into dist/: checks every script, then adds content hashes so only changed files re-download."""
import re,shutil,hashlib,subprocess,pathlib
d=pathlib.Path('dist');shutil.rmtree(d,ignore_errors=True);shutil.copytree('game',d)
for f in d.rglob('*.js'):subprocess.run(['node','--check',str(f)],check=True)
p=d/'index.html'
p.write_text(re.sub(r'src="((?:js|assets)/[^"]+)"',lambda m:'src="%s?v=%s"'%(m[1],hashlib.sha1((d/m[1]).read_bytes()).hexdigest()[:8]),p.read_text()))
print('built dist/')
