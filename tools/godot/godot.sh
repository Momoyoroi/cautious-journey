#!/bin/bash
# Godot を動かす。使い方: bash tools/godot/godot.sh --version / 画面なしで動かす時は --headless を付ける / 画像を撮るのは tools/godot/shot.sh
# 探す順: 環境変数 GODOT → 入っている godot → 作業場所に広げた分(~/.cache/exdustry-godot)。どれも無ければ、Ubuntu の公式パッケージ(4.6.3)を作業場所に広げる(この機械には入れない。1〜2分)。
set -e
if [ -n "$GODOT" ]; then exec "$GODOT" "$@"; fi
if command -v godot >/dev/null 2>&1; then exec godot "$@"; fi
D="${EXD_GODOT_DIR:-$HOME/.cache/exdustry-godot}"; L="$D/fs/usr/lib/x86_64-linux-gnu"
if [ ! -x "$D/fs/usr/bin/godot" ]; then
  echo "Godot を取ってきます(1回だけ。$D)" >&2
  R="$D/apt"; mkdir -p "$R"/etc/apt/{apt.conf.d,preferences.d,sources.list.d} "$R"/var/lib/apt/lists/partial "$R"/var/cache/apt/archives/partial "$R"/var/lib/dpkg "$R"/var/log/apt "$D/fs"; touch "$R/var/lib/dpkg/status"
  echo "deb [signed-by=/usr/share/keyrings/ubuntu-archive-keyring.gpg] http://archive.ubuntu.com/ubuntu ${EXD_GODOT_SUITE:-stonking} main universe" > "$R/etc/apt/sources.list"
  O=(-o "Dir=$R" -o "Dir::State::status=$R/var/lib/dpkg/status" -o APT::Sandbox::User=root -o Debug::NoLocking=1)
  apt-get "${O[@]}" update >&2; apt-get "${O[@]}" --download-only -y --no-install-recommends install godot libgl1 libglx-mesa0 libegl1 libegl-mesa0 libgl1-mesa-dri 2>&1 | tail -2 >&2
  for f in "$R"/var/cache/apt/archives/*.deb; do dpkg-deb -x "$f" "$D/fs" 2>/dev/null || true; done; rm -rf "$R"/var/cache/apt/archives
fi
export HOME="$D/home"; mkdir -p "$HOME"
exec "$L/ld-linux-x86-64.so.2" --library-path "$L:$L/pulseaudio" "$D/fs/usr/bin/godot" "$@"
