"""For the kit author: put the two templates inside tools/prepare.html. Run from the repository root."""
import base64, pathlib
page = pathlib.Path('tools/prepare.template.html').read_text(encoding='utf8')
for mark, path in (('@@FLOWS@@', 'flows/AllFlows.zip'), ('@@APP@@', 'app/Quality_Records_App.msapp')):
    assert page.count(mark) == 1, mark
    page = page.replace(mark, base64.b64encode(pathlib.Path(path).read_bytes()).decode('ascii'))
pathlib.Path('tools/prepare.html').write_text(page, encoding='utf8', newline='')
print('tools/prepare.html', len(page), 'characters')
