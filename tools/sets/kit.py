# parts to build radios from: rounded bodies, knobs, cloth, perforated plates, keys, letters; and the room they stand in
import bpy, bmesh, math, json, os, random
from mathutils import Vector, Matrix
A=os.path.dirname(os.path.abspath(__file__))+'/'; TEX=A+'tex/'
def srgb(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in c)+(1,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.world=bpy.data.worlds.new('w'); s.world.use_nodes=True; return s
def link(o): bpy.context.scene.collection.objects.link(o); return o
# ---- materials
def mat(name,color='#888888',rough=.5,metal=0,coat=0,coat_rough=.04,sss=0,sss_col=None,emit=None,strength=0,spec=.5,trans=0,ior=1.5,sheen=0,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF'] if 'Principled BSDF' in m.node_tree.nodes else next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); i=b.inputs
    i['Base Color'].default_value=srgb(color); i['Roughness'].default_value=rough; i['Metallic'].default_value=metal; i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=coat_rough; i['Specular IOR Level'].default_value=spec; i['IOR'].default_value=ior; i['Transmission Weight'].default_value=trans; i['Sheen Weight'].default_value=sheen; i['Alpha'].default_value=alpha
    if sss: i['Subsurface Weight'].default_value=sss; i['Subsurface Radius'].default_value=sss_col or (1,.45,.2); i['Subsurface Scale'].default_value=.25
    if emit: i['Emission Color'].default_value=srgb(emit); i['Emission Strength'].default_value=strength
    m['bsdf']=b.name; return m
def bsdf(m): return m.node_tree.nodes[m['bsdf']]
def brushed(name,color='#c9c6c0',rough=.32):
    m=mat(name,color,rough,1); t=m.node_tree.nodes.new('ShaderNodeTangent'); t.direction_type='RADIAL'; t.axis='Y'; b=bsdf(m); b.inputs['Anisotropic'].default_value=.85; m.node_tree.links.new(t.outputs[0],b.inputs['Tangent']); return m
def textured(name,tex,scale=1,tint=None,tint_mix=.0,rough=None,bump=1,rot=0,coat=0,coat_rough=.05,metal=0,gain=1,sat=1,offset=(0,0),axis='XZ',sheen=0,box=False):
    """a photographed material laid over the front (XZ), the top (XY) or by box; scale: units that one picture covers"""
    m=mat(name,rough=.5,coat=coat,coat_rough=coat_rough,metal=metal,sheen=sheen); nt=m.node_tree; N=nt.nodes; L=nt.links; b=bsdf(m); co=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); L.new(co.outputs['Object'],mp.inputs['Vector']); mp.inputs['Scale'].default_value=(1/scale,)*3; mp.inputs['Location'].default_value=(offset[0],0,offset[1]) if axis=='XZ' else (offset[0],offset[1],0)
    vec=mp.outputs['Vector']
    if not box:
        sep=N.new('ShaderNodeSeparateXYZ'); L.new(vec,sep.inputs[0]); com=N.new('ShaderNodeCombineXYZ'); a,c={'XZ':('X','Z'),'XY':('X','Y'),'ZX':('Z','X'),'YX':('Y','X')}[axis]; L.new(sep.outputs[a],com.inputs['X']); L.new(sep.outputs[c],com.inputs['Y']); vec=com.outputs[0]
    def img(kind,data):
        p=f'{TEX}{tex}_{kind}.jpg'; t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(p,check_existing=True); t.image.colorspace_settings.name='Non-Color' if data else 'sRGB'; t.interpolation='Cubic'
        if box: t.projection='BOX'; t.projection_blend=.2
        L.new(vec,t.inputs['Vector']); return t
    d=img('diff',False); col=d.outputs['Color']; hs=N.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=sat; hs.inputs['Value'].default_value=gain; L.new(col,hs.inputs['Color']); col=hs.outputs['Color']
    if tint:
        mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs['Factor'].default_value=1; bw=N.new('ShaderNodeRGBToBW'); L.new(col,bw.inputs[0]); cr=N.new('ShaderNodeMix'); cr.data_type='RGBA'; cr.inputs['Factor'].default_value=tint_mix; L.new(col,cr.inputs[6]); L.new(bw.outputs[0],cr.inputs[7]); L.new(cr.outputs[2],mx.inputs[6]); mx.inputs[7].default_value=tuple(v*1.9 for v in srgb(tint)[:3])+(1,); col=mx.outputs[2]
    L.new(col,b.inputs['Base Color'])
    if rough is None: L.new(img('rough',True).outputs['Color'],b.inputs['Roughness'])
    else: b.inputs['Roughness'].default_value=rough
    if bump: nm=N.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value=bump; bm=N.new('ShaderNodeBump'); bw=N.new('ShaderNodeRGBToBW'); L.new(d.outputs['Color'],bw.inputs[0]); L.new(bw.outputs[0],bm.inputs['Height']); bm.inputs['Strength'].default_value=min(1,.35*bump); bm.inputs['Distance'].default_value=.02*scale/3; L.new(bm.outputs[0],b.inputs['Normal'])
    return m
def picture(name,path,w,h,rough=.6,axis='XZ',coat=0,center=(0,0),bump=0,repeat=False,emit=0):
    """a drawn picture, w by h units, centred"""
    m=mat(name,rough=rough,coat=coat); nt=m.node_tree; N=nt.nodes; L=nt.links; b=bsdf(m); co=N.new('ShaderNodeTexCoord'); sep=N.new('ShaderNodeSeparateXYZ'); L.new(co.outputs['Object'],sep.inputs[0]); com=N.new('ShaderNodeCombineXYZ'); a,c=('X','Z') if axis=='XZ' else ('X','Y'); mp=N.new('ShaderNodeMapping'); L.new(sep.outputs[a],com.inputs['X']); L.new(sep.outputs[c],com.inputs['Y']); L.new(com.outputs[0],mp.inputs['Vector']); mp.inputs['Scale'].default_value=(1/w,1/h,1); mp.inputs['Location'].default_value=(.5-center[0]/w,.5-center[1]/h,0)
    t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path,check_existing=True); t.interpolation='Cubic'; t.extension='REPEAT' if repeat else 'EXTEND'; L.new(mp.outputs[0],t.inputs['Vector']); L.new(t.outputs['Color'],b.inputs['Base Color'])
    if emit: L.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    return m
