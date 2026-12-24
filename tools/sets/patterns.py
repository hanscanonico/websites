# wallpapers and shelf tops, drawn as repeating tiles
import math, random, subprocess, os
D=os.path.dirname(os.path.abspath(__file__))+'/pat/'
def svg(name,w,h,body,bg,px=2048):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>'; open(D+name+'.svg','w').write(s); print(name,w,h)
def wrap(items,w,h,draw):
    """draw each thing also over the edges, so that the tile repeats"""
    out=''
    for it in items:
        for dx in (-w,0,w):
            for dy in (-h,0,h): out+=f'<g transform="translate({it[0]+dx:.1f} {it[1]+dy:.1f})">{draw(*it[2:])}</g>'
    return out
# thirties: gold fans on deep green
def fan(r,c,g):
    o=f'<path d="M{-r} 0A{r} {r} 0 0 1 {r} 0A{r} {r} 0 0 1 0 {r}A{r} {r} 0 0 1 {-r} 0Z" fill="{g}" stroke="{c}" stroke-width="5"/>'
    for k in (.8,.6,.4,.2): o+=f'<path d="M{-r*k:.1f} 0A{r*k:.1f} {r*k:.1f} 0 0 1 {r*k:.1f} 0" fill="none" stroke="{c}" stroke-width="{3.2 if k!=.4 else 7}"/>'
    for i in range(1,8): a=math.pi*i/8; o+=f'<path d="M{-math.cos(a)*r*.2:.1f} {-math.sin(a)*r*.2:.1f}L{-math.cos(a)*r*.8:.1f} {-math.sin(a)*r*.8:.1f}" stroke="{c}" stroke-width="2.4"/>'
    return o
R=100; b=''
for row in range(0,7):
    for col in range(-1,4): x=col*2*R+(R if row%2 else 0); y=row*R; b+=f'<g transform="translate({x} {y})">{fan(R,"#b8924a","#0f3b3a" if row%2 else "#114340")}</g>'
svg('p30',400,400,f'<g>{b}</g>','#0f3b3a')
# forties: a small sprig on eau-de-nil
def rose(c,d,s=1): return f'<g transform="scale({s})"><circle r="15" fill="{c}"/><path d="M-9 -3a9 9 0 0 1 18 0a7 7 0 0 1 -13 3a5 5 0 0 1 8 -5" fill="none" stroke="{d}" stroke-width="3"/><path d="M-13 6a15 12 0 0 0 26 0" fill="none" stroke="{d}" stroke-width="2.6"/></g>'
def leaf(a,l=26,c='#5f7f68'): return f'<path transform="rotate({a})" d="M0 0Q{l*.5} {-l*.42} {l} 0Q{l*.5} {l*.42} 0 0Z" fill="{c}"/>'
def sprig(t):
    o=f'<g transform="rotate({t})"><path d="M0 46Q-8 10 0 0M0 24Q18 14 30 -8M0 34Q-20 22 -30 4" fill="none" stroke="#5f7f68" stroke-width="3"/>'
    for x,y,a in ((4,14,-20),(-4,22,200),(16,16,60),(-16,28,130),(0,44,75),(28,2,-75),(-28,14,-110)): o+=f'<g transform="translate({x} {y})">{leaf(a)}</g>'
    return o+rose('#c98d86','#9a5a57')+f'<g transform="translate(30 -10)">{rose("#d6a49b","#a96a64",.72)}</g><g transform="translate(-30 2)">{rose("#d9b7a4","#ad7a68",.6)}</g></g>'
P=[(80,80,-12),(240,240,14),(80,240+0,170) if False else (240,80,166),(80,240,188)]
svg('p40',320,320,wrap([(80,70,-10),(240,230,12)],320,320,sprig)+wrap([(240,70),(80,230)],320,320,lambda:'<circle r="4" fill="#c98d86"/>'+''.join(f'<g transform="rotate({a})"><g transform="translate(9 0)">{leaf(0,13,"#7f9a83")}</g></g>' for a in (0,90,180,270))),'#b9cbb0')
# fifties: stars, boomerangs and balls on wires
random.seed(5)
def star(r,c): 
    o=''
    for i in range(8): a=math.pi*i/4; q=r if i%2==0 else r*.62; o+=f'<path d="M{math.cos(a+.8)*r*.09:.1f} {math.sin(a+.8)*r*.09:.1f}L{math.cos(a)*q:.1f} {math.sin(a)*q:.1f}L{math.cos(a-.8)*r*.09:.1f} {math.sin(a-.8)*r*.09:.1f}Z" fill="{c}"/>'
    return o
