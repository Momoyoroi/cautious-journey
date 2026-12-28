#!/bin/bash
# コミットして、今の作業ブランチと main の両方に送る(RULES 4-4)
# 使い方: bash tools/save.sh "コミットの文" [ファイル…]      ファイルを書かなければ、変えた物を全部
#   コミットの最後に付ける行(会話ごとに決まっているもの)は、~/.save_tail に書いておくと自動で付く
cd "$(dirname "$0")/.." || exit 1
M="$1"; shift; B=$(git branch --show-current)
[ -z "$M" ] && { echo "コミットの文が要ります"; exit 1; }
if [ $# -gt 0 ]; then git add -- "$@"; else git add -A; fi
[ -f ~/.save_tail ] && M="$M

$(cat ~/.save_tail)"
git diff --cached --quiet && echo "変えた物がありません" || { git commit -q -m "$M" && git log --oneline -1; }
send(){ for i in 1 2 3 4; do git push -q "$@" && return 0; sleep $((i*3)); done; return 1; }
send -u origin "$B" || echo "NG: $B に送れません"
[ "$B" = main ] || send origin HEAD:main || echo "NG: main に送れません(先に main が進んでいたら git fetch origin main して取り込む)"
git fetch -q origin main "$B"; echo "手元 $(git rev-parse --short HEAD) / main $(git rev-parse --short origin/main) / $B $(git rev-parse --short "origin/$B")"; git status --short | head -5
