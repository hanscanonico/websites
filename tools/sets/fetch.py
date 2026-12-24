# free (CC0) textures and lighting from Poly Haven, small sizes
import json, urllib.request, os, concurrent.futures as f
A=os.path.dirname(os.path.abspath(__file__))+'/tex/'; os.makedirs(A,exist_ok=True)
T=['black_walnut_veneer_01','american_walnut_veneer','rosewood_veneer1','teak_veneer','oak_veneer_01','ash_veneer','cherry_veneer','plywood','rough_linen','hessian_380','poly_wool_herringbone','wool_boucle','jersey_melange','painted_plaster_wall','brown_leather','caban']
H=['brown_photostudio_02','photo_studio_loft_hall','small_empty_room_1']
def j(u): return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'texture-list/1.0'}),timeout=40))
def get(u,p):
    if os.path.exists(p): return 0
    b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'texture-list/1.0'}),timeout=90).read(); open(p,'wb').write(b); return len(b)
def tex(t):
    d=j('https://api.polyhaven.com/files/'+t); n=0
    for k,o in [('Diffuse','diff'),('nor_gl','nor'),('Rough','rough')]:
        if k in d: n+=get(d[k]['2k']['jpg']['url'],A+f'{t}_{o}.jpg')
    return t,round(n/1e6,1),[k for k in d if k in('Diffuse','nor_gl','Rough','Displacement')]
def hdr(t): d=j('https://api.polyhaven.com/files/'+t); return t,round(get(d['hdri']['2k']['hdr']['url'],A+t+'.hdr')/1e6,1)
with f.ThreadPoolExecutor(6) as ex:
    for r in list(ex.map(tex,T))+list(ex.map(hdr,H)): print(*r)
