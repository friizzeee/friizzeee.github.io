"""Images of the « À propos » section: 3 objects on a transparent background, lit with the site's yellow, so they
sit straight on the black page (no frame), like the product images of hugotournier.fr.

  blender -b -P render_about.py -- <out dir> [phone|candles|coins ...]

phone   : a phone playing a real nether short (src/assets/portfolio/marty-short-buffett.jpg)
candles : a rising candlestick chart (decorative: no real account data)
coins   : three coins, ₿ Ξ ₮ (Segoe UI Bold has the three glyphs)
"""
import math, os, sys
import bpy
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
WHICH = ARGS[1:] or ['phone', 'candles', 'coins']
HERE = os.path.dirname(os.path.abspath(__file__))
SHORT = os.path.normpath(os.path.join(HERE, '..', '..', 'src', 'assets', 'portfolio', 'marty-short-buffett.jpg'))
FONT = 'C:/Windows/Fonts/segoeuib.ttf'
YELLOW = (1.0, 0.658, 0.044, 1)        # #ffd43b in linear RGB
GOLD = (1.0, 0.62, 0.10, 1)
IVORY = (0.86, 0.84, 0.78, 1)


def reset(w, h):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'OPTIX'
        prefs.get_devices()
        for d in prefs.devices:
            d.use = True
        sc.cycles.device = 'GPU'
    except Exception:
        pass                                   # CPU works too, just slower
    sc.cycles.samples = 192
    sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'AgX'
    try:
        sc.view_settings.look = 'AgX - Punchy'
    except Exception:
        pass
    world = bpy.data.worlds.new('w')
    sc.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.012, 0.012, 0.014, 1)
    return sc


def look_at(o, target):
    o.rotation_euler = (Vector(target) - o.location).to_track_quat('-Z', 'Y').to_euler()


def link(o):
    bpy.context.scene.collection.objects.link(o)
    return o


def light(name, loc, target, power, color, size):
    d = bpy.data.lights.new(name, 'AREA')
    d.energy, d.color, d.size = power, color[:3], size
    o = link(bpy.data.objects.new(name, d))
    o.location = loc
    look_at(o, target)


def camera(loc, target, lens, focus=None, fstop=2.8):
    d = bpy.data.cameras.new('cam')
    d.lens = lens
    if focus is not None:
        d.dof.use_dof = True
        d.dof.focus_distance = (Vector(focus) - Vector(loc)).length
        d.dof.aperture_fstop = fstop
    o = link(bpy.data.objects.new('cam', d))
    o.location = loc
    look_at(o, target)
    bpy.context.scene.camera = o


