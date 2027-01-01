#!/bin/sh
# Bir xil Wi-Fi'dagi sherik bilan o'ynash: o'yinni shu kompyuterdan tarqatadi. To'xtatish: Ctrl+C
cd "$(dirname "$0")" || exit 1
IP=$(ip -4 route get 1.1.1.1 2>/dev/null | sed -n 's/.* src \([0-9.]*\).*/\1/p')
[ -n "$IP" ] || { echo "Wi-Fi ulanmagan"; exit 1; }
URL="http://$IP:${PORT:-8123}/"
echo "O'yin manzili: $URL"
echo "Shu sahifada: Race a friend, Create race, Copy link. Havolani sherigingizga yuboring."
[ -n "$JIM" ] || (sleep 1; xdg-open "$URL" >/dev/null 2>&1) &
HOST=$IP PORT=${PORT:-8123} exec node server/server.mjs
