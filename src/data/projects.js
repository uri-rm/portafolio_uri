// ═══════════════════════════════════════════════════════════
//  PROYECTOS
//  • Para AGREGAR uno: copia un bloque { ... } y cambia sus datos.
//  • Para QUITAR uno: borra su bloque (o comenta con //).
//  Campos: id, title, description, tech, github, live, video, diagram,
//  diagramAlt, architecture y image.
//  architecture.nodes admite optional y tag; architecture.edges admite
//  id, dashed y desc; groups agrupa miembros y flows describe recorridos.
//  architecture tiene prioridad sobre diagram (respaldo de imagen).
// ═══════════════════════════════════════════════════════════
export const projects = [
  {
    id: "timed-code-runner",
    title: { es:"Ejecutor de código a contrarreloj", en:"Timed Code Runner" },
    description: {
      es:"Un mini juego de programación donde debes resolver la mayor cantidad de problemas en el menor tiempo posible. Utiliza Docker para aislar el código del usuario y evitar la ejecución de código malicioso, autenticación con Google y WebSockets para la comunicación en tiempo real. Actualmente la tengo desplegada.",
      en:"A programming mini-game where you have to solve as many problems as possible before the clock runs out. Uses Docker to sandbox user-submitted code and prevent malicious execution, Google authentication, and WebSockets for real-time communication. It is currently deployed.",
    },
    tech:["React","FastAPI","MySQL","Redis","Docker","WebSockets","Google OAuth"],
    github:"https://github.com/uri-rm/code_run", live:"", video:"https://youtu.be/FvnHwfN9TiA", diagram:"",
    architecture:{
      nodes:[
        {id:"user",at:[0,1],icon:"user",label:{es:"Jugadores",en:"Players"},desc:{es:"Juegan en solitario (5 min) o en duelos 1v1 con un enlace de invitación.",en:"Play solo (5 min) or 1v1 duels with an invitation link."}},
        {id:"browser",at:[1,1],icon:"react",label:{es:"Navegador",en:"Browser"},sublabel:"React SPA · Monaco",desc:{es:"Editor de código en el navegador; solo envía {problem_id, code}, nunca casos de prueba ni puntajes.",en:"Code editor in the browser; it sends only {problem_id, code}, never test cases or scores."}},
        {id:"google",at:[1,2],icon:"googleoauth",label:"Google OAuth",desc:{es:"Inicio de sesión con popup.",en:"Sign-in through a popup."}},
        {id:"nginx",at:[2,0],icon:"nginx",label:{es:"Frontend",en:"Frontend"},sublabel:"nginx",desc:{es:"Sirve el build de React en un contenedor nginx sin privilegios.",en:"Serves the React build in a container using nginx without privileges."}},
        {id:"redis",at:[3,0],icon:"redis",label:"Redis",sublabel:{es:"Estado + Pub/Sub",en:"State + Pub/Sub"},why:{es:"Guarda el estado de los duelos en curso y publica cada evento para todas las instancias de la API; el punto de cada ronda se decide de forma atómica con SET NX.",en:"Stores active duel state and publishes each event to every API instance; the score for each round is decided atomically with SET NX."},tradeoff:{es:"Es volátil: si Redis se reinicia terminan los duelos en curso. Pub/Sub entrega como máximo una vez, por eso el cliente recupera el estado con un snapshot al reconectar.",en:"It is volatile: restarting Redis ends active duels. Pub/Sub uses at-most-once delivery, so the client restores state with a snapshot on reconnection."}},
        {id:"api",at:[2,1],icon:"fastapi",label:"API",sublabel:"FastAPI · Uvicorn",why:{es:"El servidor es la única fuente de verdad: los casos de prueba nunca llegan al navegador, el reloj corre en el servidor y el código siempre se juzga en el sandbox.",en:"The server is the only source of truth: test cases never reach the browser, the clock runs on the server, and code is always judged in the sandbox."}},
        {id:"mysql",at:[3,1],icon:"mysql",label:"MySQL",sublabel:"8.4",why:{es:"Solo los datos duraderos y el resultado final de cada duelo van a MySQL; el estado en vivo vive en Redis.",en:"Only durable data and the final result of each duel go to MySQL; live state lives in Redis."}},
        {id:"proxy",at:[3,2],icon:"shield",label:"docker-socket-proxy",why:{es:"La API no monta el socket de Docker; pasa por este proxy, que solo permite la parte containers de la API de Docker.",en:"The API does not mount the Docker socket; it uses this proxy, which permits only the containers part of the Docker API."},tradeoff:{es:"Reduce el riesgo de dar acceso directo a Docker, pero no lo elimina; en despliegues públicos conviene aislar el host del sandbox.",en:"It reduces the risk of granting direct Docker access but does not eliminate it; public deployments should isolate the sandbox host."}},
        {id:"sandbox",at:[4,2],icon:"container",label:"Sandbox",sublabel:"python:3.11-slim",tag:{es:"1 por envío",en:"1 per submission"},desc:{es:"Recibe el código y solo las entradas, nunca las salidas esperadas.",en:"Receives the code and inputs only, never the expected outputs."},why:{es:"El código del usuario no es de confianza, así que cada envío corre en un contenedor efímero sin red, con sistema de archivos de solo lectura, usuario sin privilegios, capacidades eliminadas y límites de CPU, memoria, procesos y tiempo.",en:"User code is untrusted, so each submission runs in an ephemeral container without network access, with a read-only filesystem, an unprivileged user, removed capabilities, and CPU, memory, process, and time limits."}},
      ],
      edges:[
        {id:"e1",from:"user",to:"browser",label:{es:"Escribe código",en:"Writes code"}},
        {id:"e2",from:"nginx",to:"browser",label:{es:"Sirve la SPA",en:"Serves the SPA"}},
        {id:"e3",from:"browser",to:"api",label:"REST + WebSocket",twoWay:true,why:{es:"El juego es a contrarreloj y los duelos necesitan eventos en vivo; una conexión persistente evita consultar al servidor constantemente.",en:"The game is timed and duels need live events; a persistent connection avoids constantly polling the server."}},
        {id:"e4",from:"browser",to:"google",label:{es:"Popup de login",en:"Login popup"},twoWay:true},
        {id:"e5",from:"api",to:"google",label:{es:"Canje del código",en:"Code exchange"},twoWay:true,why:{es:"Usa popup con código de autorización; la API lo canjea, exige correo verificado, restringe el redirect_uri y emite un JWT de 24 h; el token del WebSocket se manda en el primer mensaje, nunca en la URL.",en:"Uses an authorization-code popup; the API exchanges it, requires a verified email, restricts redirect_uri, and issues a 24-hour JWT; the WebSocket token is sent in the first message, never in the URL."},tradeoff:{es:"El JWT vive en localStorage, por lo que un XSS lo expondría; las cookies HttpOnly serían más robustas.",en:"The JWT is stored in localStorage, so XSS could expose it; HttpOnly cookies would be more robust."}},
        {id:"e6",from:"api",to:"mysql",label:{es:"Usuarios, partidas, retos",en:"Users, matches, challenges"}},
        {id:"e7",from:"api",to:"redis",label:{es:"Estado del duelo + Pub/Sub",en:"Duel state + Pub/Sub"},twoWay:true},
        {id:"e8",from:"api",to:"proxy",label:"Docker API"},
        {id:"e9",from:"proxy",to:"sandbox",label:{es:"Un contenedor por envío",en:"One container per submission"}},
      ],
      groups:[{id:"compose",icon:"docker",label:"Docker Compose",members:["nginx","redis","api","mysql","proxy"],desc:{es:"Contenedores principales desplegados por Docker Compose.",en:"Main containers deployed with Docker Compose."}}],
      flows:[
        {id:"judge",label:{es:"Cómo se evalúa un envío",en:"How a submission is evaluated"},steps:[{edge:"e3",text:{es:"El cliente envía solo {problem_id, code}",en:"The client sends only {problem_id, code}" }},{edge:"e6",text:{es:"El servidor carga los casos de prueba desde MySQL",en:"The server loads test cases from MySQL"}},{edge:"e8",text:{es:"Pide a Docker, vía el proxy, un contenedor efímero",en:"Requests an ephemeral container from Docker through the proxy"}},{edge:"e9",text:{es:"El contenedor recibe el código y solo las entradas",en:"The container receives the code and only inputs"}},{edge:"e3",text:{es:"El servidor compara resultados y responde sin revelar el valor esperado",en:"The server compares results and responds without revealing the expected value"}}]},
        {id:"duel",label:{es:"Duelo 1v1",en:"1v1 duel"},steps:[{edge:"e3",text:{es:"Los dos jugadores se conectan por WebSocket a la sala",en:"Both players connect to the duel room over WebSocket"}},{edge:"e7",text:{es:"Redis guarda el estado y decide el ganador con SET NX",en:"Redis stores state and decides the winner with SET NX"}},{edge:"e7",text:{es:"Pub/Sub reenvía eventos a todas las instancias",en:"Pub/Sub forwards events to every instance"}},{edge:"e6",text:{es:"Solo el resultado final se guarda en MySQL",en:"Only the final result is stored in MySQL"}}]},
        {id:"auth",label:{es:"Inicio de sesión con Google",en:"Google sign-in"},steps:[{edge:"e4",text:{es:"El popup devuelve un código",en:"The popup returns a code"}},{edge:"e3",text:{es:"El navegador lo envía a la API",en:"The browser sends it to the API"}},{edge:"e5",text:{es:"La API lo canjea con Google",en:"The API exchanges it with Google"}},{edge:"e3",text:{es:"La API responde con un JWT de 24 h",en:"The API responds with a 24-hour JWT"}}]},
      ],
    },
    image:"",
  },
  {
    id:"guitar-tabs",
    title:{es:"App de tablaturas de guitarra",en:"Guitar Tabs App"},
    description:{
      es:"Una de mis pasiones además de la informática es la guitarra. Esta app guarda las tablaturas de las canciones que he aprendido para poder repasarlas, practicarlas o retomarlas sin tener que buscarlas de nuevo. Cuando aprendo una canción no me gusta quedarme con una sola tablatura: prefiero tener varias y compararlas para acercarme más al sonido de la canción original. Incluye enlaces a YouTube y Songsterr, notas, marca de canciones aprendidas, pistas de acompañamiento en audio y, opcionalmente, guardado de videos en el servidor.",
      en:"One of my passions besides programming is guitar. This app stores the tabs of songs I've learned so I can review, practice, or pick up a song again without searching for it. When I learn a song I don't like relying on a single tab: I prefer to keep several and compare them to get closer to the original sound. It supports YouTube and Songsterr links, notes, a learned-songs flag, backing-track audio uploads, and optional video saving on the server.",
    },
    tech:["React","FastAPI","MySQL","Docker","Tailwind CSS","Python"],
    github:"https://github.com/uri-rm/guitar_tabs_app",live:"",video:"https://youtu.be/m8dc-Tgi9J8",diagram:"",
    architecture:{
      nodes:[
        {id:"user",at:[0,0],icon:"user",label:{es:"Usuario",en:"User"}},
        {id:"frontend",at:[1,0],icon:"react",label:"Frontend",sublabel:"React · Router · Zustand",desc:{es:"Biblioteca de canciones con tablaturas, notas, enlaces a YouTube y Songsterr, canciones aprendidas y pistas de acompañamiento.",en:"Song library with tabs, notes, YouTube and Songsterr links, learned songs, and backing tracks."}},
        {id:"api",at:[2,0],icon:"fastapi",label:"API",sublabel:"FastAPI · SQLModel",desc:{es:"Versión principal: autenticación y bibliotecas privadas por usuario. Versión local: sin autenticación, biblioteca compartida.",en:"Main version: authentication and private user libraries. Local version: no authentication and a shared library."}},
        {id:"mysql",at:[3,0],icon:"mysql",label:"MySQL",sublabel:"8.4"},
        {id:"ytdlp",at:[2,1],icon:"download",label:{es:"Descarga de videos",en:"Video download"},sublabel:"yt-dlp · FFmpeg",optional:true,tag:{es:"Solo versión local",en:"Local version only"},why:{es:"La versión principal no descarga videos para reducir conflictos con los términos de YouTube y con los derechos de autor; esa función vive solo en una copia local controlada.",en:"The main version does not download videos to reduce conflicts with YouTube terms and copyright; this function exists only in a controlled local copy."},tradeoff:{es:"Separar las apps no garantiza que descargar sea permitido: hay que revisar los términos y derechos del contenido, no exponer la versión local a internet ni redistribuir lo descargado sin permiso.",en:"Separating the apps does not guarantee downloads are allowed: terms and content rights must be reviewed, the local version must not be exposed to the internet, and downloads must not be redistributed without permission."}},
        {id:"videos",at:[3,1],icon:"disk",label:{es:"Videos en el servidor",en:"Server videos"},optional:true,tag:{es:"Solo versión local",en:"Local version only"}},
        {id:"youtube",at:[1,2],icon:"youtube",label:"YouTube",desc:{es:"Reproductor incrustado oficial.",en:"Official embedded player."}},
      ],
      edges:[
        {id:"g1",from:"user",to:"frontend"},
        {id:"g2",from:"frontend",to:"api",label:"REST (Axios)",twoWay:true},
        {id:"g3",from:"api",to:"mysql",label:"SQLModel / SQLAlchemy"},
        {id:"g4",from:"frontend",to:"youtube",label:{es:"Reproductor incrustado",en:"Embedded player"}},
        {id:"g5",from:"api",to:"ytdlp",label:{es:"Pide guardar un video",en:"Requests saving a video"},dashed:true},
        {id:"g6",from:"ytdlp",to:"videos",label:{es:"Guarda el video",en:"Saves the video"},dashed:true},
        {id:"g7",from:"ytdlp",to:"youtube",label:{es:"Descarga",en:"Downloads"},dashed:true},
      ],
      groups:[{id:"compose",icon:"docker",label:{es:"Docker Compose (cada versión)",en:"Docker Compose (each version)"},members:["frontend","api","mysql","ytdlp","videos"],desc:{es:"Cada versión tiene su propio Compose, puertos y volumen de datos.",en:"Each version has its own Compose, ports, and data volume."}}],
      flows:[
        {id:"play",label:{es:"Reproducir un video (ambas versiones)",en:"Play a video (both versions)"},steps:[{edge:"g1",text:{es:"Abres una canción",en:"You open a song"}},{edge:"g4",text:{es:"El video se reproduce sin descargar ni guardar copia",en:"The video plays without downloading or saving a copy"}}]},
        {id:"save",label:{es:"Guardar un video (solo versión local)",en:"Save a video (local version only)"},steps:[{edge:"g2",text:{es:"Pides guardar el video",en:"You request saving the video"}},{edge:"g5",text:{es:"La API delega la descarga",en:"The API delegates the download"}},{edge:"g7",text:{es:"yt-dlp descarga el video",en:"yt-dlp downloads the video"}},{edge:"g6",text:{es:"FFmpeg lo prepara y se guarda",en:"FFmpeg prepares it and it is saved"}}]},
      ],
    },image:"",
  },
  {
    id:"transcription-app",
    title:{es:"App de transcripción",en:"Transcription App"},
    description:{
      es:"Durante mis prácticas profesionales desarrollé una herramienta parecida para la empresa y me pareció interesante tener una versión propia, ya que en ciertos casos es útil contar con la transcripción de una videollamada para repasar temas, acuerdos y decisiones. Una extensión de Chrome graba el audio de la llamada (manualmente o de forma automática al detectar audio WebRTC) y lo envía a una API propia con Whisper, que lo transcribe. Solo se conserva el texto: el audio se elimina al terminar.",
      en:"During my professional internship I built a similar tool for the company, and I liked the idea of having a personal version, since a video call transcript is useful for reviewing topics, agreements, and decisions. A Chrome extension records call audio (manually or automatically when it detects WebRTC audio) and sends it to my own Whisper-based API for transcription. Only text is retained: the audio is deleted afterward.",
    },
    tech:["Chrome Extension","JavaScript","Python","FastAPI","Whisper","SQLite","Docker"],github:"https://github.com/uri-rm/transciption_ai_api",live:"",video:"https://youtu.be/dLGGETwBHrg",diagram:"",
    architecture:{
      nodes:[
        {id:"call",at:[0,0],icon:"browser",label:{es:"Página de la llamada",en:"Call page"},sublabel:"Meet, Zoom web, Teams…",desc:{es:"Cualquier sitio https o localhost que use WebRTC.",en:"Any https or localhost site that uses WebRTC."}},
        {id:"hook",at:[1,0],icon:"api",label:"Hook WebRTC",sublabel:"rtc-hook · rtc-bridge",desc:{es:"Detecta el audio remoto, mezcla las pistas con el micrófono local y graba fragmentos.",en:"Detects remote audio, mixes tracks with the local microphone, and records fragments."}},
        {id:"offscreen",at:[2,0],icon:"extension",label:{es:"Documento offscreen",en:"Offscreen document"},sublabel:{es:"Captura · WAV · cola",en:"Capture · WAV · queue"},desc:{es:"Ensambla fragmentos, convierte a WAV 16 kHz mono y administra la cola de subida.",en:"Assembles fragments, converts to mono 16 kHz WAV, and manages the upload queue."}},
        {id:"idb",at:[1,1],icon:"indexeddb",label:"IndexedDB",sublabel:{es:"Cola temporal",en:"Temporary queue"},why:{es:"La grabación se guarda aquí hasta transcribirse y se borra al confirmarse; si la API no está disponible, no se pierde.",en:"The recording stays here until transcription is confirmed, then is deleted; if the API is unavailable, it is not lost."}},
        {id:"ui",at:[2,1],icon:"chrome",label:{es:"Interfaz",en:"Interface"},sublabel:{es:"Popup · Ajustes · Vista",en:"Popup · Settings · View"},desc:{es:"Inicia o detiene la grabación, configura la API y muestra las transcripciones.",en:"Starts or stops recording, configures the API, and shows transcripts."}},
        {id:"user",at:[2,2],icon:"user",label:{es:"Usuario",en:"User"}},
        {id:"sqlite",at:[3,0],icon:"sqlite",label:"SQLite",sublabel:{es:"Solo texto",en:"Text only"},why:{es:"Se conservan solo texto y metadatos; el audio se elimina al guardar la transcripción.",en:"Only text and metadata are retained; audio is deleted after transcription is saved."},tradeoff:{es:"Conviene API key privada, HTTPS remoto y política de retención.",en:"A private API key, remote HTTPS, and a retention policy are advisable."}},
        {id:"whisperapi",at:[3,1],icon:"fastapi",label:"Whisper API",sublabel:"FastAPI · :8003",desc:{es:"Endpoints /transcribe/, /transcriptions/ y /health; exige la API key.",en:"Endpoints /transcribe/, /transcriptions/, and /health; requires the API key."}},
        {id:"model",at:[4,1],icon:"whisper",label:"faster-whisper",sublabel:{es:"CPU o GPU (CUDA)",en:"CPU or GPU (CUDA)"},desc:{es:"Detecta el dispositivo; usa small en CPU y large-v3 en GPU.",en:"Detects the device; uses small on CPU and large-v3 on GPU."},tradeoff:{es:"En CPU puede tardar más que el audio y las peticiones esperan en cola.",en:"On CPU it may take longer than real time and requests wait in a queue."}},
      ],
      edges:[
        {id:"t1",from:"call",to:"hook",label:{es:"Audio WebRTC entrante",en:"Incoming WebRTC audio"}},
        {id:"t2",from:"hook",to:"offscreen",label:"Fragmentos (rtc-bridge)"},
        {id:"t3",from:"ui",to:"offscreen",label:{es:"Grabar (manual)",en:"Record (manual)"}},
        {id:"t4",from:"offscreen",to:"idb",label:"WAV temporal"},
        {id:"t5",from:"ui",to:"idb",label:{es:"Pendientes y fallidos",en:"Pending and failed"}},
        {id:"t6",from:"offscreen",to:"whisperapi",label:"POST /transcribe/ · Bearer",twoWay:true},
        {id:"t7",from:"ui",to:"whisperapi",label:{es:"Lista / borra transcripciones",en:"Lists / deletes transcripts"},twoWay:true},
        {id:"t8",from:"whisperapi",to:"sqlite",label:{es:"Texto + metadatos",en:"Text + metadata"}},
        {id:"t9",from:"whisperapi",to:"model",label:{es:"Transcribe en memoria",en:"Transcribes in memory"}},
        {id:"t10",from:"user",to:"ui",label:{es:"Graba / revisa",en:"Records / reviews"}},
      ],
      groups:[
        {id:"chrome",icon:"chrome",label:{es:"Navegador del usuario (Chrome)",en:"User browser (Chrome)"},members:["call","hook","offscreen","idb","ui"],desc:{es:"Componentes que viven en la extensión y la pestaña.",en:"Components that run in the extension and tab."}},
        {id:"server",icon:"docker",label:{es:"Servidor (Docker Compose)",en:"Server (Docker Compose)"},members:["sqlite","whisperapi","model"],desc:{es:"Servicios desplegados con Docker Compose.",en:"Services deployed with Docker Compose."}},
      ],
      flows:[
        {id:"auto",label:{es:"Grabar y transcribir",en:"Record and transcribe"},steps:[{edge:"t1",text:{es:"La grabación automática detecta WebRTC",en:"Automatic recording detects WebRTC"}},{edge:"t2",text:{es:"Los fragmentos pasan al documento offscreen",en:"Fragments go to the offscreen document"}},{edge:"t4",text:{es:"El WAV queda en IndexedDB",en:"The WAV stays in IndexedDB"}},{edge:"t6",text:{es:"La extensión consulta /health y sube el WAV",en:"The extension checks /health and uploads the WAV"}},{edge:"t9",text:{es:"faster-whisper transcribe en memoria",en:"faster-whisper transcribes in memory"}},{edge:"t8",text:{es:"Solo texto y metadatos se guardan",en:"Only text and metadata are saved"}},{edge:"t6",text:{es:"La extensión borra la copia local",en:"The extension deletes the local copy"}}]},
        {id:"manual",label:{es:"Grabación manual",en:"Manual recording"},steps:[{edge:"t10",text:{es:"Pulso Grabar en la pestaña",en:"I press Record in the tab"}},{edge:"t3",text:{es:"La interfaz pide capturar pestaña y micrófono",en:"The interface requests tab and microphone capture"}},{edge:"t4",text:{es:"El WAV se guarda en IndexedDB",en:"The WAV is saved in IndexedDB"}}]},
        {id:"retry",label:{es:"Reintentos",en:"Retries"},steps:[{edge:"t6",text:{es:"Se reintenta con espera exponencial hasta 15 min",en:"It retries with exponential backoff up to 15 min"}},{edge:"t5",text:{es:"Tras 5 fallos queda para Reintentar manual",en:"After 5 failures it waits for manual Retry"}}]},
        {id:"review",label:{es:"Revisar transcripciones",en:"Review transcripts"},steps:[{edge:"t10",text:{es:"Abro la vista",en:"I open the view"}},{edge:"t7",text:{es:"Pide 20 por página y permite borrar",en:"Requests 20 per page and allows deletion"}},{edge:"t8",text:{es:"Los datos salen de SQLite",en:"Data comes from SQLite"}}]},
      ],
    },image:"",
  },
  {
    id:"music-player",
    title:{es:"Reproductor de música",en:"Music Player"},
    description:{
      es:"No suelo pagar servicios de música; solía descargar las canciones y pasarlas a mi teléfono, pero era poco práctico y, si cambiaba de celular, tenía que volver a descargar todo. Esta app automatiza el proceso: pego el enlace de la canción desde el teléfono, mi servidor descarga el audio, lo convierte a MP3 con su portada y me lo entrega, y además crea un respaldo en Google Drive desde el que puedo restaurar mi biblioteca. Incluye búsqueda, grupos y reproductor. Es de uso personal y no está pensado para distribuirse públicamente.",
      en:"I don't usually pay for music services; I used to download songs and transfer them to my phone, but it was impractical and I had to download everything again whenever I changed phones. This app automates the process: I paste a song link from my phone, my server downloads the audio, converts it to MP3 with its cover art, and delivers it back, while also backing it up to Google Drive so I can restore my library. It includes search, groups, and a player. It's built for personal use and isn't intended for public distribution.",
    },
    tech:["React Native","Expo","TypeScript","FastAPI","MongoDB","Redis","Docker","Google Drive"],github:"https://github.com/uri-rm/yt_music_download",live:"",video:"https://youtube.com/shorts/mkd3eVVhyeU",diagram:"",
    architecture:{
      nodes:[
        {id:"user",at:[0,1],icon:"user",label:{es:"Usuario",en:"User"}},
        {id:"app",at:[1,1],icon:"reactnative",label:{es:"App móvil",en:"Mobile app"},sublabel:"React Native · Expo",desc:{es:"Envía enlaces, consulta el progreso y pide pendientes; descarga al teléfono, confirma recepción y guarda la biblioteca y preferencias.",en:"Sends links, checks progress, and requests pending items; downloads to the phone, confirms receipt, and stores the library and preferences."}},
        {id:"source",at:[1,0],icon:"cloud",label:{es:"Servicio de origen",en:"Source service"},desc:{es:"De donde sale el audio del enlace que pego.",en:"The service from which the audio in the pasted link comes."}},
        {id:"media",at:[2,0],icon:"ffmpeg",label:{es:"Procesamiento",en:"Processing"},sublabel:"yt-dlp · FFmpeg",desc:{es:"yt-dlp obtiene el audio y la portada; FFmpeg prepara el MP3.",en:"yt-dlp obtains the audio and cover; FFmpeg prepares the MP3."}},
        {id:"volumes",at:[3,0],icon:"disk",label:{es:"Volúmenes Docker",en:"Docker volumes"},sublabel:"MP3 + portada",desc:{es:"Archivos finales y temporales persistentes.",en:"Persistent final and temporary files."}},
        {id:"api",at:[2,1],icon:"fastapi",label:"API",sublabel:"FastAPI",desc:{es:"Valida y registra peticiones, orquesta el proceso y expone la API REST con API key.",en:"Validates and registers requests, orchestrates processing, and exposes the REST API with an API key."},tradeoff:{es:"Pensada para red local; el puerto 8000 no se expone a internet.",en:"Designed for a local network; port 8000 is not exposed to the internet."}},
        {id:"mongo",at:[3,1],icon:"mongodb",label:"MongoDB",sublabel:{es:"Estados y metadatos",en:"States and metadata"}},
        {id:"redis",at:[2,2],icon:"redis",label:"Redis",sublabel:{es:"Colas confiables",en:"Reliable queues"},why:{es:"Mantiene las colas de entrega y respaldo; la persistencia AOF conserva los datos tras reinicios.",en:"Maintains delivery and backup queues; AOF persistence preserves them across restarts."}},
        {id:"worker",at:[3,2],icon:"worker",label:{es:"Worker de respaldo",en:"Backup worker"},optional:true,why:{es:"Es un proceso aparte para que un fallo del respaldo no impida la entrega local.",en:"It is separate so a backup failure does not block local delivery."},desc:{es:"Desactivado por defecto (ENABLE_DRIVE_BACKUP=false).",en:"Disabled by default (ENABLE_DRIVE_BACKUP=false)."}},
        {id:"drive",at:[4,2],icon:"googledrive",label:"Google Drive",optional:true,desc:{es:"Copia de respaldo con OAuth 2.0.",en:"Backup copy with OAuth 2.0."}},
      ],
      edges:[
        {id:"m1",from:"user",to:"app",label:{es:"Pega un enlace",en:"Pastes a link"}},
        {id:"m2",from:"app",to:"api",label:"REST · API key",twoWay:true,why:{es:"Modelo pull: la app avisa que está lista, descarga pendientes y confirma; si no confirma, se vuelve a ofrecer.",en:"Pull model: the app reports ready, downloads pending items and confirms receipt; unconfirmed items are offered again."}},
        {id:"m3",from:"api",to:"media",label:{es:"Descarga en segundo plano",en:"Background download"}},
        {id:"m4",from:"media",to:"source",label:"yt-dlp: audio y portada"},
        {id:"m5",from:"media",to:"volumes",label:"MP3 + portada"},
        {id:"m6",from:"api",to:"mongo",label:{es:"Estados y metadatos",en:"States and metadata"}},
        {id:"m7",from:"api",to:"redis",label:{es:"Colas de entrega y respaldo",en:"Delivery and backup queues"},twoWay:true},
        {id:"m8",from:"api",to:"volumes",label:{es:"Lee el MP3 para entregarlo",en:"Reads the MP3 for delivery"}},
        {id:"m9",from:"redis",to:"worker",label:{es:"Cola de respaldo",en:"Backup queue"},dashed:true},
        {id:"m10",from:"worker",to:"drive",label:"Sube a Drive (OAuth 2.0)",dashed:true},
      ],
      groups:[{id:"compose",icon:"docker",label:{es:"Docker Compose · servidor doméstico",en:"Docker Compose · home server"},members:["media","volumes","api","mongo","redis","worker"],desc:{es:"Contenedores del servidor doméstico.",en:"Home server containers."}}],
      flows:[
        {id:"download",label:{es:"Descargar una canción",en:"Download a song"},steps:[{edge:"m1",text:{es:"Pego el enlace",en:"I paste the link"}},{edge:"m2",text:{es:"La app lo envía y consulta el progreso",en:"The app sends it and checks progress"}},{edge:"m3",text:{es:"La API lanza la descarga",en:"The API starts the download"}},{edge:"m4",text:{es:"yt-dlp obtiene audio y portada",en:"yt-dlp obtains audio and cover"}},{edge:"m5",text:{es:"FFmpeg prepara el MP3",en:"FFmpeg prepares the MP3"}},{edge:"m6",text:{es:"El estado se registra",en:"The state is recorded"}}]},
        {id:"pull",label:{es:"Entrega al teléfono",en:"Phone delivery"},steps:[{edge:"m2",text:{es:"La app pide pendientes",en:"The app requests pending items"}},{edge:"m8",text:{es:"La API lee el archivo pendiente",en:"The API reads the pending file"}},{edge:"m2",text:{es:"La app confirma o vuelve a ofrecerlo",en:"The app confirms or offers it again"}}]},
        {id:"backup",label:{es:"Respaldo opcional",en:"Optional backup"},steps:[{edge:"m7",text:{es:"Se encola el respaldo",en:"The backup is queued"}},{edge:"m9",text:{es:"El worker consume la cola",en:"The worker consumes the queue"}},{edge:"m10",text:{es:"Se sube a Drive",en:"It uploads to Drive"}}]},
      ],
    },image:"",
  },
];