def mat(name, color, metallic=0.0, rough=0.4, image=None, emit=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = color
    p.inputs['Metallic'].default_value = metallic
    p.inputs['Roughness'].default_value = rough
    if image:
        tex = nt.nodes.new('ShaderNodeTexImage')
        tex.image = bpy.data.images.load(image)
        nt.links.new(tex.outputs['Color'], p.inputs['Emission Color'])
        p.inputs['Emission Strength'].default_value = emit
        p.inputs['Base Color'].default_value = (0, 0, 0, 1)
    return m


def give(o, m):
    o.data.materials.append(m)
    return o


def bevel(o, width, segments=8):
    b = o.modifiers.new('bevel', 'BEVEL')
    b.width, b.segments, b.limit_method = width, segments, 'NONE'
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_smooth()
    return o


def render(sc, name):
    sc.render.filepath = os.path.join(OUT, name)
    bpy.ops.render.render(write_still=True)


# ------------------------------------------------------------------ the phone, playing a real short
def phone():
    sc = reset(800, 1000)
    pivot = link(bpy.data.objects.new('pivot', None))
    sw, sh = 0.0675, 0.12                       # the short is 9:16
    bpy.ops.mesh.primitive_cube_add(size=1)
    body = bpy.context.object
    body.scale = (sw + 0.007, 0.008, sh + 0.016)
    give(bevel(body, 0.0045, 10), mat('body', (0.03, 0.03, 0.032, 1), 0.85, 0.22))
    body.parent = pivot
    bpy.ops.mesh.primitive_plane_add(size=1)
    screen = bpy.context.object
    screen.scale = (sw, sh, 1)
    screen.rotation_euler = (math.radians(90), 0, 0)
    screen.location = (0, -0.00405, 0)
    give(screen, mat('screen', (0, 0, 0, 1), 0.0, 0.06, image=SHORT, emit=1.15))
    screen.parent = pivot
    pivot.rotation_euler = (math.radians(5), 0, math.radians(-28))
    camera((0.11, -0.34, 0.05), (0.0, 0, -0.002), 85, focus=(0.0, -0.004, 0.0), fstop=5.6)
    light('key', (-0.35, -0.45, 0.35), (0, 0, 0), 22, (1, 0.96, 0.9), 0.35)
    light('rim', (0.30, 0.25, 0.20), (0, 0, 0), 60, YELLOW, 0.25)
    light('rim2', (-0.30, 0.12, 0.08), (0, 0, 0), 70, YELLOW, 0.25)       # outlines the left edge on the black page
    render(sc, 'short-telephone.png')


# ------------------------------------------------------------------ a rising candlestick chart (decorative)
def candles():
    sc = reset(1000, 800)
    closes = [1.00, 1.30, 1.12, 1.52, 1.40, 1.78, 1.66, 2.06, 2.42]
    highs = [0.10, 0.08, 0.12, 0.07, 0.10, 0.09, 0.08, 0.11, 0.07]
    lows = [0.09, 0.12, 0.06, 0.10, 0.08, 0.11, 0.07, 0.09, 0.12]
    up, down = mat('up', GOLD, 1.0, 0.28), mat('down', IVORY, 0.0, 0.45)
    k, w, gap = 0.11, 0.016, 0.03                  # metres per price unit, body width, spacing
    o = 0.78
    for i, c in enumerate(closes):
        lo, hi = min(o, c), max(o, c)
        x = (i - (len(closes) - 1) / 2) * gap
        m = up if c > o else down
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 0, (lo + hi) / 2 * k))
        b = bpy.context.object
        b.scale = (w, w, max(hi - lo, 0.05) * k)
        give(bevel(b, 0.0012, 4), m)
        bot, top = (lo - lows[i]) * k, (hi + highs[i]) * k
        bpy.ops.mesh.primitive_cylinder_add(radius=0.0014, depth=top - bot, location=(x, 0, (bot + top) / 2))
        give(bpy.context.object, m)
        o = c
    mid = (0, 0, 1.55 * k)
    camera((0.13, -0.60, 0.26), mid, 70, focus=(0.0, 0, 1.6 * k), fstop=4.0)
    light('key', (-0.4, -0.35, 0.45), mid, 30, (1, 0.96, 0.9), 0.4)
    light('rim', (0.35, 0.30, 0.25), mid, 70, YELLOW, 0.3)
    light('fill', (0.1, -0.5, -0.1), mid, 6, (1, 1, 1), 0.5)
    render(sc, 'trading-bougies.png')


# ------------------------------------------------------------------ three coins: ₿ Ξ ₮
def coin(symbol, loc, rot, color, metallic=1.0):
    r, d = 0.03, 0.0042
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, vertices=96, location=loc, rotation=rot)
    c = bpy.context.object
    m = mat('coin_' + symbol, color, metallic, 0.55)               # brushed face...
    shiny = mat('sym_' + symbol, color, metallic, 0.12)           # ...polished symbol and rim, so the symbol reads
    give(bevel(c, 0.0009, 4), m)
    for side in (1, -1):
        bpy.ops.mesh.primitive_torus_add(major_radius=r * 0.86, minor_radius=0.00055, major_segments=96, minor_segments=8)
        ring = bpy.context.object
        ring.location = (0, 0, side * d / 2)
        ring.parent = c
        give(ring, shiny)
    curve = bpy.data.curves.new('t_' + symbol, 'FONT')
    curve.body = symbol
    curve.font = bpy.data.fonts.load(FONT)
    curve.size = 0.034
    curve.extrude = 0.0011
    curve.bevel_depth = 0.00035
    curve.align_x, curve.align_y = 'CENTER', 'CENTER'
    t = link(bpy.data.objects.new('t_' + symbol, curve))
    t.location = (0, 0, d / 2 + 0.0009)
    t.parent = c
    give(t, shiny)
    return c


def coins():
    sc = reset(1000, 900)
    coin('\u20bf', (0.0, 0.0, 0.0), (math.radians(78), 0, math.radians(-14)), GOLD)
    coin('\u039e', (-0.046, 0.055, 0.03), (math.radians(64), math.radians(10), math.radians(22)), IVORY)
    coin('\u20ae', (0.05, 0.045, -0.024), (math.radians(96), math.radians(-12), math.radians(-34)), GOLD)
    camera((0.10, -0.36, 0.08), (0.0, 0.02, 0.0), 70, focus=(0, -0.002, 0), fstop=2.8)
    light('key', (-0.35, -0.35, 0.40), (0, 0, 0), 26, (1, 0.96, 0.9), 0.4)
    light('rim', (0.32, 0.30, 0.22), (0, 0.02, 0), 70, YELLOW, 0.3)
    light('fill', (0.15, -0.45, -0.15), (0, 0, 0), 5, (1, 1, 1), 0.5)
    render(sc, 'pieces-crypto.png')


for name in WHICH:
    {'phone': phone, 'candles': candles, 'coins': coins}[name]()
