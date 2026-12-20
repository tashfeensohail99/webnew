"""Draws the New Year artwork in public/offer. Run: python scripts/build-offer-art.py public/offer

All of it is original vector work: no stock art, and nobody real is shown.
"""
import math, random, sys
OUT = sys.argv[1]
random.seed(27)
R = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')

MAPLE = "M0-20l-3.2 6c-.4.7-1 .6-1.7.3l-2.4-1.3 1.8 9.3c.4 1.7-.8 1.7-1.4 1l-4.1-4.6-.7 2.3c-.1.3-.4.6-.9.5l-5.2-1.1 1.4 5c.3 1 .5 1.5-.3 1.8l-1.8.9 8.9 7.3c.4.3.5.8.4 1.2l-.8 2.6 8.6-1c.6 0 .9.2.9.8L-1 20h2l-.5-9.7c0-.6.3-.8.9-.8l8.6 1-.8-2.6c-.1-.4 0-.9.4-1.2l8.9-7.3-1.8-.9c-.8-.3-.6-.8-.3-1.8l1.4-5-5.2 1.1c-.5.1-.8-.2-.9-.5l-.7-2.3-4.1 4.6c-.6.7-1.8.7-1.4-1l1.8-9.3-2.4 1.3c-.7.3-1.3.4-1.7-.3z"
PLANE = "M12 0c0 .9-1 1.4-2.2 1.4H4.6L-1.4 9h-2.4l2.7-7.6h-5.2L-8.6 4.4h-1.9L-9.2 0l-1.3-4.4h1.9l2.3 3h5.2L-3.8-9h2.4l6 7.6h5.2C11-1.4 12-.9 12 0z"

DEFS = '''
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1838"/><stop offset=".34" stop-color="#2c2f6b"/><stop offset=".6" stop-color="#85508a"/><stop offset=".8" stop-color="#ee9277"/><stop offset="1" stop-color="#ffd694"/></linearGradient>
<radialGradient id="sun"><stop offset="0" stop-color="#fff3cf"/><stop offset=".25" stop-color="#ffdf9c" stop-opacity=".85"/><stop offset="1" stop-color="#ffb877" stop-opacity="0"/></radialGradient>
<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f4d8c"/><stop offset="1" stop-color="#c37a88"/></linearGradient>
<linearGradient id="city" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2b62"/><stop offset="1" stop-color="#5d4079"/></linearGradient>
<linearGradient id="snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6ec"/><stop offset=".5" stop-color="#e9ddf1"/><stop offset="1" stop-color="#b9b4de"/></linearGradient>
<linearGradient id="snow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfc4"/><stop offset="1" stop-color="#b79cc9"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeab0"/><stop offset="1" stop-color="#d09a3c"/></linearGradient>
<linearGradient id="cn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9dcff"/><stop offset=".45" stop-color="#a794dd"/><stop offset="1" stop-color="#5a4a99"/></linearGradient>'''

# Motion runs inside the picture. It plays for about twelve seconds and then rests, because a
# moving SVG is redrawn by the processor on every frame, and most visitors are on phones. It
# never starts for people who asked their device for less movement.
STYLE = '''@media (prefers-reduced-motion:no-preference){
.fw{transform-box:fill-box;transform-origin:center;animation:fw 4.2s ease-out var(--d) 2 both,open 2s ease-out calc(var(--d) + 8.4s) 1 forwards}
.tw{animation:tw 3s ease-in-out 4}.t2{animation-delay:-1s}.t3{animation-delay:-2s}
.fall{animation:fall 12s ease-out 1 both}
.hop{animation:hop .75s cubic-bezier(.3,0,.4,1) 16 alternate}
.sway{transform-box:fill-box;transform-origin:50% 100%;animation:sway 2s ease-in-out 6 alternate}
.wave{transform-box:fill-box;transform-origin:0 100%;animation:wave 1s ease-in-out 12 alternate}
.fly{animation:fly 12s ease-out 1 both}}
@keyframes fw{0%{transform:scale(.08);opacity:0}12%{opacity:1}55%{transform:scale(1);opacity:1}85%,100%{transform:scale(1.07);opacity:0}}
@keyframes open{0%{transform:scale(.08);opacity:0}25%{opacity:1}100%{transform:none;opacity:1}}
@keyframes tw{50%{opacity:.25}}
@keyframes fall{from{transform:translateY(-110px) rotate(-70deg)}to{transform:none}}
@keyframes hop{to{transform:translateY(-12px)}}
@keyframes sway{from{transform:none}50%{transform:rotate(-2.4deg)}to{transform:rotate(1.6deg)}}
@keyframes wave{from{transform:none}to{transform:rotate(11deg)}}
@keyframes fly{from{transform:translate(-120px,34px)}to{transform:none}}'''

