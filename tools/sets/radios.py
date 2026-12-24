# ten radios, one per decade, all with the dial, the two knobs and the five keys in the same places
import sys, os, math, json, random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh; from mathutils import Vector; import kit; from kit import *
PAT=A+'pat/'
L={'wide':dict(name='wide',view=(13,4.875),px=(2400,900),floor=-.51,W=9.0,H=3.4,dial=(0,2.555,7.9,1.15),spk=(0,1.31,5.0,.98),keys=(0,.43,5.0,.42),vol=(-3.42,1.06,.56),tune=(3.42,1.06,.72),title=(0,3.87,.5)),
   'tall':dict(name='tall',view=(5.6,6.4),px=(1190,1360),floor=-.51,W=5.2,H=4.95,dial=(0,3.68,4.72,1.98),spk=(0,1.78,4.72,1.5),keys=(0,.6,4.72,.66),vol=(-1.62,1.78,.52),tune=(1.55,1.78,.68),title=(0,5.4,.47))}
def view(l):
    s=bpy.context.scene; vw,vh=l['view']; c=bpy.data.cameras.new('cam'); o=link(bpy.data.objects.new('cam',c)); o.location=(0,-23,3.1); o.rotation_euler=(math.radians(90),0,0); c.sensor_width=36; c.sensor_fit='HORIZONTAL'; c.lens=23*36/vw; c.shift_y=(l['floor']+vh/2-3.1)/vw; s.camera=o; s.render.resolution_x,s.render.resolution_y=l['px']
def tall(l): return l['name']=='tall'
def rad(l,r): return min(r,.5) if tall(l) else r
def wide(l,w): return l['W'] if tall(l) else w
def seen(x,z,y): k=(23+y)/23; return x*k,3.1+(z-3.1)*k,k # where a thing at depth y must stand to be seen at x, z
def title(l,font,m,size=1,depth=.05,bevel=.012,s='Any year now',space=1,dz=0,y=None,each=None):
    x,z,h=l['title']; y=WALL-depth-.012 if y is None else y; X,Z,k=seen(x,z+dz,y)
    if not each: return text(s,font,h*1.28*size*k,X,y,Z,m,depth,bevel,space=space)
    # letter by letter, each in its colour and a little askew
    probe=text(s,font,h*1.28*size*k,X,y,Z,m,depth,bevel,space=space); bpy.context.view_layer.update(); W=probe.dimensions.x; f=probe.data.font; bpy.data.objects.remove(probe); pos=[]; run=0
    for i,ch in enumerate(s):
        t=text(s[:i+1]+'|',font,h*1.28*size*k,0,y,Z,m,0,0,align='LEFT',space=space); bpy.context.view_layer.update(); pos.append(t.dimensions.x); bpy.data.objects.remove(t)
    first=pos[0]
    for i,ch in enumerate(s):
        if ch==' ': continue
        prev=pos[i-1] if i else 0; mid=(prev+pos[i])/2-pos[-1]/2; mt,rot,up=each(i); o=text(ch,font,h*1.28*size*k,X+mid,y,Z+up,mt,depth,bevel); o.rotation_euler=(math.radians(90),math.radians(rot),0)
def keys(l,m,n=5,gap=.05,depth=.16,r=.05,bevel=.035,each=None,y=-.02,h=None,seg=5):
    x,z,w,H=l['keys']; k=w/n; h=h or H-gap; return [slab(k-gap,h,y-depth,y+.3,x-w/2+k*(i+.5),z,min(r,h/2-.001),each[i] if each else m,bevel,seg,name=f'key{i}') for i in range(n)]
def window(l,rim,glow,t=.09,r=.1,out=.05,deep=.12,bevel=.03,inner=None):
    """the glass of the dial: a rim, and behind it a lit card"""
    x,z,w,h=l['dial']; frame(w+2*t,h+2*t,t,-out,deep,x,z,r+t*.8 if r>.02 else .001,rim,bevel,12,'rim',5); c=slab(w+.02,h+.02,deep-.02,deep,x,z,r,glow,0,name='card')
    if inner: frame(w+.01,h+.01,.03,deep-.07,deep,x,z,r,inner,.005,12,'inner')
    return c
def glowing(l,color,edge,strength=1.0,lamps=2,spread=.55,base=.35,fall=1.6):
    """a card lit from behind: brighter round the lamps"""
    cx,cz,w,h=l['dial']; m=bpy.data.materials.new('glow'); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; K=nt.links; N.clear(); out=N.new('ShaderNodeOutputMaterial'); em=N.new('ShaderNodeEmission'); co=N.new('ShaderNodeTexCoord'); sep=N.new('ShaderNodeSeparateXYZ'); K.new(co.outputs['Object'],sep.inputs[0]); acc=None
    def M(op,a,b=None):
        n=N.new('ShaderNodeMath'); n.operation=op
        for i,v in enumerate((a,b)):
            if v is None: continue
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: K.new(v,n.inputs[i])
        return n.outputs[0]
    for i in range(lamps):
        lx=cx-w/2+w*(i+.5)/lamps; dx=M('DIVIDE',M('SUBTRACT',sep.outputs['X'],lx),w/lamps*spread); dz=M('DIVIDE',M('SUBTRACT',sep.outputs['Z'],cz-h*.1),h*.9); d=M('ADD',M('MULTIPLY',dx,dx),M('MULTIPLY',dz,dz)); g=M('DIVIDE',1,M('ADD',1,M('MULTIPLY',d,fall))); acc=M('SUBTRACT',1,g) if acc is None else M('MULTIPLY',acc,M('SUBTRACT',1,g))
    f=M('ADD',base,M('MULTIPLY',M('SUBTRACT',1,acc),1-base)); mix=N.new('ShaderNodeMix'); mix.data_type='RGBA'; K.new(f,mix.inputs['Factor']); mix.inputs[6].default_value=srgb(edge); mix.inputs[7].default_value=srgb(color); K.new(mix.outputs[2],em.inputs['Color']); em.inputs['Strength'].default_value=strength; K.new(em.outputs[0],out.inputs['Surface']); return m
def body(l,m,r=.3,bevel=.12,depth=2.2,seg=8,h=None,w=None,foot=.07,n=20,front=0):
    H=h or l['H']; W=w or l['W']; return slab(W,H-foot,front,depth,0,foot+(H-foot)/2,r,m,bevel,seg,n,name='case')