# ---- shapes
def finish(o,m=None,bevel=0,seg=4,smooth=True,angle=35):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if bevel: b=o.modifiers.new('bevel','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(angle); b.harden_normals=True; b.use_clamp_overlap=True
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
        if not bevel:
            try:
                bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_auto_smooth(angle=math.radians(angle)); o.select_set(False)
            except Exception: pass
    return o
def rounded(w,h,r,n=10):
    """corners of a rounded rectangle in XZ; r may be one number or four: top right, top left, bottom left, bottom right"""
    R=[r]*4 if not isinstance(r,(tuple,list)) else r; P=[]
    for (sx,sz,a0),q in zip([(1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)],R):
        q=max(q,1e-4); cx,cz=sx*(w/2-q),sz*(h/2-q); k=n if q>.01 else 0
        for i in range(k+1): a=math.radians(a0+(90*i/k if k else 45)); P.append((cx+q*math.cos(a),cz+q*math.sin(a)) if k else (sx*w/2,sz*h/2))
    return P
def prism(P,y0,y1,x=0,z=0,name='part'):
    bm=bmesh.new(); f=[bm.verts.new((x+p[0],y0,z+p[1])) for p in P]; b=[bm.verts.new((x+p[0],y1,z+p[1])) for p in P]; n=len(P); bm.faces.new(f); bm.faces.new(b[::-1])
    for i in range(n): bm.faces.new((f[(i+1)%n],f[i],b[i],b[(i+1)%n]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return link(bpy.data.objects.new(name,me))
def slab(w,h,y0,y1,x=0,z=0,r=.05,m=None,bevel=.02,seg=4,n=12,name='slab',angle=35): return finish(prism(rounded(w,h,r,n),y0,y1,x,z,name),m,bevel,seg,angle=angle)
def cut(o,c,first=True):
    c.hide_render=True; c.display_type='WIRE'; b=o.modifiers.new('cut','BOOLEAN'); b.object=c; b.operation='DIFFERENCE'; b.solver='MANIFOLD'
    if first: # before the bevel
        i=len(o.modifiers)-1; bpy.context.view_layer.objects.active=o
        while i>0 and any(q.type=='BEVEL' for q in list(o.modifiers)[:i]): bpy.ops.object.modifier_move_up(modifier=b.name); i-=1
    return o
def frame(w,h,t,y0,y1,x=0,z=0,r=.05,m=None,bevel=.01,n=10,name='frame',seg=3):
    """a rim: outer size w by h, t wide"""
    P=rounded(w,h,r,n); q=max(1e-3,(r if not isinstance(r,(tuple,list)) else min(r))-t); I=rounded(w-2*t,h-2*t,q,n if q>.01 else n) if q>.01 else rounded(w-2*t,h-2*t,.011,n); k=len(P); assert len(I)==k,(len(I),k)
    bm=bmesh.new(); V=[[bm.verts.new((x+p[0],y,z+p[1])) for p in Q] for Q,y in ((P,y0),(I,y0),(I,y1),(P,y1))]
    for i in range(k):
        j=(i+1)%k
        for a,b in ((0,1),(1,2),(2,3),(3,0)): bm.faces.new((V[a][i],V[a][j],V[b][j],V[b][i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return finish(link(bpy.data.objects.new(name,me)),m,bevel,seg)
def lathe(profile,x,y,z,m=None,n=96,grip=0,teeth=48,name='turned',smooth=30,axis='Y',cap=True):
    """turn a profile [(radius, depth towards the viewer)] round the Y axis"""
    bm=bmesh.new(); rings=[]
    for r,d,*g in profile:
        g=g[0] if g else 0; ring=[]
        for i in range(n):
            a=2*math.pi*i/n; q=r*(1-g*(.5+.5*math.cos(a*teeth))) if g else r; ring.append(bm.verts.new((q*math.cos(a),-d,q*math.sin(a))))
        rings.append(ring)
    for a,b in zip(rings,rings[1:]):
        for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    if cap: bm.faces.new(rings[-1]); bm.faces.new(rings[0][::-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new(name,me)); o.location=(x,y,z)
    if axis=='Z': o.rotation_euler=(math.radians(-90),0,0)
    return finish(o,m,0,angle=smooth)
def tube(points,r,m=None,cyclic=False,name='tube',res=8):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=res; s=c.splines.new('POLY'); s.points.add(len(points)-1)
    for p,q in zip(s.points,points): p.co=(*q,1)
    s.use_cyclic_u=cyclic; o=link(bpy.data.objects.new(name,c))
    if m: c.materials.append(m)
    return o
def text(s,font,size,x,y,z,m=None,depth=.012,bevel=.004,align='CENTER',space=1,name='text',shear=0):
    c=bpy.data.curves.new(name,'FONT'); c.body=s; c.font=bpy.data.fonts.load(A+'fonts/'+font); c.size=size; c.extrude=depth; c.bevel_depth=bevel; c.bevel_resolution=2; c.align_x=align; c.align_y='CENTER'; c.space_character=space; c.shear=shear; o=link(bpy.data.objects.new(name,c)); o.location=(x,y,z); o.rotation_euler=(math.radians(90),0,0)
    if m: c.materials.append(m)
    return o
def perforated(w,h,y,x,z,pitch,hole,m,depth=.05,mask=None,hexa=False,n=24,name='plate',square=False):
    """a plate with real holes; mask(x,z) says where they are, in units from the middle of the plate"""
    bm=bmesh.new(); nx=int(w/pitch); nz=int(h/(pitch*(.866 if hexa else 1))); px=pitch; pz=pitch*(.866 if hexa else 1); x0=-nx*px/2; z0=-nz*pz/2
    for j in range(nz):
        for i in range(nx):
            cx=x0+(i+.5)*px; cz=z0+(j+.5)*pz; sh=(px/2 if hexa and j%2 else 0); hx=cx+sh
            C=[(cx-px/2+sh,cz-pz/2),(cx+px/2+sh,cz-pz/2),(cx+px/2+sh,cz+pz/2),(cx-px/2+sh,cz+pz/2)]; q=[bm.verts.new((a,0,b)) for a,b in C]
            if mask and not mask(hx,cz): bm.faces.new(q); continue
            k=4 if square else n; ring=[]; back=[]
            for t in range(n):
                a=2*math.pi*t/n-math.pi # n is a multiple of 8, so there is a point below each corner and in the middle of each side
                if square: c,s=math.cos(a),math.sin(a); f=1/max(abs(c),abs(s)); dx,dz=c*f*hole*.5,s*f*hole*.5
                else: dx,dz=math.cos(a)*hole*.5,math.sin(a)*hole*.5
                ring.append(bm.verts.new((hx+dx,0,cz+dz))); back.append(bm.verts.new((hx+dx,depth,cz+dz)))
            # four fans from the corners to the ring
            for t in range(n):
                u=(t+1)%n; a=q[t*4//n]; bm.faces.new((a,ring[u],ring[t])); bm.faces.new((ring[t],ring[u],back[u],back[t]))
            for c in range(4): bm.faces.new((q[c],q[(c+1)%4],ring[(c+1)*n//4%n]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new(name,me)); o.location=(x,y,z); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=False
    return o
# ---- the room: same place, same light, other walls
WALL=3.3; EDGE=-1.35
def room(wall,shelf,shelf_edge=None,thick=.42,light='#fff1dd',key=1100,fill=260,hdri='brown_photostudio_02',hdri_s=.32,hdri_rot=200,skirt=None):
    s=bpy.context.scene; w=slab(30,16,WALL,WALL+.2,0,4,.001,wall,0,name='wall'); t=slab(30,thick,EDGE,WALL+.1,0,-thick/2,.001,shelf,.035,5,name='shelf')
    if shelf_edge: slab(30,thick-.05,EDGE-.02,EDGE+.02,0,-thick/2,.001,shelf_edge,.01,name='edge')
    nt=s.world.node_tree; N=nt.nodes; L=nt.links; bg=next(n for n in N if n.type=='BACKGROUND'); e=N.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(TEX+hdri+'.hdr'); mp=N.new('ShaderNodeMapping'); co=N.new('ShaderNodeTexCoord'); L.new(co.outputs['Generated'],mp.inputs['Vector']); mp.inputs['Rotation'].default_value=(0,0,math.radians(hdri_rot)); L.new(mp.outputs[0],e.inputs[0]); L.new(e.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=hdri_s
    def area(name,loc,to,size,power,col,sy=None):
        l=bpy.data.lights.new(name,'AREA'); l.energy=power; l.size=size; l.color=srgb(col)[:3]
        if sy: l.shape='RECTANGLE'; l.size_y=sy
        o=link(bpy.data.objects.new(name,l)); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
    area('key',(-8.5,-7.5,9.5),(0,.5,1.2),4.2,key,light); area('fill',(10,-10,4),(0,0,1.5),7,fill,'#dbe6ff'); area('top',(1,1.4,9),(0,1,1),5,150,light)
def camera(w=1200,h=675,shift=0):
    s=bpy.context.scene; c=bpy.data.cameras.new('cam'); o=link(bpy.data.objects.new('cam',c)); o.location=(0,-23,3.1); o.rotation_euler=(math.radians(90),0,0); c.sensor_width=36; c.lens=23*36/9.7; c.shift_y=(1.97-3.1)/9.7; s.camera=o; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; return o
def render(path,samples=64,gpu=True,look='AgX - Medium High Contrast',exposure=0):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.samples=samples; c.use_denoising=True; c.use_adaptive_sampling=True; c.adaptive_threshold=.015; c.max_bounces=8; c.sample_clamp_indirect=6; c.caustics_reflective=False; c.caustics_refractive=False
    if gpu:
        p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.get_devices()
        for d in p.devices: d.use=d.type=='METAL'
        c.device='GPU'
    else: c.device='CPU'
    s.view_settings.view_transform='AgX'
    try: s.view_settings.look=look
    except Exception as e: print('look',e)
    s.view_settings.exposure=exposure; s.render.image_settings.file_format='PNG'; s.render.filepath=path; bpy.ops.render.render(write_still=True)
def where(points):
    from bpy_extras.object_utils import world_to_camera_view as w2c
    s=bpy.context.scene; return [[round(v.x,4),round(1-v.y,4)] for v in (w2c(s,s.camera,Vector(p)) for p in points)]