def firework(x, y, r, c1, c2, n=18, delay=0.0):
    a, b, dots = [], [], []
    for i in range(n):
        t = 2*math.pi*i/n
        k = r if i % 2 == 0 else r*.72
        a.append(f"M{R(math.cos(t)*k*.3)} {R(math.sin(t)*k*.3)}L{R(math.cos(t)*k*.86)} {R(math.sin(t)*k*.86)}")
        dots.append(f"M{R(math.cos(t)*k)} {R(math.sin(t)*k)}h.01")
        t2 = t + math.pi/n
        b.append(f"M{R(math.cos(t2)*r*.22)} {R(math.sin(t2)*r*.22)}L{R(math.cos(t2)*r*.5)} {R(math.sin(t2)*r*.5)}")
    w = r/30
    return (f'<g transform="translate({x} {y})"><g class="fw" style="--d:{delay}s" fill="none" stroke-linecap="round">'
            f'<path d="{"".join(a)}" stroke="{c1}" stroke-width="{R(w)}"/><path d="{"".join(b)}" stroke="{c2}" stroke-width="{R(w)}"/>'
            f'<path d="{"".join(dots)}" stroke="{c2}" stroke-width="{R(w*2.3)}"/></g></g>')

def stars(n, w, h, avoid=()):
    g = ['', '', '']
    for i in range(n):
        x, y = random.uniform(10, w-10), random.uniform(8, h)**1.0
        g[i % 3] += f"M{R(x)} {R(y)}h.01"
    return ''.join(f'<path class="tw t{i+1}" d="{d}" stroke="#fff6dc" stroke-width="{[2.2,3,3.8][i]}" stroke-linecap="round" opacity=".9"/>' for i, d in enumerate(g))

def cloud(x, y, s, o):
    return f'<path transform="translate({x} {y}) scale({s})" fill="#fff" opacity="{o}" d="M-92 20c-22 0-22-27 2-28 2-23 36-28 45-9 12-31 60-27 63 4 16-12 41-1 37 17 24-1 28 16 8 16z"/>'

def leaf(x, y, s, r, c, d):
    return f'<g transform="translate({x} {y})"><g class="fall" style="animation-duration:{d+6}s"><path transform="rotate({r}) scale({s})" d="{MAPLE}" fill="{c}"/></g></g>'

def confetti(n, x0, x1, y0, y1):
    cs = ['#ffd166', '#ef476f', '#7bdff2', '#fff', '#9be39b']
    out = []
    for i in range(n):
        x, y, a = random.uniform(x0, x1), random.uniform(y0, y1), random.uniform(0, 180)
        c = cs[i % 5]
        if i % 3: out.append(f'<rect transform="translate({R(x)} {R(y)}) rotate({R(a)})" width="9" height="4.4" rx="1.4" fill="{c}"/>')
        else: out.append(f'<circle cx="{R(x)}" cy="{R(y)}" r="3" fill="{c}"/>')
    return f'<g class="tw">{"".join(out[::2])}</g><g class="tw t2">{"".join(out[1::2])}</g>'

SKIN, SKIN2, HAIR = '#e2a77c', '#cf8f66', '#2a1b1d'

