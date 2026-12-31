#!/bin/bash
# The quick checks: syntax of every script, the unit tests, then the build,
# which is the only fast check that reads the .jsx files. The checks and pages
# workflows run this same file. Every check runs; exit 1 when any failed.
set -u
cd "$(dirname "$0")/.." || exit 1
failed=0

check() { # check <name> <command...>
  local name=$1 start=$SECONDS result=PASS out
  shift
  out=$("$@" 2>&1) || { result=FAIL; failed=1; }
  printf '%s  %s  %ss\n' "$result" "$name" "$((SECONDS - start))"
  [ "$result" = PASS ] || printf '%s\n' "$out"
}

# node --check reads only the first file it is given, so call it once per file,
# eight at a time because there are about two hundred.
syntax() {
  find src server tools vite.config.js \( -name '*.js' -o -name '*.mjs' \) -print0 |
    xargs -0 -n1 -P8 node --check
}

check "syntax" syntax
check "unit tests" npm test --silent
if [ -d node_modules/vite ]; then
  check "build" npm run build --silent
else
  echo "SKIP  build (run npm install to include it)"
fi
exit $failed
