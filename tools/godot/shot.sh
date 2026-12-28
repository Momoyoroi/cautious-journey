#!/bin/bash
# Godot版の仮の戦闘画面を画像にする(画面の無い機械でも、絵を計算で描いて撮る)
# 使い方: bash tools/godot/shot.sh 出力.png [種=7] [進める手数=3] [組=1] [選んでおくレーン]   大きさは環境変数 SIZE=1280x592
cd "$(dirname "$0")/../.."; O="$(realpath -m "${1:-shots/godot.png}")"; shift || true; mkdir -p "$(dirname "$O")"
F="${EXD_GODOT_DIR:-$HOME/.cache/exdustry-godot}/fs"
if [ -d "$F" ]; then export LIBGL_DRIVERS_PATH="$F/usr/lib/x86_64-linux-gnu/dri" __EGL_VENDOR_LIBRARY_DIRS="$F/usr/share/glvnd/egl_vendor.d" LIBGL_ALWAYS_SOFTWARE=1; fi
export FONTCONFIG_PATH="${FONTCONFIG_PATH:-/etc/fonts}"
timeout 100 xvfb-run -a -s "-screen 0 1920x1200x24" bash tools/godot/godot.sh --path godot --rendering-driver opengl3 --audio-driver Dummy --resolution "${SIZE:-1280x592}" --script res://test/shot.gd -- "$O" "$@" 2>&1 | grep -v "^Godot Engine\|^OpenGL API\|^WARNING: Your video\|display_server_x11\|V-Sync\|gl_manager_x11\|^$"
