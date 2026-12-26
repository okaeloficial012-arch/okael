#!/bin/bash
# Prepara uma máquina nova: desenho, voz e transcritor. Rode dentro de motor/.
set -e; cd "$(dirname "$0")"; export HF_HUB_DISABLE_XET=1
[ -d node_modules ] || npm install --silent
python3 -c "import piper_tts, faster_whisper" 2>/dev/null || pip install -q piper-tts faster-whisper
mkdir -p vozes ../videos; B=https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/cadu/medium/pt_BR-cadu-medium.onnx
for e in "" .json; do [ -s vozes/pt_BR-cadu-medium.onnx$e ] || curl -fsSL --retry 4 -o vozes/pt_BR-cadu-medium.onnx$e $B$e; done
python3 -c "from faster_whisper import download_model as d; d('small',cache_dir='vozes/whisper')" >/dev/null
echo pronto