def face(r, smile=1.0, beard=False, lashes=False):
    """Happy closed eyes, a big open smile and warm cheeks. Centre of the head at 0,0."""
    k = r/20
    out = ''
    if beard:
        out += f'<path fill="{HAIR}" d="M{R(-20.2*k)} {R(-2*k)}c0 {R(15*k)} {R(8*k)} {R(25*k)} {R(20.2*k)} {R(25*k)}s{R(20.2*k)} {R(-10*k)} {R(20.2*k)} {R(-25*k)}c{R(-3*k)} {R(3*k)} {R(-4*k)} {R(7*k)} {R(-7*k)} {R(7.4*k)}q{R(-13.2*k)} {R(-5*k)} {R(-26.4*k)} 0c{R(-3*k)} {R(-.4*k)} {R(-4*k)} {R(-4.4*k)} {R(-7*k)} {R(-7.4*k)}z"/>'
    out += f'<g fill="none" stroke="{HAIR}" stroke-width="{R(2.1*k)}" stroke-linecap="round"><path d="M{R(-11*k)} {R(-1*k)}q{R(3.6*k)} {R(-5*k)} {R(7.2*k)} 0M{R(3.8*k)} {R(-1*k)}q{R(3.6*k)} {R(-5*k)} {R(7.2*k)} 0"/>'
    out += f'<path stroke-width="{R(1.7*k)}" d="M{R(-11.6*k)} {R(-8*k)}q{R(4*k)} {R(-3.4*k)} {R(7.6*k)} {R(-1*k)}M{R(4*k)} {R(-9*k)}q{R(4*k)} {R(-2.4*k)} {R(7.6*k)} {R(1*k)}"/></g>'
    out += f'<g fill="#f0706a" opacity=".5"><circle cx="{R(-12*k)}" cy="{R(4.6*k)}" r="{R(3.5*k)}"/><circle cx="{R(12*k)}" cy="{R(4.6*k)}" r="{R(3.5*k)}"/></g>'
    w = 7.4*k*smile
    out += f'<path fill="#8c2f39" d="M{R(-w)} {R(5*k)}q{R(w)} {R(2.4*k)} {R(2*w)} 0q{R(-.6*k)} {R(9.4*k)} {R(-w)} {R(9.4*k)}t{R(-w)} {R(-9.4*k)}z"/><path fill="#fff" d="M{R(-w*.86)} {R(5.5*k)}q{R(w*.86)} {R(2*k)} {R(w*1.72)} 0l{R(-1*k)} {R(2.7*k)}q{R(-w*.74)} {R(1.5*k)} {R(-w*1.48)} 0z"/>'
    return out

