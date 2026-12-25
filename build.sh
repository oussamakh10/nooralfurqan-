#!/bin/sh
# يبني public/index.html من src/parts
exec python3 "$(dirname "$0")/tools/build.py" "$@"