def hole(o,x,z,w,h,r,deep=.25,first=True):
    return cut(o,prism(rounded(w,h,max(r,.02),10),-1,deep,x,z,'hole'),first)
def frieze(l,m,rail,z=None,h=.075,d=.07):
    """the plain strip of wall above the paper, where the lettering hangs"""
    v=z or (4.5 if tall(l) else 3.0); X,Z,q=seen(0,v,WALL-.02); slab(30,8,WALL-.016,WALL,0,Z+4,.001,m,0)
    if rail: slab(30,h,WALL-d,WALL,0,Z,.001,rail,.015)
def dialhole(o,l,t=.09,r=.1,deep=.3,first=True): x,z,w,h=l['dial']; hole(o,x,z,w+2*t-.02,h+2*t-.02,r+t*.8 if r>.02 else .001,deep,first)
def keyhole(o,l,dark,r=.08,pad=.06): x,z,w,h=l['keys']; hole(o,x,z,w+pad,h+pad,r,.2); slab(w+pad,h+pad,.19,.21,x,z,r,dark,0,name='well')
def feet(l,m,r=.13,h=.09,y=.35,inset=.8,W=None):
    for sx in (-1,1):
        for yy in (y,1.8): lathe([(r*.8,-h/2),(r,-h/2+.02),(r,h/2)],sx*((W or l['W'])/2-inset),yy,h/2,m,32,axis='Z')
def paper(name,file,size,rough=.75,bump=.12):
    m=picture(name,PAT+file,size,size,rough,repeat=True); nt=m.node_tree; N=nt.nodes; K=nt.links; b=bsdf(m); no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=60; no.inputs['Detail'].default_value=6; bm=N.new('ShaderNodeBump'); bm.inputs['Strength'].default_value=bump; bm.inputs['Distance'].default_value=.02; K.new(no.outputs[0],bm.inputs['Height']); K.new(bm.outputs[0],b.inputs['Normal']); return m
def ball(r,x,y,z,m,sx=1,sy=1,sz=1,seg=48):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r); me=bpy.data.meshes.new('ball'); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new('ball',me)); o.location=(x,y,z); o.scale=(sx,sy,sz); return finish(o,m)
def box(w,d,h,x,y,z,m,r=.03,bevel=.02,rot=0):
    """a thing lying on the shelf: w along it, d deep, h high, turned by rot"""
    o=slab(w,h,-d/2,d/2,0,0,r,m,bevel,3); o.location=(x,y,z+h/2); o.rotation_euler=(0,0,math.radians(rot)); return o
def knobs(l,make):
    for w in ('vol','tune'): make(*l[w])
def cone(l,x,z,r,ring,mesh,dust): # a round loudspeaker behind wire
    lathe([(r*1.1,-.02),(r*1.12,.04),(r*1.04,.07),(r*.98,.03),(r*.97,-.05)],x,0,z,ring,128,cap=False); lathe([(r,.0),(r*.96,-.03),(r*.86,-.05),(r*.42,-.24),(r*.4,-.2),(r*.2,-.13),(.001,-.1)],x,.02,z,dust,128)
    if mesh: perforated(r*1.98,r*1.98,.0,x,z,.052,.036,mesh,.01,lambda a,b:a*a+b*b<(r*.97)**2,hexa=True,n=8)

def d30(l):
    W=wide(l,9.3); wal=textured('walnut','rosewood_veneer1',3.6,coat=.7,coat_rough=.06,rough=.4,gain=1.0,sat=1.1); dark=mat('plinth','#1d0f09',.3,coat=.6); inlay=mat('inlay','#d9b36a',.35,coat=.6); brass=mat('brass','#c89b45',.22,1); bake=mat('bakelite','#26120b',.22,coat=.5); cloth=textured('cloth','poly_wool_herringbone',.8,tint='#d9a03e',tint_mix=1,rough=.85,bump=1.6)
    r=rad(l,.75); o=body(l,wal,r=[r,r,.06,.06],bevel=.07,depth=2.3,foot=.2,w=W); dialhole(o,l,.12,.12); sx,sz,sw,sh=l['spk']; hole(o,sx,sz,sw,sh,.1,.3); keyhole(o,l,dark)
    slab(W+.24,.26,-.14,2.4,0,.13,.03,dark,.03); slab(W+.02,.03,-.012,.05,0,.31,.001,inlay,0)
    window(l,brass,glowing(l,'#ff8a18','#5c2404',.9,2,base=.2),t=.12,r=.12,out=.07,deep=.16,bevel=.045,inner=mat('b2','#7a5a22',.3,1))
    slab(sw+.1,sh+.1,.24,.27,sx,sz,.1,cloth,0); n=17 if not tall(l) else 13
    for i in range(n): x=sx-sw/2+sw*(i+.5)/n; q=slab(sw/n*.34,sh+.04,.0,.2,x,sz,.001,wal,.05,6)
    for k in (-1,1): slab(sw+.12,.035,-.02,.1,sx,sz+k*(sh/2+.03),.001,inlay,.008)
    keys(l,bake,depth=.13,r=.04,bevel=.03)
    def k(x,z,r): lathe([(r*1.12,-.02),(r*1.12,.02),(r*1.07,.035)],x,0,z,brass,96); lathe([(r*1.0,0),(r*.98,.2,.09),(r*.9,.34,.09),(r*.8,.4),(r*.62,.42),(r*.58,.38),(.001,.36)],x,-.02,z,bake,320,teeth=24,smooth=25); lathe([(r*.56,.365),(r*.56,.385),(.001,.4)],x,-.02,z,brass,96)
    knobs(l,k); title(l,'Limelight-Regular.ttf',mat('tb','#e8bd66',.32,.85),.98,.045,.012)
    if not tall(l): # three cloth-bound books and a pocket watch
        for i,(c,w,h,a) in enumerate((('#5b1f1c',1.5,.2,-4),('#2c4a3e',1.35,.26,3),('#b08a4a',1.2,.17,-7))): z=[0,.2,.46][i]; m=mat('bk%d'%i,c,.8); box(w,1.0,h,-5.75,.7,z,m,.03,.02,a); box(w-.04,.94,h-.07,-5.72,.68,z+.035,mat('pg%d'%i,'#e6d7b5',.9),.01,.003,a)
        lathe([(.23,-.03),(.25,0),(.23,.03),(.2,.035)],-5.6,.5,.69,brass,64,axis='Z'); lathe([(.2,.036),(.001,.04)],-5.6,.5,.69,mat('face','#f2ead6',.4,coat=1),64,axis='Z')
        lathe([(.42,0),(.45,.03),(.36,.06),(.1,.1),(.07,.3),(.12,.42),(.07,.5),(.07,.8),(.16,.88),(.17,1.0),(.12,1.0),(.11,.94),(.001,.94)],5.75,.8,0,brass,64,axis='Z'); lathe([(.1,.9),(.1,1.75),(.07,1.8),(.001,1.78)],5.75,.8,0,mat('wax','#efe4c8',.5,sss=.3),48,axis='Z')
    frieze(l,mat('fr','#15403c',.75),mat('rail','#8a6a34',.35,.6)); room(paper('w','p30.png',1.7),textured('sh','rosewood_veneer1',4,coat=.7,rough=.35,axis='XY',gain=.8),dark,thick=.36,light='#ffe2b8',key=1500)
