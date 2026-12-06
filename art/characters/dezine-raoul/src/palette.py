"""Raoul Duke in the Land of the Lounge Lizards - character master palette.
32 colours + transparent ('.'). One char per colour so sprite grids stay hand-editable.
Light source: upper-left. Ramps are hue-shifted (warm lights, cool/purple darks)."""

PALETTE = {
    # --- neutrals / outline ---
    'K': '#1b1424',  # outline / deepest shadow (purple-black, never pure #000)
    'W': '#f4f1e8',  # warm white: undershirt, socks, eye whites, glints
    'w': '#c9c4cc',  # white shadow (cool lavender grey)
    'g': '#8a8496',  # grey: deep white shadow, soles, slacks highlight
    # --- skin ramp 1: fair (Raoul) ---
    'a': '#f7cfa6', 'b': '#e3a57c', 'c': '#b9735a', 'd': '#7d4535',
    # --- skin ramp 2: tan / Polynesian (Gonzo) ---
    'e': '#d69a6a', 'f': '#a96d45', 'h': '#7a4a2c', 'i': '#4a2a1c',
    # (skin ramp 3: deep brown = f / h / i / K - shared, no extra slots)
    # --- black hair highlight (Gonzo, bartender) ---
    'l': '#3e3448',
    # --- visor green ---
    'm': '#5fc040', 'n': '#2f8a3a', 'o': '#1d5a34',
    # --- aviator gold / yellow accents ---
    'p': '#ffe14a', 'q': '#d49a1e',
    # --- Hawaiian teal ---
    'r': '#6fe0d0', 's': '#22a8a8', 't': '#146a78',
    # --- hibiscus pink ---
    'u': '#ff7ab8', 'v': '#c23a7a',
    # --- khaki ---
    'x': '#e6cf94', 'y': '#c0a066', 'z': '#8a6c3e',
    # --- Gonzo shirt: hot orange + purple ---
    'C': '#ffa040', 'D': '#e0602a', 'E': '#9a3428', 'F': '#7a3ab8',
    # --- slate slacks ---
    'G': '#6a7aa0', 'H': '#47557a',
    # --- v2 additions (Raoul v2): Singapore Sling + bucket hat ---
    'L': '#ff7a90',  # sling light (top of the drink)
    'M': '#d8344e',  # sling mid
    'N': '#8a1830',  # sling deep / cherry
    'T': '#dcb878',  # bucket-hat tan mid (warmer than the khaki shorts)
    'U': '#a6804a',  # bucket-hat tan shadow
}
assert len(PALETTE) == 37, len(PALETTE)

def rgb(ch):
    h = PALETTE[ch].lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

# Named ramps: (light, mid, shadow, dark/outline)
RAMPS = {
    'skinF':  'abcd', 'skinT': 'efhi', 'skinD': 'fhiK',
    'hairBr': 'hhiK', 'hairBk': 'lKKK',
    'visor':  'mnoK', 'gold':  'pqzK',
    'teal':   'rstK', 'pink':  'uvvK',
    'khaki':  'xyzi', 'white': 'WWwg', 'whiteD': 'Wwgg',
    'orange': 'CDEK', 'slate': 'gGHK', 'leather': 'fhiK',
    'hat': 'xTUi', 'sling': 'LMNK',
}
