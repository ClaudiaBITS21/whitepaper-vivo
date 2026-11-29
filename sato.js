/*
  Sato, el honey badger de Bitcoin.ar, acompaña la lectura.
  - SATO.gpt: enlace al GPT "Sato, tu amigo bitcoiner". Si OpenAI discontinúa los GPT
    personalizados, cambiar SOLO esta línea (o dejarla vacía para ocultar los botones).
  - SATO.art: la ilustración oficial en vectores (va dentro del código, así carga siempre).
    El globo de diálogo nace del hocico: la unión entre cuello y cuerpo funciona como piquito.
  - SATO.chapters[i].dice: lo que Sato comenta al abrir cada capítulo (texto editorial, no es cita de Satoshi).
  - SATO.chapters[i].preguntas: preguntas sugeridas para profundizar con Sato.
*/
const SATO={
gpt:'https://chatgpt.com/g/g-686ad813f7c08191bcc5a3bda7935f22-sato-tu-amigo-itcoiner',
// Ilustración vectorial oficial de Sato (honey-badger, Bitcoin.ar). Coordenadas originales: 1920x1080.
art:'<path class="w" d="M 1342.7 476.3 L 1342.7 694.8 L 675.2 694.9 C 602.7 694.9 539.5 649.5 506.6 582.5 L 633.1 476.3 Z"/><path class="k" d="M 1342.7 476.3 L 1412.2 476.3 C 1514.1 476.3 1596.8 559 1596.8 661 L 1596.8 694.8 L 1342.7 694.8 Z"/><path class="k" d="M 620.1 184.6 C 618.8 254.9 567.9 312.4 506.6 312.4 L 506.6 582.5 L 691.7 427.2 C 763.5 366.9 805.2 278.2 806 184.6 Z"/><path class="k" d="M 691.6 427.3 L 633.1 476.3 L 1342.7 476.3 L 1342.7 427.3 Z"/><path class="w" d="M 664.5 265.6 C 664.5 281.1 677.1 293.7 692.6 293.7 C 708.1 293.7 720.7 281.1 720.7 265.6 C 720.7 250 708.1 237.5 692.6 237.5 C 677.1 237.5 664.5 250 664.5 265.6"/><path class="k" d="M 375.5 692.5 L 324.2 692.5 L 324.2 363.6 C 324.2 236.6 427.5 133.3 554.4 133.3 L 620.1 133.3 L 620.1 184.6 L 554.4 184.6 C 455.8 184.6 375.5 264.9 375.5 363.6 Z"/><path class="k" d="M 506.6 582.5 L 375.5 692.5 L 375.4 945.8 L 471.6 945.8 L 625.8 804.9 L 625.8 945.8 L 749.7 945.8 L 903.8 804.9 L 903.8 945.8 L 1035 945.8 L 1189.1 804.9 L 1189.1 945.8 L 1342.7 945.8 L 1342.7 694.8 L 675.2 694.9 C 602.7 694.9 539.5 649.5 506.6 582.5"/><path class="w" d="M 375.5 363.6 L 375.5 692.5 L 506.6 582.5 L 506.6 312.4 C 567.9 312.4 618.8 255 620.1 184.6 L 554.4 184.6 C 455.8 184.6 375.5 264.9 375.5 363.6 M 620.1 181.9 L 620.1 182.2 C 620.1 182.1 620.1 182 620.1 181.9 Z"/>',
chapters:[
{dice:'¡Arrancamos! El paper entero sale de una pregunta: ¿cómo le pago a alguien por internet sin pedirle permiso a nadie? Quedate con esa, que todo lo demás la responde.',
preguntas:['¿Qué problema concreto tenían los pagos por internet en 2008 que Bitcoin quiso resolver?','¿Por qué Satoshi dice que la reversibilidad de los pagos tiene un costo para todos?','¿Qué significa reemplazar la confianza por pruebas criptográficas? Explicámelo con un ejemplo.']},
{dice:'Una moneda acá no es un objeto: es una cadena de firmas. Cada dueño firma el paso al siguiente. Lo difícil no es firmar, es saber que nadie la gastó antes. Ahí está el doble gasto.',
preguntas:['¿Qué es exactamente el doble gasto y por qué no alcanza con las firmas digitales para evitarlo?','¿Qué es una UTXO y en qué se diferencia de un saldo en una cuenta bancaria?','¿Cómo verifica un nodo que una firma es válida sin conocer la clave privada?']},
{dice:'Pensalo como un sello en el tiempo: cada bloque lleva la huella del anterior. Si tocás algo del pasado, se rompen todas las huellas que vienen después. Probalo en el laboratorio de abajo.',
preguntas:['¿Qué es un hash y por qué cambiar una sola letra cambia toda la huella?','¿Por qué encadenar hashes no alcanza por sí solo para que la historia sea difícil de reescribir?','¿Qué aportaron Haber y Stornetta al sellado de tiempo y qué tomó Satoshi de ellos?']},
{dice:'Minar no es resolver un acertijo inteligente, es tirar los dados miles de millones de veces hasta que salga un número chico. Lo valioso es que cuesta mucho encontrarlo y nada comprobarlo.',
preguntas:['¿Qué es el nonce y por qué los mineros prueban tantos?','¿Por qué la cadena válida es la de más trabajo acumulado y no la de más bloques?','¿Cómo se ajusta la dificultad cada 2016 bloques y para qué sirve?']},
{dice:'La red no tiene jefe. Cada nodo escucha, valida y pasa la información. Si dos bloques aparecen a la vez, nadie vota: gana la rama que sigue creciendo.',
preguntas:['¿Qué hace un nodo cuando recibe dos bloques distintos a la misma altura?','¿Cuál es la diferencia entre un nodo completo y un minero?','¿Qué puede hacer y qué no puede hacer alguien con la mayoría del poder de minado?']},
{dice:'Acá está la jugada más linda del paper: al que tiene mucho poder de cómputo le conviene más minar honesto que atacar. Las reglas le pagan por cuidar el sistema.',
preguntas:['¿De dónde salen los bitcoins nuevos y cómo baja el subsidio con los halvings?','¿Qué pasa con la seguridad cuando el subsidio sea muy chico y queden solo las comisiones?','¿Por qué a un minero con mucho poder le conviene más seguir las reglas que atacar?']},
{dice:'Un bloque puede guardar solo la raíz de su árbol de Merkle y aun así probar qué transacciones tiene. Es como guardar el resumen sin perder la posibilidad de demostrar el detalle.',
preguntas:['¿Cómo funciona un árbol de Merkle? Explicámelo con cuatro transacciones.','¿Qué hace hoy la poda (pruning) en Bitcoin Core y en qué se diferencia de lo que propone el paper?','¿Cuánto espacio ocupa hoy la cadena completa y cuánto necesita un nodo podado?']},
{dice:'No hace falta bajarse toda la cadena para chequear que te pagaron. Con los encabezados y una prueba corta alcanza. Eso sí: es confiar un poco más en la red que validar todo vos.',
preguntas:['¿Qué es una billetera SPV y qué verifica exactamente?','¿Qué riesgos tiene usar SPV en vez de un nodo completo?','¿Qué son los filtros de bloque compactos (BIP 157/158) y qué problema de privacidad resuelven?']},
{dice:'Las monedas no se parten como una pizza: se gastan enteras y vuelve el vuelto a una salida nueva. Lo que sobra entre entradas y salidas es la comisión del minero.',
preguntas:['Si tengo una salida de 0,5 BTC y quiero pagar 0,2, ¿cómo queda armada la transacción?','¿Por qué la comisión depende del tamaño en bytes y no del monto que mando?','¿Qué es la consolidación de UTXOs y cuándo conviene hacerla?']},
{dice:'Bitcoin es como un libro público con seudónimos. Todos ven los movimientos, pero no quién está detrás. Un consejo de amigo: no reutilices direcciones.',
preguntas:['¿Por qué Bitcoin es seudónimo y no anónimo?','¿Qué es la heurística de entradas comunes y cómo la usa el análisis de cadena?','¿Qué buenas prácticas me recomendás para cuidar mi privacidad al usar Bitcoin?']},
{dice:'Acá vienen los números, pero tranqui: la idea es simple. Un atacante que va atrás tiene que alcanzar a una cadena que no para de crecer. Con cada bloque que pasa, alcanzarla es muchísimo menos probable.',
preguntas:['¿Por qué la probabilidad de que un atacante alcance a la cadena honesta cae tan rápido con cada bloque?','¿Cuántas confirmaciones conviene esperar según el monto que recibo?','¿Qué supuestos hace el cálculo de Satoshi y qué refinaron Rosenfeld y Grunspan y Pérez-Marco?']},
{dice:'¡Llegaste! En nueve páginas: sin intermediarios, sin identidades, sin jefe. Solo reglas que cualquiera puede verificar. Lo que vino después lo construimos entre todos.',
preguntas:['Resumime las ideas centrales del white paper en cinco puntos.','¿Qué temas quedaron fuera del paper y se discutieron después, como la gobernanza o el escalado?','¿Por dónde sigo aprendiendo después de leer el white paper?']}
]};