def d40(l):
    W=wide(l,10.0); bk=mat('bakelite','#4a140c',.16,coat=.6,coat_rough=.05); nt=bk.node_tree; N=nt.nodes; no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=2.2; no.inputs['Detail'].default_value=9; no.inputs['Distortion'].default_value=2.4; cr=N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=srgb('#2a0b07'); cr.color_ramp.elements[1].color=srgb('#7a2412'); cr.color_ramp.elements[0].position=.36; cr.color_ramp.elements[1].position=.72; nt.links.new(no.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],bsdf(bk).inputs['Base Color'])
    ivory=mat('ivory','#ecdcb4',.25,coat=.5,sss=.1); gold=mat('gold','#c9a04e',.25,1); dark=mat('dark','#150a07',.6)
    r=rad(l,1.25); b=rad(l,.42); o=body(l,bk,r=[r,r,b,b],bevel=.24 if not tall(l) else .16,depth=2.2,seg=12,w=W,n=32); dialhole(o,l,.1,.18); sx,sz,sw,sh=l['spk']; keyhole(o,l,dark,.12)
    n=int(sh/.14); [hole(o,sx,sz-sh/2+sh*(i+.5)/n,sw,.07,.034,.3) for i in range(n)]; slab(sw+.1,sh+.1,.29,.31,sx,sz,.05,dark,0)
    window(l,ivory,glowing(l,'#ffe9a8','#c08a3c',.95,2,base=.3),t=.1,r=.18,out=.06,deep=.15,bevel=.045,inner=gold)
    keys(l,ivory,depth=.13,r=.1,bevel=.05)
    def k(x,z,r): lathe([(r*1.1,-.02),(r*1.12,.02),(r*1.04,.04)],x,0,z,gold,96); lathe([(r,0),(r*.99,.18,.04),(r*.95,.3,.04),(r*.84,.38),(r*.5,.42),(.001,.42)],x,-.02,z,ivory,288,teeth=36,smooth=25); lathe([(r*.36,.415),(r*.36,.435),(.001,.445)],x,-.02,z,gold,64)
    knobs(l,k); feet(l,dark,W=W-.6); title(l,'OleoScriptSwashCaps-Bold.ttf',mat('t','#6b2a1c',.35,coat=.4),1.02,.03,.012)
    if not tall(l): # an enamel mug
        en=mat('enamel','#f1ead6',.18,coat=.6); rim=mat('blue','#24406b',.2,coat=.6); X=-5.72; lathe([(.36,0),(.4,.03),(.42,.86),(.44,.88),(.42,.9),(.39,.87),(.37,.1),(.001,.08)],X,.7,0,en,96,axis='Z'); lathe([(.421,.855),(.45,.88),(.42,.905),(.4,.88)],X,.7,0,rim,96,axis='Z'); tube([(X-.4-.27*math.sin(a),.7,.46+.27*math.cos(a)) for a in [math.pi*i/16 for i in range(17)]],.035,en)
        for i,(x,a) in enumerate(((5.7,12),(5.78,-6))): box(1.0,.7,.1,x,.6,i*.1,mat('ps%d'%i,('#8a8f7a','#a7753f')[i],.85),.01,.01,a)
    frieze(l,mat('fr','#e6dcc0',.7),mat('rail','#d9cfb2',.4,coat=.3)); room(paper('w','p40.png',2.1),textured('sh','painted_plaster_wall',4,tint='#dfd6bd',tint_mix=1,rough=.45,bump=.4,axis='XY'),mat('edge','#d8ceb4',.5),thick=.36,light='#ffeccc',key=1400)
def d50(l):
    W=wide(l,9.2); mint=mat('mint','#6cc0b4',.22,coat=.6,sss=.05); cream=mat('cream','#f4ead2',.25,coat=.5); gold=mat('gold','#d8b160',.18,1); dark=mat('dark','#2c2420',.6); coral=mat('coral','#e8705a',.25,coat=.6); cloth=textured('cloth','rough_linen',1.1,tint='#e7cf98',tint_mix=.9,rough=.7,bump=1.6)
    r=rad(l,.55); o=body(l,cream,r=r,bevel=.12,depth=.5,seg=8,w=W,front=0); s=slab(W+.22,l['H']+.02,.22,2.2,0,.04+l['H']/2,r+.1,mint,.14,8,20)
    dialhole(o,l,.1,.14); sx,sz,sw,sh=l['spk']; hole(o,sx,sz,sw,sh,.3,.3); slab(sw+.1,sh+.1,.2,.24,sx,sz,.3,cloth,0); frame(sw+.12,sh+.12,.07,-.05,.2,sx,sz,.35,gold,.03)
    for i in range(5 if not tall(l) else 5): slab(sw-.02,.022,-.02,.04,sx,sz-sh/2+sh*(i+1)/6,.01,gold,.008)
    window(l,gold,glowing(l,'#fff0c2','#e8b765',.95,3,base=.35),t=.1,r=.14,out=.08,deep=.15,bevel=.045); keyhole(o,l,dark,.05)
    keys(l,mat('key','#fbf4e2',.18,coat=.7),depth=.2,r=.05,bevel=.045)
    def k(x,z,r): lathe([(r*1.12,-.02),(r*1.12,.03),(r*1.0,.05)],x,0,z,gold,128); lathe([(r*.98,0),(r*.97,.22,.03),(r*.9,.3),(r*.62,.34),(r*.6,.3),(.001,.3)],x,-.02,z,mint,240,teeth=48,smooth=25); lathe([(r*.58,.3),(r*.56,.37),(r*.45,.4),(.001,.36)],x,-.02,z,gold,96)
    knobs(l,k); W2=W
    for sx_ in (-1,1): lathe([(.1,0),(.06,-.001)],0,0,-9,gold)
    feet(l,gold,.1,.1); title(l,'Yesteryear-Regular.ttf',coral,1.24,.035,.014)
    if not tall(l): # balls on wires, and a striped vase
        X=5.72; blk=mat('blk','#2b2523',.35,coat=.5); lathe([(.3,0),(.3,.05),(.03,.07),(.025,1.0)],X,.9,0,blk,48,axis='Z'); cs=[coral,mint,mat('y','#e0b13c',.25,coat=.6),blk,coral,mint]
        for i in range(6): a=math.pi*2*i/6+.3; q=(X+math.cos(a)*.52,.9+math.sin(a)*.4,1.0+math.sin(i*2.1)*.34); tube([(X,.9,.95),q],.014,blk); ball(.12,*q,cs[i])
        vase=mat('v','#f4eee2',.3,coat=.7); lathe([(.24,0),(.34,.2),(.36,.5),(.22,.9),(.12,1.15),(.17,1.42),(.14,1.42),(.09,1.15),(.001,1.1)],-5.75,.9,0,vase,96,axis='Z')
        for z,r_ in ((.3,.362),(.5,.364),(.7,.305),(.9,.226)): lathe([(r_,z-.03),(r_+.004,z),(r_-.012,z+.03)],-5.75,.9,0,blk,96,axis='Z')
    frieze(l,mat('fr','#f8edcb',.7),mat('rail','#fbf6e6',.4,coat=.3)); room(paper('w','p50.png',3.0),mat('formica','#f6efe0',.22,coat=.5),mat('alu','#c9ccd0',.25,1),thick=.36,key=1300)
