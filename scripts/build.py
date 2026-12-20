"""Publish only the static site, not scripts, workflow files or legacy archives."""
import shutil
from pathlib import Path
from validate_data import validate, load_data

ROOT = Path(__file__).resolve().parents[1]
validate(load_data())
output = ROOT / '_site'
if output.exists():
    shutil.rmtree(output)
output.mkdir()
for name in ('index.html', 'help.html', 'data.js'):
    shutil.copy2(ROOT / name, output / name)
shutil.copytree(ROOT / 'assets', output / 'assets')
shutil.copytree(ROOT / 'snapshots', output / 'snapshots')
(output / '.nojekyll').touch()
print('Static site built in _site/')
