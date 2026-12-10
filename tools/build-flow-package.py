"""Combine the sixteen single-flow packages into one. For the kit author. Usage: python tools/build-flow-package.py flows flows/AllFlows.zip"""
import zipfile, json, sys, uuid, glob, os, re
src, out = sys.argv[1], sys.argv[2]
suffix = sys.argv[3] if len(sys.argv) > 3 else ''
order = lambda p: (int(re.match(r'F(\d+)', os.path.basename(p)).group(1)), os.path.basename(p))
files = sorted((p for p in glob.glob(os.path.join(src, 'F[0-9]*.zip'))), key=order)
assert len(files) == 16, len(files)
api_id, conn_id = str(uuid.uuid4()), str(uuid.uuid4())
resources, assets, entries = {}, [], []
api_res = conn_res = details = None
for f in files:
    z = zipfile.ZipFile(f); man = json.loads(z.read('manifest.json')); details = details or man['details']
    for key, r in man['resources'].items():
        if r['type'] == 'Microsoft.Flow/flows':
            r['suggestedCreationType'] = 'New'; r['dependsOn'] = [api_id, conn_id]
            r['details']['displayName'] += suffix; resources[key] = r; assets.append(key); fk = key
        elif r['type'] == 'Microsoft.PowerApps/apis': api_res = r
        else: conn_res = r
    for n in z.namelist():
        if n.startswith('Microsoft.Flow/flows/%s/' % fk):
            data = z.read(n)
            if n.endswith('apisMap.json'): data = json.dumps({'shared_sharepointonline': api_id}).encode()
            elif n.endswith('connectionsMap.json'): data = json.dumps({'shared_sharepointonline': conn_id}).encode()
            elif n.endswith('definition.json') and suffix:
                d = json.loads(data); d['properties']['displayName'] += suffix; data = json.dumps(d).encode()
            entries.append((n, data))
resources[api_id] = api_res
conn_res['dependsOn'] = [api_id]; resources[conn_id] = conn_res
details = dict(details, displayName='Quality Records flows', packageTelemetryId=str(uuid.uuid4()))
zo = zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED)
zo.writestr('manifest.json', json.dumps({'schema': '1.0', 'details': details, 'resources': resources}))
zo.writestr('Microsoft.Flow/flows/manifest.json', json.dumps({'packageSchemaVersion': '1.0', 'flowAssets': {'assetPaths': assets}}))
for n, d in entries: zo.writestr(n, d)
zo.close()
print(len(assets), 'flows,', len(entries), 'flow files,', os.path.getsize(out), 'bytes')