def d60(l):
    W=wide(l,9.5); white=mat('lacquer','#efece4',.35,coat=.25); alu=brushed('alu','#d2d4d6',.3); teak=textured('teak','teak_veneer',3.4,rough=.45,coat=.15,axis='YX' if False else 'XZ',gain=1.1); dark=mat('dark','#151515',.7); orange=mat('or','#e5531a',.35,coat=.3); grey=mat('gr','#b9b8b2',.4)
    o=body(l,white,r=.05,bevel=.03,depth=2.1,w=W-.36,seg=4); [slab(.18,l['H'],-.06,2.15,s*(W/2-.09),l['H']/2+.03,.03,teak,.02) for s in (-1,1)]
    dialhole(o,l,.03,.03); sx,sz,sw,sh=l['spk']; p=.112; rows=int(sh/p); cols=int(sw/p); inside=lambda a,b:True
    if tall(l): vx,vz,vr=l['vol']; tx,tz,tr=l['tune']; inside=lambda a,b:(a+sx-vx)**2+(b+sz-vz)**2>(vr+.12)**2 and (a+sx-tx)**2+(b+sz-tz)**2>(tr+.12)**2
    hole(o,sx,sz,cols*p,rows*p,.001,.2); perforated(cols*p+.001,rows*p+.001,.0,sx,sz,p,.066,white,.07,inside); slab(sw+.1,sh+.1,.18,.2,sx,sz,.001,dark,0)
    window(l,alu,glowing(l,'#f7f5ec','#dedccf',.92,2,base=.7),t=.03,r=.03,out=.015,deep=.1,bevel=.008); keyhole(o,l,dark,.02,.04)
    keys(l,white,depth=.1,r=.02,bevel=.016,gap=.03,each=[orange,white,white,white,white])
    def k(x,z,r): lathe([(r*1.02,-.01),(r*1.02,.012)],x,0,z,dark,96); lathe([(r,.012),(r*.995,.03),(r*.99,.3,.012),(r*.975,.335),(r*.95,.345),(.001,.34)],x,0,z,alu,480,teeth=120,smooth=20)
    knobs(l,k); feet(l,dark); title(l,'Outfit-600.ttf',mat('t','#f7f4ea',.4,coat=.3),1.0,.06,.004,s='any year now',space=.98)
    if not tall(l): # a wooden bird, and a glass with two pencils
        bw=textured('bw','oak_veneer_01',2,rough=.5,axis='XZ',box=True,gain=1.05); dk=textured('dk','teak_veneer',2,rough=.45,box=True,gain=.7); X=-5.75; b=ball(.42,X,.8,.46,bw,1.05,.9,1.1); ball(.27,X+.08,.72,1.08,dk,1,1,1); lathe([(.07,0),(.045,.12),(.001,.26)],X+.17,.5,1.1,mat('bill','#1c1512',.5),24)
        gl=mat('glass','#ffffff',.02,trans=1,ior=1.45); lathe([(.28,0),(.3,.02),(.3,.8),(.285,.8),(.28,.06),(.001,.05)],5.75,.8,0,mat('cup','#e9e6dc',.3,coat=.5),64,axis='Z')
        for i,(c,dx,dy) in enumerate((('#e5531a',.2,.1),('#2c5f7a',-.16,.2),('#f0c33c',.02,-.12))): tube([(5.75-dx*.6,.8-dy*.5,.08),(5.75+dx*1.5,.8+dy*1.2,1.35+.1*i)],.045,mat('pc%d'%i,c,.4,coat=.4),res=3)
    room(textured('w','painted_plaster_wall',6,tint='#2f7184',tint_mix=1,rough=.75,bump=.25,gain=.95),textured('sh','teak_veneer',4,rough=.4,coat=.2,axis='XY'),textured('sh2','teak_veneer',4,rough=.45,axis='XZ'),thick=.36,light='#fff4e6',key=1500)
