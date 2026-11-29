# El Whitepaper Vivo

Guía didáctica e interactiva al white paper de Bitcoin (Satoshi Nakamoto, 2008), propuesta para [Bitcoin.ar](https://bitcoin.ar). Recorre los 12 capítulos del documento con explicaciones simples, un diccionario de palabras nuevas, laboratorios para probar y fuentes del archivo de Satoshi.

Principio editorial: **rigor técnico, rigor de contenido y simpatía en el diálogo.**

## Cómo verlo

Es un sitio estático: no necesita compilación, dependencias ni backend.

- **Local:** desde esta carpeta, `python3 -m http.server 8000` y abrir http://localhost:8000.
- **Publicado:** copiar `index.html`, `content.js` y `app.js` a cualquier servidor estático (por ejemplo GitHub Pages). Usar HTTPS: los laboratorios calculan SHA-256 con Web Crypto, que lo requiere.

## Archivos

- `index.html`: estructura y estilos (paleta y tipografías del Mediakit de Bitcoin.ar: Space Grotesk e Inter).
- `content.js`: los 12 capítulos y las fuentes del archivo histórico. Es el lugar para ampliar contenido.
- `app.js`: navegación, progreso de lectura, diccionario de palabras nuevas y laboratorios.

## Estado del contenido

- Las explicaciones son paráfrasis editoriales y no reemplazan al [documento original](https://bitcoin.org/files/bitcoin-paper/bitcoin_es.pdf).
- Las definiciones del diccionario y los textos de guía de los laboratorios están pendientes de revisión técnica.
- El corpus de citas individuales, traducciones, licencias y revisión técnica está pendiente. No publicar atribuciones sin verificar. Para cada futura cita conservar: ID, texto original, traducción, fecha, interlocutor, URL primaria exacta, contexto, licencia, capítulos y revisión editorial.
- La marca textual es provisional: reemplazarla por el logo oficial del Mediakit.
- El sitio no recopila datos. El progreso de lectura se guarda solo en el navegador de cada persona.