def family():
    g = []
    # soft shadows on the snow
    g.append('<g fill="#7d73b4" opacity=".35"><ellipse cx="0" cy="3" rx="58" ry="8"/><ellipse cx="104" cy="3" rx="48" ry="7"/><ellipse cx="-112" cy="3" rx="62" ry="8"/><ellipse cx="196" cy="4" rx="28" ry="5"/></g>')

    # --- suitcases and a teddy bear
    g.append('<g transform="translate(-142 0)">'
      '<path d="M-14-110v-20h28v20" fill="none" stroke="#8d6a2c" stroke-width="5" stroke-linejoin="round"/>'
      '<rect x="-33" y="-112" width="66" height="106" rx="11" fill="#c8323f"/><path d="M-33-96h66M-33-24h66" stroke="#9c1f30" stroke-width="3.4"/><path d="M-18-112V-6M18-112V-6" stroke="#e1606a" stroke-width="4"/>'
      f'<circle cy="-60" r="19" fill="#fff"/><path d="{MAPLE}" transform="translate(0 -60) scale(.74)" fill="#d52b1e"/>'
      '<circle cx="-21" cy="-3" r="5" fill="#33254a"/><circle cx="21" cy="-3" r="5" fill="#33254a"/></g>')
    g.append('<g transform="translate(-76 0)">'
      '<path d="M-11-74v-9h22v9" fill="none" stroke="#1c5650" stroke-width="5" stroke-linejoin="round"/>'
      '<rect x="-30" y="-75" width="60" height="71" rx="10" fill="#1f8a80"/><path d="M-30-40h60" stroke="#17685f" stroke-width="3.4"/><rect x="-8" y="-46" width="16" height="12" rx="3" fill="url(#gold)"/>'
      '<rect x="10" y="-68" width="14" height="10" rx="2" transform="rotate(8 17 -63)" fill="#01411c"/><circle cx="17.600" cy="-62.600" r="2.900" fill="#fff"/><circle cx="18.600" cy="-63.200" r="2.500" fill="#01411c"/></g>')
    g.append('<g transform="translate(-76 -78)" fill="#b87840"><circle cx="-10" cy="-38" r="6"/><circle cx="10" cy="-38" r="6"/><ellipse cy="-9" rx="15" ry="14"/><circle cy="-28" r="13.500"/><ellipse cx="-13" cy="-12" rx="5" ry="8" transform="rotate(34 -13 -12)"/><ellipse cx="13" cy="-12" rx="5" ry="8" transform="rotate(-34 13 -12)"/><ellipse cx="-9" cy="2" rx="7" ry="5"/><ellipse cx="9" cy="2" rx="7" ry="5"/><ellipse cy="-24" rx="6.500" ry="5" fill="#efcf9f"/><path d="M-5.500-31h.1M5.500-31h.1M-.1-26h.2" stroke="#2a1b1d" stroke-width="3.600" stroke-linecap="round"/><path d="M-9-15.500l9 3.500 9-3.500-2 7-7-3-7 3z" fill="#d52b1e"/></g>')

    # --- father, with the little boy on his shoulders
    # boy: body, scarf, arms (behind the father's head)
    g.append('<g class="sway">')
    g.append('<path d="M-17-286q17-11 34 0l5 52h-44z" fill="#f4a72c"/><path d="M-17-284q17 9 34 0v7q-17 10-34 0z" fill="#d52b1e"/>')
    g.append(f'<g fill="none" stroke="#f4a72c" stroke-width="13" stroke-linecap="round"><path d="M-15-277L-41-311"/><path d="M15-277L41-311"/></g><circle cx="-44" cy="-315" r="7.500" fill="{SKIN}"/>')
    # flag in his right hand
    g.append('<g transform="translate(44 -316)"><path d="M0 6V-56" stroke="#8d6a2c" stroke-width="3.400" stroke-linecap="round"/><g class="wave"><path d="M1-56q15-6 28 0t28 0v36q-15 6-28 0t-28 0z" fill="#fff"/><path d="M1-56q7-3 14-2.600v36Q8-23 1-20zM43-53.600q7-.4 14-2.400v36q-7 2.600-14 2.400z" fill="#d52b1e"/>'
             f'<path d="{MAPLE}" transform="translate(29 -38) scale(.62)" fill="#d52b1e"/></g><circle r="7.500" fill="{SKIN}"/></g>')
    g.append(f'<g transform="translate(0 -306)"><circle r="20" fill="{SKIN}"/><path d="M-20.500-1c-2-27 43-27 41 0-4-5-6-9-8-11-8 4-19 4-25 1-3 3-5 6-8 10z" fill="{HAIR}"/>{face(20,1.05)}</g></g>')
    # father's legs, shoes
    g.append('<path d="M-25-98h50l-2 92H4L0-74-4-6h-19z" fill="#2b3560"/><path d="M-27-7h23v7h-27q0-6 4-7zM4-7h23q4 1 4 7H4z" fill="#1a1f3d"/>')
    # coat
    g.append('<path d="M-37-176q4-14 22-16h30q18 2 22 16l-5 88q-32 9-64 0z" fill="#24508f"/><path d="M0-190v108" stroke="#1a3c70" stroke-width="2.600"/><path d="M-11-192L0-164l11-28z" fill="#fff"/><path d="M-3.500-178h7l2 24-5.500 7-5.500-7z" fill="#c8323f"/><path d="M-15-192l15 30-9 12-17-34zM15-192L0-162l9 12 17-34z" fill="#2f62ab"/>')
    # boy's legs over the shoulders
    g.append('<g stroke-linecap="round" fill="none"><path d="M-17-236Q-31-222-25-183M17-236Q31-222 25-183" stroke="#3f7f5b" stroke-width="15"/></g><path d="M-34-182h19v13q-12 5-21 1zM34-182H15v13q12 5 21 1z" fill="#6b3f2a"/>')
    # father's head
    g.append(f'<path d="M-8-200h16v14q-8 7-16 0z" fill="{SKIN2}"/><g transform="translate(0 -218)"><circle cx="-21" r="4.600" fill="{SKIN2}"/><circle cx="21" r="4.600" fill="{SKIN2}"/><circle r="21.500" fill="{SKIN}"/>{face(21,1.1,beard=True)}<path d="M-22-2c-3-31 47-31 44 0-2-5-4-8-6-12-9 3-24 3-32 0-2 4-4 7-6 12z" fill="{HAIR}"/></g>')
    # father's arms holding the boy's ankles
    g.append(f'<g fill="none" stroke="#24508f" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"><path d="M-31-168L-53-141L-31-163"/><path d="M31-168L53-141L31-163"/></g><path d="M-36-168L-52-147M36-168L52-147" stroke="#1a3c70" stroke-width="2" opacity=".5"/><circle cx="-27" cy="-169" r="8.500" fill="{SKIN}"/><circle cx="27" cy="-169" r="8.500" fill="{SKIN}"/>')

    # --- mother: shalwar kameez, dupatta flying in the wind
    g.append('<g transform="translate(104 0)">')
    g.append('<path class="sway" d="M14-168c34-6 48 22 86 8 -10 26-40 34-64 26 16 14 40 14 58 6-16 30-58 34-82 6z" fill="#ffc44d"/><path d="M14-168c34-6 48 22 86 8" fill="none" stroke="#fff1c4" stroke-width="3" class="sway"/>')
    g.append(f'<path d="M-25-200c-4-34 54-36 51 2 6 22 10 46 1 62-14 8-40 8-52-2-6-20-4-42 0-62z" fill="{HAIR}"/>')
    g.append('<path d="M-19-44h16L-5-8h-15zM3-44h16l1 36H5z" fill="#fff0dc"/><path d="M-22-9h18v9h-22q0-7 4-9zM4-9h18q4 2 4 9H4z" fill="#c9892f"/>')
    g.append('<path d="M-25-158q8-9 25-9t25 9l-4 42 19 78q-40 13-80 0l19-78z" fill="#d6336c"/><path d="M-39-45q39 13 78 0l1.700 8q-40 13-81.400 0z" fill="url(#gold)"/><path d="M-9-166Q0-146 9-166" fill="none" stroke="url(#gold)" stroke-width="4"/><path d="M0-150v58" stroke="#ffd98e" stroke-width="2.600" stroke-dasharray=".1 8" stroke-linecap="round"/><path d="M-21-114q21 7 42 0" fill="none" stroke="#a81f50" stroke-width="2.400"/>')
    g.append('<path d="M-26-160q22 26 50 10l6 12q-32 22-60-8z" fill="#ffc44d"/><path d="M-30-146q28 30 60 8" fill="none" stroke="#fff1c4" stroke-width="2.600"/>')
    # raised arm, waving
    g.append(f'<path d="M-22-152L-47-190" stroke="#d6336c" stroke-width="14" stroke-linecap="round"/><path d="M-47-190L-58-222" stroke="{SKIN}" stroke-width="9.500" stroke-linecap="round"/><path d="M-50-197l-1.500-4.500" stroke="#ffd166" stroke-width="12"/><circle cx="-60" cy="-229" r="8" fill="{SKIN}"/><path d="M-60-232l-7-9M-60-234l-1-12M-58-233l6-9" stroke="{SKIN}" stroke-width="4" stroke-linecap="round"/>')
    g.append(f'<path d="M-7-176h14v12q-7 7-14 0z" fill="{SKIN2}"/><g transform="translate(0 -191)"><circle r="20" fill="{SKIN}"/>{face(20,1.05)}<path d="M-21 2c-5-31 22-30 24-24 12-2 22 8 18 24-3-9-9-15-18-19-6 9-16 12-24 19z" fill="{HAIR}"/><circle cx="-19.500" cy="8" r="2.600" fill="#ffd166"/><circle cx="19.500" cy="8" r="2.600" fill="#ffd166"/></g></g>')

    # --- daughter, jumping, hand in hand with her mother
    g.append('<g class="hop"><g transform="translate(196 -20)">')
    g.append(f'<g stroke="{SKIN}" stroke-width="9" stroke-linecap="round" fill="none"><path d="M-9-50Q-16-32-30-27"/><path d="M9-50Q12-30 8-12"/></g><path d="M-27-33l-13 2q-3 8 2 12l14-7zM2-14h12q8 2 9 9H2z" fill="#d52b1e"/>')
    g.append('<path d="M-14-108q14-9 28 0l3 22 20 41q-37 13-74 0l20-41z" fill="#7a4fd0"/><path d="M-37-45q37 13 74 0l2 6q-39 13-78 0z" fill="#b79bff"/><path d="M-16-86q16 6 32 0" fill="none" stroke="#ffd166" stroke-width="4.600"/><g fill="#ffd166"><circle cx="-12" cy="-62" r="2.600"/><circle cx="6" cy="-68" r="2.600"/><circle cx="17" cy="-56" r="2.600"/><circle cx="-3" cy="-53" r="2.600"/></g>')
    g.append(f'<g stroke="#7a4fd0" stroke-width="11" stroke-linecap="round"><path d="M-13-102L-30-114"/><path d="M13-102L34-130"/></g><path d="M-30-114L-44-119M34-130L45-146" stroke="{SKIN}" stroke-width="8" stroke-linecap="round"/><circle cx="47" cy="-150" r="6.500" fill="{SKIN}"/>')
    g.append(f'<g transform="translate(0 -128)"><path d="M-17-6c-18-8-26 8-18 24 6-4 10-10 17-12zM17-6c18-8 26 8 18 24-6-4-10-10-17-12z" fill="{HAIR}"/><circle r="19" fill="{SKIN}"/>{face(19,1.1)}<path d="M-19.500 1c-4-29 43-29 39 0-4-7-8-11-12-13-9 4-19 3-24 5-1 2-2 5-3 8z" fill="{HAIR}"/><circle cx="-19" cy="-5" r="4" fill="#ffd166"/><circle cx="19" cy="-5" r="4" fill="#ffd166"/></g></g>')
    # balloons from her free hand
    g.append('<g fill="none" stroke="#fff" stroke-width="1.700" opacity=".85"><path d="M243-170Q246-214 232-246M243-170Q256-214 268-264M243-170Q270-200 296-228"/></g>')
    heart = "M0 30C-34 8-34-22-15-25-6-26-1-19 0-14 1-19 6-26 15-25 34-22 34 8 0 30z"
    for x, y, s, c, hl in ((230, -278, 1.12, '#ef476f', '#ff93ab'), (272, -298, 1.22, '#ffd166', '#fff0bd'), (302, -256, 1.0, '#4cc9f0', '#b4ecff')):
        g.append(f'<g transform="translate({x} {y}) scale({s})"><path d="{heart}" fill="{c}"/><path d="M-18-12q2-7 8-7" fill="none" stroke="{hl}" stroke-width="4" stroke-linecap="round"/></g>')
    g.append('</g>')
    # mother's other arm reaches the daughter's hand; it sits on top so the hands meet
    g.append(f'<path d="M127-152L146-128" stroke="#d6336c" stroke-width="13" stroke-linecap="round"/><path d="M146-128L153-138" stroke="{SKIN}" stroke-width="9" stroke-linecap="round"/><circle cx="153" cy="-142" r="7.500" fill="{SKIN}"/>')
    return ''.join(g)