def d70(l):
    W=l['W']; abs_=mat('orange','#ea5c18',.24,coat=.45,coat_rough=.1,sss=.08,sss_col=(1,.25,.08)); dark=mat('dark','#1b1512',.38); chrome=mat('chrome','#e4e4e4',.07,1); cream=mat('cream','#f3e6cb',.3,coat=.3); brown=mat('brown','#3a2015',.35,coat=.3)
    o=body(l,abs_,r=rad(l,.62),bevel=.2 if not tall(l) else .14,depth=2.1,seg=10); dialhole(o,l,.075,.16); sx,sz,sw,sh=l['spk']; keyhole(o,l,dark,.09); n=int(sh/.115)
    hole(o,sx,sz,sw,sh,.2,.18); slab(sw,sh,.17,.2,sx,sz,.2,dark,0); [slab(sw-.1,.062,.0,.16,sx,sz-sh/2+sh*(i+.5)/n,.03,abs_,.02,3,6) for i in range(n)]
    window(l,chrome,glowing(l,'#1f4a37','#081410',1.25,2,base=.15),t=.075,r=.16,out=.05,deep=.16,bevel=.03); keys(l,cream,depth=.12,r=.06,bevel=.04)
    def k(x,z,r): lathe([(r*1.13,-.02),(r*1.13,.03),(r*1.1,.05)],x,0,z,chrome,96); lathe([(r,0),(r,.30,.05),(r*.97,.36,.05),(r*.86,.40),(r*.84,.385),(.001,.385)],x,-.03,z,brown,240,teeth=60,smooth=25); lathe([(r*.80,.384),(r*.80,.40),(r*.78,.41),(.001,.41)],x,-.03,z,brushed('cap','#d9d5cc',.3),96)
    knobs(l,k); feet(l,dark); title(l,'Shrikhand-Regular.ttf',cream,1.08,.1,.022)
    if not tall(l): # a lava lamp
        X=5.72; met=mat('met','#d8b27a',.25,1); lathe([(.36,0),(.36,.04),(.2,.42),(.19,.46),(.26,.62),(.26,.64),(.001,.64)],X,.8,0,met,96,axis='Z'); lathe([(.25,.64),(.31,.9),(.17,2.1),(.16,2.1),(.001,2.1)],X,.8,0,mat('lq','#ff9a2e',.1,trans=.0,emit='#ff7a18',strength=1.1,coat=1),96,axis='Z'); lathe([(.18,2.08),(.12,2.42),(.001,2.44)],X,.8,0,met,96,axis='Z')
        lava=mat('lava','#d6240c',.2,emit='#ff2a08',strength=2.2,coat=1); [ball(r_,X+dx,.8-.3+dy,z,lava,1,.5,sz) for r_,dx,dy,z,sz in ((.2,-.02,.02,.84,.7),(.15,.06,.02,1.2,1.3),(.1,-.07,.05,1.52,1.0),(.075,.03,.1,1.8,1.2))]
    frieze(l,mat('fr','#5a2a14',.7),mat('rail','#e39a2c',.4,coat=.3)); room(paper('w','p70.png',2.15),mat('shelf','#f3ead9',.25,coat=.4),thick=.36,light='#ffeccf',key=1500)
def d80(l):
    W=wide(l,10.2); sil=mat('silver','#b9bcc1',.3,.85,coat=.1); blk=mat('black','#17181a',.42,coat=.1); dark=mat('dark','#08090a',.6); chrome=mat('chrome','#e6e8ea',.06,1); red=mat('red','#d3202c',.35,coat=.3); mesh=mat('mesh','#24262a',.35,.7)
    o=body(l,sil,r=rad(l,.16),bevel=.05,depth=2.0,seg=4,w=W); x,z,w,h=l['dial']; dialhole(o,l,.05,.05); sx,sz,sw,sh=l['spk']; window(l,blk,glowing(l,'#1b2026','#06070a',1.0,2,base=.2),t=.05,r=.05,out=.02,deep=.1,bevel=.012)
    slab(W-.2,.03,-.015,.02,0,l['H']-.14,.001,red,0); keyhole(o,l,dark,.03,.05)
    if tall(l): R=.68; cs=[(l['vol'][0]*0-1.02,sz),(1.02,sz)]
    if not tall(l):
        R=sh/2-.03; hole(o,sx,sz,sw+.06,sh+.06,.05,.4); slab(sw+.06,sh+.06,.36,.4,sx,sz,.05,blk,0); [cone(l,sx+s*(sw/2-R-.06),sz,R*.9,chrome,None,mat('cone','#5a5d64',.5)) for s in (-1,1)]; [slab(.62,sh+.02,.0,.2,sx+s*1.32,sz,.02,blk,0) for s in ()]
        cw,ch=1.95,.86; slab(cw,ch,-.03,.14,sx,sz,.05,blk,.02); slab(cw-.16,ch-.16,-.035,.0,sx,sz,.04,mat('smoke','#33373c',.08,coat=1),.005); slab(1.3,.5,-.045,-.03,sx,sz,.03,mat('label','#f2efe4',.6),.004); slab(1.3,.1,-.05,-.03,sx,sz+.13,.0,red,0); [lathe([(.1,0),(.1,.012),(.06,.014),(.055,.002),(.001,.002)],sx+s*.3,-.045,sz-.06,blk,32) for s in (-1,1)]
        tube([(-W/2+.5,.9,3.36),(-W/2+.5,.9,3.6),(W/2-.5,.9,3.6),(W/2-.5,.9,3.36)],.06,blk)
    else:
        hole(o,sx,sz,sw,sh,.05,.14); slab(sw,sh,.1,.14,sx,sz,.05,blk,0); vx,vz,vr=l['vol']; tx,tz,tr=l['tune']; perforated(sw-.04,sh-.04,.04,sx,sz,.075,.052,mesh,.02,lambda a,b:(a+sx-vx)**2+(b+sz-vz)**2>(vr+.1)**2 and (a+sx-tx)**2+(b+sz-tz)**2>(tr+.1)**2,hexa=True,n=8)
    keys(l,blk,depth=.13,r=.03,bevel=.02,each=[red,blk,blk,blk,blk])
    def k(x,z,r): lathe([(r*1.1,-.02),(r*1.12,.02),(r*1.04,.05)],x,0,z,chrome,128); lathe([(r,.0),(r*.99,.28,.025),(r*.96,.33),(r*.9,.35),(.001,.35)],x,-.01,z,blk,480,teeth=90,smooth=20); lathe([(r*.86,.35),(r*.85,.365),(.001,.36)],x,-.01,z,brushed('brush','#aeb2b8',.32),128)
    knobs(l,k); feet(l,dark,W=W); title(l,'Michroma-Regular.ttf',mat('t','#1a1b1e',.3,coat=.4),.8,.05,.006)
    if not tall(l): # cassettes
        for i,(c,e,a) in enumerate((('#f6cf2f','#1b1a1d',4),('#1fa39a','#f7f3ea',-8),('#f7f3ea','#d3202c',2),('#4b57c9','#f6cf2f',-3))): cx=-6.0+(i%2)*.06; box(.95,.62,.15,cx,.5,i*.152,mat('ca%d'%i,'#26272a',.25,coat=.8),.02,.012,a); q=box(.9,.02,.11,cx,.5,i*.152+.02,mat('cl%d'%i,c,.6),.005,.002,a); q.location=(cx+math.sin(math.radians(a))*.312,.5-math.cos(math.radians(a))*.312,i*.152+.075)
        c=box(1.12,.16,.7,5.86,.55,0,mat('cas','#1fa39a',.3,coat=.5),.04,.015,-12); on=lambda o,x,z,y: (setattr(o,'parent',c),setattr(o,'location',(x,-.08-y,z))); on(slab(.98,.42,-.004,.0,0,0,.02,mat('lb','#fbf7ec',.6),.001),0,.08,.0); on(slab(.98,.09,-.004,.0,0,0,.001,mat('ls','#f3a6b4',.6),0),0,.2,.004); on(slab(.52,.17,-.004,.0,0,0,.03,blk,.001),0,-.0,.005)
        for s in (-1,1): on(lathe([(.062,0),(.062,.006),(.03,.008),(.028,.002),(.001,.002)],0,0,0,mat('hub%d'%s,'#fbf7ec',.4),32),s*.17,0,.01)
        for i in range(2): on(slab(.7,.012,-.002,0,0,0,.0,dark,0),0,.2-.075-.03*i,.005)
    frieze(l,mat('fr','#f3a6b4',.7),mat('rail','#1fa39a',.4,coat=.4),h=.09); room(paper('w','p80.png',3.2),picture('grid',PAT+'grid.png',.42,.42,.3,'XY',coat=.4,repeat=True),picture('grid2',PAT+'grid.png',.42,.42,.3,'XZ',coat=.4,repeat=True),thick=.36,light='#fff3ea',key=1500)
