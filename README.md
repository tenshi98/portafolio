# Portafolio
Portafolio con un poco de mi información y un listado de mis últimos proyectos.

## Uso 🚀
Si desean utilizarlo, solo deben descargarlo y modificar los archivos de acuerdo a sus necesidades

## Licencia 📄
Este proyecto está bajo la Licencia GPL-3.0 license - ve el archivo [LICENSE](LICENSE) para detalles

## Contacto 📖
Puedes contactarte conmigo a través de cualquier de los siguientes canales:
- [Github](https://github.com/tenshi98)
- [Linkedin](https://www.linkedin.com/in/victor-reyes-galvez/)
- [Portafolio](https://tenshi98.github.io/portafolio/)
- [Mi Web](https://web.digitalcreations.cl/)

## Contribuciones 🎁
Si encontraste cualquier valor en este proyecto o quieres contribuir, aquí está lo que puedes hacer:

- Comparte este proyecto con otros.
- Invítame un café ☕.
- Inicia un nuevo problema o contribuye con un PR.
- Muestra tu agradecimiento diciendo gracias en un nuevo problema.

---

⌨️ por [Víctor Reyes](https://github.com/tenshi98) 😊
## Chat IA

Botón "Chat IA" del menú: chat que responde solo con el contenido de `js/data.js`. Toda la lógica está en `js/chat.js` y ofrece cuatro opciones:

- **Liviana, Media y Buena:** corren 100% en el navegador (wllama/llama.cpp WASM). Los modelos (Gemma 3 270M, Qwen 2.5 0.5B, Qwen 3 0.6B, todos <500 MB) se descargan desde Hugging Face; opcionalmente se pueden poner en `models/` (ver `models/README.md`). Al cerrar el modal se libera la memoria y se borra el caché.
- **Avanzada:** consulta a Gemini mediante la API `query_cv` (`consultacv.digitalcreations.cl`). La pregunta sale del equipo del visitante, cada una se responde por separado, tiene cuotas y puede sufrir intermitencia. La URL y el token están al inicio de `js/chat.js`; el token es público y el abuso lo limitan las cuotas del servidor.
