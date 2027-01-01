#!/bin/sh
# usage: korish.sh DIR view...   renders views in parallel (3 at a time)
D=$1; shift; T=$(dirname "$0")
printf '%s\n' "$@" | xargs -P3 -I{} sh -c "blender -b '$D/mashina.blend' -P '$T/korish.py' -- '$D/{}.png' {} 900 506 24 >/dev/null 2>&1"
