# Genera js/iconos.js a partir de Phosphor (duotone, MIT) y Material Design Icons (Apache 2.0).
# Uso: npm pack @phosphor-icons/core @mdi/svg, extraer y pasar las dos carpetas "package".
import re,sys,json
ph,mdi=sys.argv[1:3]
P='cow fish bone knife fork-knife cooking-pot oven flame fire thermometer thermometer-hot thermometer-cold fan drop drop-half cloud cloud-fog snowflake hand hand-tap scales ruler moon moon-stars clock timer hourglass-medium bell-ringing check-circle warning warning-octagon shield-check arrows-out-line-vertical arrow-down arrow-up arrows-clockwise power list-checks book-open calculator gear wifi-high cloud-arrow-down shower wind grid-four stack calendar-check pencil-simple star sparkle grains orange pepper leaf carrot egg bread cake package prohibit eye question sliders-horizontal play stop door-open target crosshair gauge chart-line-up lightning broom map-trifold rows swap percent info trash usb repeat pause users magnifying-glass caret-left plus minus wine bowl-food bowl-steam jar paint-brush scissors hand-grabbing floppy-disk house device-mobile circles-three baby calendar sun text-aa chef-hat download-simple folder globe lightbulb speaker-high user-gear lock grid-nine phone wrench plug clock-countdown arrow-u-up-left fast-forward caret-right x image notebook chart-line copy'.split()
M={'pig':'pig-variant','sheep':'sheep','muslo':'food-drumstick','steak':'food-steak','grill':'grill','coil':'heating-coil','bird':'food-turkey','vaca':'cow','pez':'fish'}
o={}
for n in P: o[n]=['256',re.sub(r'^.*?<svg[^>]*>|</svg>.*$','',open(f'{ph}/assets/duotone/{n}-duotone.svg').read(),flags=re.S)]
for k,n in M.items(): o[k]=['24',re.sub(r'^.*?<svg[^>]*>|</svg>.*$','',open(f'{mdi}/svg/{n}.svg').read(),flags=re.S)]
open('js/iconos.js','w').write('// Generado por tools/iconos.py. Phosphor Icons (MIT) y Material Design Icons (Apache 2.0).\nexport const I = '+json.dumps(o,separators=(',',':'))+';\n')
print(len(o))