def boom(a,c,s=1): return f'<path transform="rotate({a}) scale({s})" d="M-62 26C-50 -30 -10 -52 44 -46C66 -43 66 -24 46 -20C8 -14 -14 2 -26 34C-34 54 -66 50 -62 26Z" fill="{c}"/>'
def balls(a,c): return f'<g transform="rotate({a})">'+''.join(f'<path d="M0 0L{math.cos(t)*46:.1f} {math.sin(t)*46:.1f}" stroke="#3a3330" stroke-width="3"/><circle cx="{math.cos(t)*46:.1f}" cy="{math.sin(t)*46:.1f}" r="8.5" fill="{q}"/>' for t,q in zip([k*math.pi*2/5 for k in range(5)],[c,'#3a3330',c,'#2f9c93','#3a3330']))+'<circle r="6" fill="#3a3330"/></g>'
def any50(k,*a): return {'s':star,'b':boom,'o':balls}[k](*a)
svg('p50',640,640,wrap([(110,120,'b',10,'#e8795f'),(390,90,'s',52,'#3a3330'),(560,230,'b',150,'#58b3a8',.9),(250,280,'o',12,'#e8795f'),(90,400,'s',44,'#c79a3b'),(420,420,'b',-70,'#3a3330',.72),(250,540,'b',60,'#58b3a8',.8),(570,560,'o',40,'#c79a3b'),(110,590,'s',30,'#3a3330'),(400,250,'s',24,'#e8795f')],640,640,any50),'#f3dfa2')
# seventies: rounded squares, one in the other
def sq(cs):
    o=''
    for i,c in enumerate(cs): s=190-i*34; o+=f'<rect x="{-s/2}" y="{-s/2}" width="{s}" height="{s}" rx="{s*.34}" fill="{c}"/>'
    return o
A=['#5a2a14','#d9801f','#f0c56a','#8c3d17','#f4e2b8']; B=['#8c3d17','#f0c56a','#5a2a14','#d9801f','#f4e2b8']
svg('p70',400,400,wrap([(100,100,A),(300,300,A),(300,100,B),(100,300,B)],400,400,sq),'#e39a2c')
# eighties: Milan, 1981
random.seed(81)
def mem(k,a=0,c='#111',s=1):
    d={'z':f'<path d="M-46 12l20 -26l18 26l20 -26l18 26l18 -26" fill="none" stroke="{c}" stroke-width="9"/>','t':f'<path d="M-30 24L0 -30L32 22Z" fill="{c}"/>','c':f'<circle r="24" fill="none" stroke="{c}" stroke-width="10"/>','q':f'<path d="M-44 0q11 -26 22 0t22 0t22 0t22 0" fill="none" stroke="{c}" stroke-width="8" stroke-linecap="round"/>','h':f'<path d="M-28 0A28 28 0 0 1 28 0Z" fill="{c}"/>','d':''.join(f'<circle cx="{x*13-26}" cy="{y*13-20}" r="3.6" fill="{c}"/>' for x in range(5) for y in range(4)),'l':''.join(f'<path d="M-26 {y*10-20}h52" stroke="{c}" stroke-width="4.5"/>' for y in range(5)),'r':f'<rect x="-22" y="-22" width="44" height="44" fill="{c}"/>'}[k]
    return f'<g transform="rotate({a}) scale({s})">{d}</g>'
K='#1b1a1d'; T='#1fa39a'; Y='#f6cf2f'; V='#4b57c9'; W='#fff7ef'
svg('p80',720,720,wrap([(90,80,'z',20,K),(260,130,'t',12,Y),(430,70,'d',0,K),(610,120,'c',0,T),(150,240,'c',0,V),(330,270,'q',-24,T),(520,260,'h',30,K),(660,300,'l',35,W),(70,400,'l',-30,K),(230,410,'r',18,T),(400,420,'z',-40,V),(570,430,'t',200,Y),(120,560,'q',14,W),(290,590,'d',30,K),(450,580,'c',0,Y),(630,590,'z',70,K),(20,690,'h',200,T),(360,690,'t',60,K),(540,700,'q',0,V)],720,720,mem),'#f3a6b4')
# two-thousands: rings on lime
random.seed(4); it=[]
for x,y,r in ((120,130,110),(400,90,70),(640,170,130),(300,330,150),(560,430,90),(90,480,95),(760,560,120),(420,640,130),(170,720,80),(650,760,60),(780,340,50)): it.append((x,y,r))
def ring(r): return f'<circle r="{r}" fill="#a3c93a"/><circle r="{r*.74:.1f}" fill="#7da322"/><circle r="{r*.52:.1f}" fill="#b9da52"/><circle r="{r*.24:.1f}" fill="#5c3b26"/>'
svg('p00',800,800,wrap(it,800,800,ring),'#8db62b')
# now: terrazzo for the shelf
random.seed(20); chips=[]; cs=['#c8694a','#2f5d62','#e7b7a2','#d9a441','#8a8178','#f6efe4','#474341']
for _ in range(230):
    s=random.choice([9,12,15,20,28]); n=random.randint(5,7); pts=[(math.cos(2*math.pi*i/n+random.random()*.5)*s*random.uniform(.6,1.1),math.sin(2*math.pi*i/n+random.random()*.5)*s*random.uniform(.5,1)) for i in range(n)]; chips.append((random.uniform(0,900),random.uniform(0,900),' '.join(f'{x:.1f},{y:.1f}' for x,y in pts),random.choice(cs)))
svg('terrazzo',900,900,wrap(chips,900,900,lambda p,c:f'<polygon points="{p}" fill="{c}"/>'),'#e9e2d6')
svg('grid',400,400,'<path d="M0 0H400V400H0Z" fill="none" stroke="#17161a" stroke-width="13"/>','#fbfbf8')
