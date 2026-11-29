#!/usr/bin/env bash
# Descarga los 3 modelos GGUF a esta carpeta (uso local opcional).
set -euo pipefail
cd "$(dirname "$0")"
curl -L -C - -O "https://huggingface.co/ggml-org/gemma-3-270m-it-GGUF/resolve/main/gemma-3-270m-it-Q8_0.gguf"
curl -L -C - -O "https://huggingface.co/bartowski/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/Qwen2.5-0.5B-Instruct-Q4_K_M.gguf"
curl -L -C - -O "https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf"
