# models

Carpeta **opcional** para desarrollo local. El Chat IA (`js/chat.js`) busca primero aquí los archivos
`.gguf`; si no existen, los descarga desde Hugging Face. Los `.gguf` están en `.gitignore`
(no se suben al repo ni a GitHub Pages, que limita archivos a 100 MB).

| Archivo | Origen |
|---|---|
| `gemma-3-270m-it-Q8_0.gguf` | https://huggingface.co/ggml-org/gemma-3-270m-it-GGUF |
| `Qwen2.5-0.5B-Instruct-Q4_K_M.gguf` | https://huggingface.co/bartowski/Qwen2.5-0.5B-Instruct-GGUF |
| `Qwen3-0.6B-Q4_K_M.gguf` | https://huggingface.co/unsloth/Qwen3-0.6B-GGUF |

Descarga local: `./download-models.sh`
