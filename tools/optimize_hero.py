# Optimises FBX2glTF (v0.9.7) output into game/assets/hero. Needs Pillow. Run beside the .glb files: python3 optimize_hero.py <out dir>
import sys,json,struct,io
from PIL import Image
def pack(src,dst,anim):
    d=open(src,'rb').read();n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n]);bin=d[28+n:]
    raw=[bin[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']] for v in j['bufferViews']]
    if anim:
        for k in('meshes','skins','images','textures','materials','samplers'):j.pop(k,None)
        for o in j['nodes']:o.pop('mesh',None);o.pop('skin',None)
        used=sorted({s[k] for a in j['animations'] for s in a['samplers'] for k in('input','output')});mp={o:i for i,o in enumerate(used)}
        j['accessors']=[j['accessors'][o] for o in used]
        for a in j['animations']:
            for s in a['samplers']:s['input']=mp[s['input']];s['output']=mp[s['output']]
    else:
        j.pop('animations',None);keep=set()
        for m in j['materials']:
            p=m.get('pbrMetallicRoughness',{});p.pop('metallicRoughnessTexture',None);p.update(metallicFactor=.35,roughnessFactor=.55);m.pop('occlusionTexture',None);m.pop('emissiveTexture',None);m['emissiveFactor']=[0,0,0];m.pop('extensions',None)
            for t in(p.get('baseColorTexture'),m.get('normalTexture')):
                if t:keep.add(j['textures'][t['index']]['source'])
        for i,im in enumerate(j['images']):
            v=im['bufferView']
            p=Image.open(io.BytesIO(raw[v])).convert('RGB');p.thumbnail((1024,1024) if i in keep else (4,4));b=io.BytesIO();p.save(b,'JPEG',quality=86);raw[v]=b.getvalue();im['mimeType']='image/jpeg'
    views=[];out=b''
    old=sorted({a['bufferView'] for a in j['accessors']}|{i['bufferView'] for i in j.get('images',[])});vm={}
    for v in old:
        out+=b'\0'*(-len(out)%4);nv=dict(j['bufferViews'][v]);nv.update(byteOffset=len(out),byteLength=len(raw[v]));vm[v]=len(views);views.append(nv);out+=raw[v]
    for a in j['accessors']+j.get('images',[]):a['bufferView']=vm[a['bufferView']]
    out+=b'\0'*(-len(out)%4);j['bufferViews']=views;j['buffers']=[{'byteLength':len(out)}]
    js=json.dumps(j,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
    open(dst,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(js)+len(out))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(out),b'BIN\0')+out)
    return j
O=sys.argv[1]
j=pack('character.glb',O+'/body.glb',False)
print([m.get('name') for m in j['meshes']])
h=[x for x in j['nodes'] if x.get('name')=='mixamorig:Hips'][0];print(h.get('translation'),h.get('rotation'))
for n,f in dict(run='Running_Arc',slash='Standing_Melee_Attack_Downward',jump='Great_Sword_Jump_Attack',kick='Flying_Kick',block='Standing_Block_React_Large').items():pack(f+'.glb',O+f'/{n}.glb',True)