def d90(l):
    W=wide(l,10.3); ch=mat('charcoal','#33363d',.42,coat=.08); teal=mat('teal','#12908a',.45); purple=mat('purple','#5b3f9a',.45); dark=mat('dark','#0c0d10',.6); sil=mat('sil','#a9adb6',.35,.7); mesh=mat('mesh','#1d1f24',.45,.4)
    r=rad(l,1.5) if not tall(l) else .5; o=body(l,ch,r=r,bevel=.42 if not tall(l) else .2,depth=2.3,seg=14,w=W,h=l['H']+(.12 if not tall(l) else 0),n=36); dialhole(o,l,.09,.3,first=False); sx,sz,sw,sh=l['spk']
    window(l,teal,glowing(l,'#c9e05a','#8fae34',1.0,2,base=.55),t=.09,r=.3,out=.05,deep=.14,bevel=.04); kx,kz,kw,kh=l['keys']
    R=sh/2-.01; hole(o,sx,sz,sw,sh,R if not tall(l) else .5,.2,first=False); perforated(sw+.02,sh+.02,.08,sx,sz,.075,.05,mesh,.02,(lambda a,b:abs(b)<sh/2-.03 and (abs(a)<sw/2-R or (abs(a)-sw/2+R)**2+b*b<(R-.03)**2)) if not tall(l) else None,hexa=True,n=8); slab(sw,sh,.18,.2,sx,sz,.4,dark,0)
    keys(l,teal,depth=.1,r=.19,bevel=.06,gap=.08,each=[purple,teal,teal,teal,teal],y=.02)
    def k(x,z,r): lathe([(r*1.14,-.04),(r*1.16,.02),(r*1.06,.06)],x,0,z,sil,128); lathe([(r*1.02,0),(r*1.0,.26,.1),(r*.93,.36,.1),(r*.8,.41,.05),(r*.74,.4),(r*.6,.34),(.001,.31)],x,-.02,z,purple,320,teeth=9,smooth=30)
    knobs(l,k); feet(l,dark,W=W-1.2)
    cs=[mat('m%d'%i,c,.28,coat=.5,sss=.05) for i,c in enumerate(('#d8262e','#1f63c6','#f2c51d','#2a9a45','#e8731c'))]; rot=[-7,4,-3,0,6,-5,3,8,0,-6,5,-4]; title(l,'Baloo2-800.ttf',cs[0],1.12,.08,.028,each=lambda i:(cs[[0,1,2,0,3,4,0,1,0,2,3,1][i]],rot[i],[.02,-.02,.03,0,-.03,.02,0,.03,0,-.02,.02,0][i]),space=1.06)
    if not tall(l): # discs
        case=mat('jewel','#23262b',.12,coat=1); 
        for i,(c,a) in enumerate((('#d8262e',3),('#f2f0ea',-4),('#1f63c6',6),('#f2c51d',-2),('#e9e7e0',2))): X=-6.0; box(1.0,.9,.075,X,.6,i*.078,case,.008,.006,a); q=box(.94,.01,.05,X,.6,0,mat('sp%d'%i,c,.5),.002,.001,a); q.location=(X+math.sin(math.radians(a))*.452,.6-math.cos(math.radians(a))*.452,i*.078+.038)
        d=lathe([(.52,0),(.52,.012),(.08,.012),(.08,0)],5.98,1.1,.52,mat('disc','#d6d9e0',.12,1),160); d.rotation_euler=(math.radians(-14),0,math.radians(-18)); m=d.data.materials[0]; nt=m.node_tree; N=nt.nodes; co=N.new('ShaderNodeTexCoord'); g=N.new('ShaderNodeTexGradient'); g.gradient_type='RADIAL'; mp=N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(math.radians(90),0,0); nt.links.new(co.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],g.inputs[0]); mu=N.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=2; fr=N.new('ShaderNodeMath'); fr.operation='FRACT'; nt.links.new(g.outputs[1],mu.inputs[0]); nt.links.new(mu.outputs[0],fr.inputs[0]); cr=N.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].color=srgb('#dfe3ea'); e[1].color=srgb('#dfe3ea')
        for p,c in ((.32,'#dfe3ea'),(.4,'#f07bb0'),(.46,'#f5dc6a'),(.52,'#7fe08c'),(.58,'#6ab6f2'),(.66,'#dfe3ea')): e.new(p).color=srgb(c)
        nt.links.new(fr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],bsdf(m).inputs['Base Color'])
    room(textured('w','painted_plaster_wall',3.2,tint='#9d8fd0',tint_mix=1,rough=.8,bump=.5),textured('sh','ash_veneer',4,rough=.45,coat=.2,axis='XY',gain=1.05),textured('sh2','ash_veneer',4,rough=.5,axis='XZ'),thick=.36,light='#fff6ec',key=1500)
