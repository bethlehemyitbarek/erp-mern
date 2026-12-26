#!/usr/bin/env sh
# wait-for.sh <host:port> — block until TCP connect succeeds
host="${1%%:*}"; port="${1##*:}"
until nc -z "$host" "$port" 2>/dev/null; do echo "waiting for $host:$port"; sleep 1; done