def toronto(dx, base, dome=True):
    """Glass towers, the dome and the CN Tower."""
    b = [(0,70,150),(64,50,206),(120,62,120),(188,46,236),(240,70,168)]
    out, lit = '', ''
    for x, w, h in b:
        for i in range(int((w-8)//11)):
            for j in range(int((h-14)//15)):
                if random.random() < .46: lit += f'M{R(x+6+i*11)} {R(-h+9+j*15)}h5v7h-5z'
    for x, w, h in b: out += f'M{x} {-h}h{w}V0h{-w}z'
    towers = out + 'M64-206l25-22 25 22zM188-236h46l-23-24z'
    far = 'M-40-96h52V0h-52zM36-128h40V0H36zM104-164h34V0h-34zM168-142h40V0h-40zM226-196h36V0h-36zM296-120h58V0h-58zM340-168h44V0h-44z'
    cn = ('<path d="M-9 0L-4-232h8L9 0zM-19-236q19-14 38 0l-5 20q-14 9-28 0zM-8-248h16v14H-8zM-3-246l1.500-52h3L3-246zM-1.200-298L0-372l1.200 74z"/><path d="M-18-228h36" stroke="#ffd166" stroke-width="5"/>')
    return (f'<g transform="translate({dx} {base})"><path d="{far}" fill="url(#far)" opacity=".85"/><path d="{towers}" fill="url(#city)"/><path d="{lit}" fill="#ffd98e" opacity=".92"/>'
            + ('<g transform="translate(-64 0)"><path d="M-64 0q0-52 62-52t62 52z" fill="#3b336e"/><path d="M-44-20q42-30 84 0" fill="none" stroke="#b7a4dd" stroke-width="2.600"/></g>' if dome else '') + f'<g transform="translate(152 0) scale(1.02)" fill="url(#cn)">{cn}<circle class="tw" cy="-372" r="4" fill="#ff6b6b"/></g></g>')

def lahore(dx, base):
    """Minar-e-Pakistan and the domes of the Badshahi Mosque."""
    minar = 'M-7 0L-5-150q5-9 10 0L7 0zM-34 0q10-34 27-40v40zM34 0q-10-34-27-40v40zM-9-156h18l-3-8H-6zM-4-164q4-22 8 0zM-1-176h2v-16h-2z'
    def dome(x, r, h): return f'M{x-r} {-h}q{-r*.32} {-r*1.1} {r} {-r*1.75}q{r*1.32} {r*.65} {r} {r*1.75}zM{x-1.2} {-h-r*1.7}h2.4v-12h-2.4z'
    def tower(x): return f'M{x-6} 0l2-112h8l2 112zM{x-8}-112h16v-6h-16zM{x-5}-118q5-16 10 0z'
    mosque = 'M-92 0v-58h184V0zM-28-58v-18h56v18z' + dome(0, 27, 74) + dome(-54, 18, 57) + dome(54, 18, 57) + tower(-100) + tower(100)
    arches = ''.join(f'M{x-9} 0v-26q9-18 18 0V0z' for x in (-70, -42, 42, 70)) + 'M-14 0v-36q14-24 28 0V0z'
    return f'<g transform="translate({dx} {base})"><g fill="url(#far)"><path d="{mosque}"/><g transform="translate(-166 0)"><path d="{minar}"/></g></g><path d="{arches}" fill="#f4b08a" opacity=".75"/></g>'

def pine(x, y, s, c):
    return f'<path transform="translate({x} {y}) scale({s})" d="M-4 0v-12h-26l16-26h-10l14-24h-8L0-96l18 34h-8l14 24H14l16 26H4V0z" fill="{c}"/>'

def scene():
    W, H = 1200, 600
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><defs>{DEFS}</defs><style>{STYLE}</style>']
    p.append(f'<path fill="url(#sky)" d="M0 0h{W}v{H}H0z"/><circle cx="600" cy="452" r="430" fill="url(#sun)"/>')
    # northern lights: one wavy ribbon, stroked wide to narrow so that the edges fade without a filter
    for d, c in (('M-60 150C160 60 290 190 470 130S760 60 900 128 1120 190 1260 96', '#63f2cf'), ('M-60 66C190 120 330 50 560 78S960 130 1260 40', '#8f8bff')):
        p.append(f'<g fill="none" stroke="{c}" stroke-linejoin="round">' + ''.join(f'<path d="{d}" stroke-width="{w}" opacity=".045"/>' for w in (150, 128, 108, 90, 73, 57, 42, 28, 14)) + '</g>')
    p.append(stars(54, W, 250))
    p.append(cloud(205, 252, 1.05, .16) + cloud(985, 150, .9, .12) + cloud(455, 330, 1.1, .2) + cloud(900, 330, 1.25, .16))
    p.append(firework(300, 118, 92, '#ffd98e', '#ff8fa3', 20, 0) + firework(905, 96, 84, '#9be7ff', '#fff3c9', 20, -1.5) + firework(1105, 188, 58, '#ff9ecb', '#ffe08a', 16, -2.7) + firework(98, 208, 60, '#b9a3ff', '#ffe6a3', 16, -3.4))
    # the route from Pakistan to Canada, with a loop in the shape of a heart
    p.append('<path d="M175 262C230 180 330 150 420 152C500 154 560 170 600 132C640 94 618 46 586 52C566 56 560 76 560 84C560 70 548 52 528 54C496 58 494 106 534 136C590 176 700 150 800 148C880 146 930 160 968 182" fill="none" stroke="#ffeab0" stroke-width="4.600" stroke-linecap="round" stroke-dasharray=".1 13.500"/>' if False else
             '<path d="M172 270C232 178 330 132 440 122M748 118C830 122 906 142 962 178" fill="none" stroke="#ffeab0" stroke-width="4.600" stroke-linecap="round" stroke-dasharray=".1 13.500"/>')
    p.append(f'<g transform="translate(330 141) rotate(-16)"><g class="fly"><path d="{PLANE}" transform="scale(3.500)" fill="#fff"/></g></g>')
    p.append(lahore(186, 446) + toronto(838, 446, False))
    # hills, trees, snow
    p.append('<path d="M0 432c150-34 300 10 470-8s260-34 420-4 210-10 310-8v188H0z" fill="url(#snow2)"/>')
    p.append(pine(52, 462, 1.1, '#5a4a86') + pine(100, 474, .86, '#4d4079') + pine(1150, 462, 1.2, '#5a4a86') + pine(1094, 474, .9, '#4d4079') + pine(1006, 458, .66, '#6a5894'))
    p.append('<path d="M0 506c180-44 360-40 560-34s420-26 640 22v106H0z" fill="url(#snow)"/><path d="M120 560q60-10 130 0M820 572q90-12 190 0M470 584q60-8 120 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>')
    p.append(f'<g transform="translate(560 552) scale(1.22)">{family()}</g>')
    p.append(leaf(420, 250, 1.0, 20, '#f25c54', 2) + leaf(716, 92, .8, -30, '#ffb34d', 5) + leaf(1010, 300, 1.05, 40, '#f25c54', 8) + leaf(60, 330, .9, -14, '#ffb34d', 3) + leaf(300, 380, .75, 60, '#f25c54', 9) + leaf(1140, 356, .8, 12, '#ffb34d', 6))
    p.append(confetti(46, 330, 960, 30, 330))
    p.append('</svg>')
    return ''.join(p)

def cutout():
    """The family alone on a clear background, for the bar at the top of the homepage."""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-192 -402 540 418"><defs>{DEFS}</defs><style>{STYLE}</style>{confetti(22, -180, 220, -395, -250)}{family()}</svg>'

def sky():
    """Fireworks over Toronto on a clear background, for the other end of the bar."""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 418"><defs>{DEFS}</defs><style>{STYLE}</style>'
            + firework(120, 110, 84, '#ffd98e', '#ff8fa3', 20, 0) + firework(395, 92, 72, '#9be7ff', '#fff3c9', 18, -1.6) + firework(505, 210, 46, '#ff9ecb', '#ffe08a', 14, -2.9)
            + toronto(160, 418) + '</svg>')

import os
os.makedirs(OUT, exist_ok=True)
for n, f in (('new-year-family', scene), ('new-year-family-cutout', cutout), ('new-year-toronto', sky)):
    s = f(); open(f'{OUT}/{n}.svg', 'w', encoding='utf-8').write(s); print(n, len(s))
