#!/usr/bin/env bash
set -euo pipefail

project=${1:?missing project path}
name=${project##*/}
case "$name" in
  Lean4Cats|CatsMathlib) ;;
  *) exit 2 ;;
esac

: "${LEAN4CATS_LEAN_HOME:?missing Lean path}"
: "${LEAN4CATS_GLIBC:?missing glibc path}"
: "${LEAN4CATS_GCC_LIB:?missing libgcc path}"

leanPaths=()
leanMemory=256
if [[ "$name" == CatsMathlib ]]; then
  leanMemory=0
  leanPaths=(
    --setenv LEAN_PATH "$(<"$project/lean-path")"
    --setenv LEAN_SRC_PATH "$(<"$project/lean-src-path")"
  )
fi

ulimit -t 180
exec bwrap \
  --unshare-all --unshare-user --die-with-parent --new-session \
  --seccomp 3 --clearenv \
  --ro-bind "$project" "/$name" \
  --ro-bind "$LEAN4CATS_LEAN_HOME/bin/lean" /lean/bin/lean \
  --ro-bind "$LEAN4CATS_LEAN_HOME/lib" /lean/lib \
  --ro-bind "$LEAN4CATS_LEAN_HOME/src" /lean/src \
  --ro-bind "$LEAN4CATS_GLIBC" "$LEAN4CATS_GLIBC" \
  --ro-bind "$LEAN4CATS_GCC_LIB" "$LEAN4CATS_GCC_LIB" \
  --ro-bind "${LEAN4CATS_LOCALTIME:-${BASH_SOURCE%/*}/localtime}" /etc/localtime \
  --proc /proc --dev /dev --size 50331648 --tmpfs /tmp --dir /tmp/home \
  --setenv HOME /tmp/home --setenv TMPDIR /tmp --setenv PATH /lean/bin \
  "${leanPaths[@]}" --chdir "/$name" \
  /lean/bin/lean --server -j 1 -M "$leanMemory" 3< "${BASH_SOURCE%/*}/sandbox.bpf"