def d00(l):
    W=wide(l,9.1); white=mat('gloss','#f6f7f8',.08,coat=1,coat_rough=.02,sss=.05,sss_col=(1,1,1)); chrome=mat('chrome','#e9ecef',.06,1); alu=mat('alu','#cfd3d7',.35,1); dark=mat('dark','#15171a',.5); 
    o=body(l,white,r=rad(l,.5),bevel=.24 if not tall(l) else .16,depth=1.9,seg=12,w=W); dialhole(o,l,.04,.14); sx,sz,sw,sh=l['spk']; window(l,chrome,glowing(l,'#a9dcff','#2f86d8',1.0,2,base=.3),t=.04,r=.14,out=.02,deep=.1,bevel=.015); keyhole(o,l,dark,.2,.03)
    vx,vz,vr=l['vol']; tx,tz,tr=l['tune']; mk=(lambda a,b:abs(a)<sw/2-.05) if not tall(l) else (lambda a,b:(a+sx-vx)**2+(b+sz-vz)**2>(vr+.13)**2 and (a+sx-tx)**2+(b+sz-tz)**2>(tr+.13)**2); hole(o,sx,sz,sw,sh,.12,.12); perforated(sw+.02,sh+.02,.03,sx,sz,.082,.036,alu,.04,mk,hexa=True,n=12); slab(sw,sh,.1,.12,sx,sz,.12,dark,0); frame(sw+.05,sh+.05,.03,-.012,.05,sx,sz,.14,chrome,.008)
    keys(l,white,depth=.07,r=.17,bevel=.03,gap=.03)
    def k(x,z,r): lathe([(r*1.05,-.01),(r*1.05,.02),(r*1.0,.03)],x,0,z,chrome,128); lathe([(r*.98,0),(r*.98,.2),(r*.95,.24),(r*.84,.25),(r*.6,.215),(.001,.2)],x,-.01,z,white,160); 
    knobs(l,k); feet(l,dark); title(l,'Comfortaa-700.ttf',mat('t','#fbfcf6',.4),.94,.006,.001,s='any year now')
    if not tall(l): # a music player with its earphones
        X=-5.72; p=box(.62,.12,1.05,X,.75,0,white,.09,.03,8); p.rotation_euler=(math.radians(-10),0,math.radians(8)); 
        def on(o,dx,dz,dy): o.parent=p; o.location=(dx,-.06-dy,dz-.0)
        s=slab(.48,.5,-.004,.004,0,0,.03,mat('scr','#5c3b26',.15,emit='#e8731c',strength=.6,coat=1),.002); on(s,0,.18,.002)
        for i in range(3): on(lathe([(.055,0),(.055,.012),(.001,.014)],0,0,0,chrome,32),-.16+.16*i,-.3,.0)
        pts=[(X+.0,.85,1.0)]+[(X+.1+.42*math.sin(t*.9)*(.4+t*.13),.35-.28*math.cos(t*1.25),.03) for t in [i*.12 for i in range(0,44)]]; tube(pts[1:],.018,white); e=pts[-1]; ball(.075,e[0],e[1],.075,white); ball(.075,e[0]+.2,e[1]-.12,.075,white)
        lathe([(.3,0),(.34,.04),(.36,.62),(.33,.64),(.3,.6),(.001,.58)],5.75,.8,0,white,96,axis='Z'); rnd=random.Random(3)
        for i in range(60): a=rnd.uniform(0,6.28); q=rnd.uniform(.02,.27); h=rnd.uniform(.35,.8); tube([(5.75+math.cos(a)*q,.8+math.sin(a)*q,.58),(5.75+math.cos(a)*q*1.35,.8+math.sin(a)*q*1.35,.58+h)],.014,mat('gr%d'%i,rnd.choice(('#4f8f2a','#6fae38','#3f7a22')),.6),res=2)
    frieze(l,mat('fr','#5c3b26',.6),None); room(paper('w','p00.png',4.4),textured('sh','black_walnut_veneer_01',4,rough=.12,coat=.8,axis='XY',gain=.45),textured('sh2','black_walnut_veneer_01',4,rough=.15,coat=.8,axis='XZ',gain=.45),thick=.36,light='#ffffff',key=1500)
def d10(l):
    W=wide(l,9.3); fab=textured('fabric','jersey_melange',1.5,rough=.95,bump=1.5,box=True,gain=1.0,sat=.3,sheen=.3); oak=textured('oak','oak_veneer_01',3,rough=.55,box=True); cop=mat('copper','#c9764a',.22,1); dark=mat('dark','#1a1c1f',.6); black=mat('matt','#202225',.55); 
    o=body(l,fab,r=rad(l,.7),bevel=.16,depth=2.0,seg=10,w=W-.0); slab(W+.02,.15,-.02,2.02,0,.125,.07,oak,.03); dialhole(o,l,.03,.2); window(l,cop,glowing(l,'#34383d','#1b1e22',.8,2,base=.3),t=.03,r=.2,out=.02,deep=.07,bevel=.01); keyhole(o,l,dark,.1,.02)
    keys(l,black,depth=.05,r=.1,bevel=.02,gap=.02)
    def k(x,z,r): lathe([(r*1.04,-.01),(r*1.04,.03),(r*1.0,.04)],x,0,z,cop,128); lathe([(r*.98,0),(r*.98,.2),(r*.95,.235),(.001,.235)],x,-.01,z,oak,160)
    knobs(l,k); feet(l,dark)
    x,z,h=l['title']; y=WALL-.32; X,Z,q=seen(x,z,y); bw=(4.3 if not tall(l) else 3.9)*q; bh=.66*q; slab(bw,bh,y,WALL,X,Z,.05,mat('box','#f4f4f2',.5),.02); slab(bw-.1,bh-.1,y-.012,y+.01,X,Z,.03,mat('lit','#fffaf0',.5,emit='#fff1d8',strength=2.6),0); [slab(bw-.1,.018,y-.03,y-.01,X,Z+s*bh*.36,.001,mat('rail%d'%s,'#d9d9d6',.4),0) for s in (-1,1)]; text('ANY YEAR NOW','RadioCanada-C700.ttf',.6*q,X,y-.03,Z,mat('let','#17181a',.5),.004,.001,space=1.16)
    if not tall(l): # a succulent in concrete
        X=-5.75; con=mat('con','#a5a49f',.9); lathe([(.33,0),(.4,.02),(.44,.52),(.38,.52),(.36,.44),(.001,.42)],X,.75,0,con,8,axis='Z',smooth=20); g=[mat('su%d'%i,c,.5,sss=.2,sss_col=(.4,1,.4)) for i,c in enumerate(('#6f9a83','#83ad94','#94bca2'))]
        for i in range(38): a=i*2.39996; t=i/38; q=.4*(1-t)**.8+.02; b=ball(.15*(1-t*.55),X+math.cos(a)*q,.75+math.sin(a)*q,.5+.34*t**.8,g[i%3],1.25,.62,.3); b.rotation_euler=(0,-math.radians(20+62*t),a)
        for i,(r_,h_) in enumerate(((.2,.9),(.15,.62))): lathe([(r_,0),(r_,h_),(r_*.9,h_+.01),(.001,h_-.03)],5.6+i*.5,.8+i*.1,0,mat('cn%d'%i,('#e9e4d8','#c9764a')[i],.55,sss=.2),64,axis='Z')
    room(textured('w','painted_plaster_wall',6,tint='#1f4550',tint_mix=1,rough=.85,bump=.2,gain=.9),textured('sh','oak_veneer_01',4,rough=.55,axis='XY'),textured('sh2','oak_veneer_01',4,rough=.6,axis='XZ'),thick=.36,light='#fff0dc',key=1500)
def d20(l):
    W=wide(l,9.4); sage=mat('sage','#a9bd8f',.45,coat=.05); red=mat('tomato','#dd4a2c',.4,coat=.15); cream=mat('cream','#f6eeda',.45); dark=mat('dark','#2a2320',.7); lil=mat('lilac','#b9a6dd',.42,coat=.1)
    r=rad(l,.42); H=l['H']; o=body(l,sage,r=r,bevel=.1,depth=2.0,seg=8,w=W); dialhole(o,l,.07,.3); window(l,cream,glowing(l,'#fff4dc','#f3dcb0',.95,2,base=.6),t=.07,r=.3,out=.05,deep=.13,bevel=.035); keyhole(o,l,dark,.2,.03); sx,sz,sw,sh=l['spk']
    vx,vz,vr=l['vol']; tx,tz,tr=l['tune']; n=int(round(sw/.34)); m=int(round(sh/.3)) # a field of round holes, larger in the middle
    for i in range(n):
        for j in range(m):
            a=sx-sw/2+sw*(i+.5)/n; b=sz-sh/2+sh*(j+.5)/m; q=.062+.062*math.cos((a-sx)/sw*math.pi*.9)*math.cos((b-sz)/sh*math.pi*.7)
            if tall(l) and (a<vx+.3 or a>tx-.3 or (a-vx)**2+(b-vz)**2<(vr+.2)**2 or (a-tx)**2+(b-tz)**2<(tr+.2)**2): continue
            lathe([(q+.02,-.004),(q+.02,.006),(q,.004),(q*.98,-.05)],a,0,b,sage,32); lathe([(q,-.0),(q,.0055),(.001,.0055)],a,0,b,dark,32)
    keys(l,cream,depth=.12,r=.18,bevel=.05,gap=.05,each=[red,cream,cream,cream,cream])
    def k(x,z,r): lathe([(r*1.08,-.02),(r*1.08,.03),(r*1.02,.05)],x,0,z,cream,128); lathe([(r,0),(r*.99,.3,.11),(r*.94,.37,.11),(r*.82,.41),(.001,.42)],x,-.02,z,red if r>.6 else lil,360,teeth=18,smooth=30)
    knobs(l,k); [ball(.17,s*(W/2-1.1),yy,.08,red,1,1,.8) for s in (-1,1) for yy in (.4,1.7)]
    title(l,'Chango-Regular.ttf',red,.86,.07,.03)
    X,Z,q=seen(0,0,WALL-.01); aw=(11.6 if not tall(l) else 5.0); slab(aw*q,9,WALL-.012,WALL,0,(4.62 if not tall(l) else 5.72)*1.0-4.5+(.24 if not tall(l) else .42),[2.2,2.2,.01,.01],textured('arch','painted_plaster_wall',5,tint='#f0c4ae',tint_mix=1,rough=.9,bump=.3),0,n=40)
    if not tall(l): # a candle of bubbles
        X=-5.8; wax=mat('wax','#f7e3c8',.5,sss=.4,sss_col=(1,.7,.4)); [ball(.185,X+(i-1)*.27,.7+(j-1)*.27,.17+k_*.27,wax,seg=32) for i in range(3) for j in range(3) for k_ in range(3)]; tube([(X,.7,.85),(X+.01,.7,1.02)],.012,dark)
        lathe([(.34,0),(.36,.03),(.2,.34),(.19,.4),(.42,.78),(.44,1.08),(.4,1.08),(.38,.8),(.001,.5)],5.85,.8,0,mat('vs','#3b63c4',.3,coat=.5),96,axis='Z')
    room(textured('w','painted_plaster_wall',5,tint='#dd9a80',tint_mix=1,rough=.9,bump=.35),picture('terr',PAT+'terrazzo.png',2.6,2.6,.3,'XY',coat=.4,repeat=True),picture('terr2',PAT+'terrazzo.png',2.6,2.6,.3,'XZ',coat=.4,repeat=True),thick=.36,light='#fff3e4',key=1500)
ALL={k[1:]:v for k,v in globals().items() if k[0]=='d' and k[1:].isdigit() and len(k)==3}
def places(l):
    """where things are in the finished picture, as shares of its width and height"""
    vw,vh=l['view']; f=l['floor']; P=lambda x,z:(round((x+vw/2)/vw,5),round((f+vh-z)/vh,5)); out={}
    for n in ('dial','keys'): x,z,w,h=l[n]; a=P(x-w/2,z+h/2); out[n]=[*a,round(w/vw,5),round(h/vh,5)]
    for n in ('vol','tune'): x,z,r=l[n]; k=23/(23-.4); out[n]=[*P(x*k,3.1+(z-3.1)*k),round(r*k/vw,5)]
    return out
if __name__=='__main__':
    a=sys.argv[sys.argv.index('--')+1:]; dec,lay,scale,samples,out=a[0],a[1],float(a[2]),int(a[3]),a[4]; reset(); l=L[lay]; ALL[dec](l); view(l); s=bpy.context.scene; s.render.resolution_percentage=int(scale*100); json.dump({k:places(v) for k,v in L.items()},open(os.path.dirname(out)+'/places.json','w')); render(out,samples,gpu=sys.platform=='darwin',exposure=float(a[5]) if len(a)>5 else .78,look='AgX - High Contrast'); print('DONE',dec,lay)
