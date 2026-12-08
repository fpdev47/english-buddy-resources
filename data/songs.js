/*
  Canciones (pestaña «Songs», #canciones). Cada canción usa el video oficial de YouTube.

  La letra sincronizada NO está en este repositorio: la página la pide a LRCLIB (lrclib.net,
  base de datos pública de letras sincronizadas) en el navegador de quien abre la canción. Toma las
  versiones con la misma duración que el audio y elige la que más coincide con las demás (consenso),
  así una versión mal sincronizada no gana. «Ajustar tiempo» queda para casos raros.
  Las traducciones al pasar el mouse vienen de MyMemory (api.mymemory.translated.net); las notas
  del profesor tienen prioridad.

  Campos:
    id, title, artist, year, level
    yt     = audio oficial en YouTube (canal «Topic» o «Official Audio»): su duración es la del disco,
             la misma que la letra sincronizada, así no hay desfase. dur = su duración en segundos.
    video  = (opcional) videoclip oficial, se abre en YouTube
    lrc    = { track, artist }   (opcional) nombre exacto para buscar en LRCLIB
    focus  = { es, en }   qué gramática y vocabulario trabaja
    about  = { es, en }   de qué trata
    practice = id del tema de ejercicios (data/exercises-songs.js)
    hunt   = (opcional) categorías de la «Caza gramatical», en orden: ing, past, modal, neg, contr, subj, poss, obj, prep
    tasks  = { before: [[es, en], …], while: […], after: […] }   guía para usarla en clase
*/
window.YEB_SONGS = [
  {
    id: "i-dont-care", hunt: ["neg", "contr", "subj", "ing"], title: "I Don't Care", artist: "Ed Sheeran & Justin Bieber", lrc: { track: "I Don't Care", artist: "Ed Sheeran" }, year: 2019, yt: "7hDam9i-Aps", video: "y83x7MgzWOA", dur: 220, level: "A1–A2",
    focus: { es: "like / don't like + sustantivos y verbos (-ing), sentimientos", en: "like / don't like + nouns and verbs (-ing), feelings" },
    about: {
      es: "Dos personas en una fiesta que no disfrutan: no les gusta el lugar ni la gente, se sienten fuera de lugar… pero con la persona que quieren al lado, todo está bien.",
      en: "Two people at a party they don't enjoy: they don't like the place or the crowd and feel out of place… but with the person they love next to them, everything is fine."
    },
    practice: "song-i-dont-care",
    tasks: {
      before: [
        ["¿Te gustan las fiestas grandes? ¿Qué te gusta y qué no te gusta de ellas?", "Do you like big parties? What do you like and not like about them?"],
        ["Mira el título: «I don't care». ¿Qué crees que no le importa al cantante?", "Look at the title: “I don't care”. What do you think the singer doesn't care about?"]
      ],
      while: [
        ["Primera escucha: ¿dónde están? ¿Cómo se siente el cantante al principio?", "First listen: where are they? How does the singer feel at the beginning?"],
        ["Marca con una nota cada negativa con don't (don't care…) y cada like / don't like.", "Add a note for every negative with don't (don't care…) and every like / don't like."],
        ["Usa «Pausa por línea» y repite cada línea en voz alta (shadowing).", "Turn on “Pause each line” and repeat each line out loud (shadowing)."]
      ],
      after: [
        ["¿Por qué al final al cantante «no le importa»? Explícalo con tus palabras.", "Why doesn't the singer “care” in the end? Explain it in your own words."],
        ["Escribe tres cosas que no te gustan de las fiestas y una persona con quien todo es mejor.", "Write three things you don't like about parties and one person who makes everything better."]
      ]
    }
  },
  {
    id: "night-changes", hunt: ["ing", "past", "modal", "neg"], title: "Night Changes", artist: "One Direction", year: 2014, yt: "8BiLurrzFRw", video: "syFZfO_wfMQ", dur: 227, level: "A2–B1",
    focus: { es: "Presente continuo para cambios (getting older), comparativos, futuro con gonna / will", en: "Present continuous for change (getting older), comparatives, future with gonna / will" },
    about: {
      es: "Una pareja sale de noche. El tiempo pasa, crecen y las noches cambian, pero el cantante promete que lo que siente por ella no va a cambiar.",
      en: "A couple goes out at night. Time passes, they grow up and the nights change, but the singer promises that his feelings for her won't change."
    },
    practice: "song-night-changes",
    tasks: {
      before: [
        ["¿Qué cosas cambian cuando creces? ¿Qué cosas no cambian?", "What changes when you grow up? What doesn't change?"],
        ["Repasa el presente continuo: am / is / are + -ing.", "Review the present continuous: am / is / are + -ing."]
      ],
      while: [
        ["Marca en verde los verbos en -ing y escribe en la nota si es acción ahora o un cambio.", "Highlight the -ing verbs and write in the note if it's an action now or a change."],
        ["Busca un comparativo (older, faster…) y una promesa sobre el futuro (gonna / will).", "Find a comparative (older, faster…) and a promise about the future (gonna / will)."]
      ],
      after: [
        ["¿Cuál es la idea principal de la canción en una frase?", "What's the main idea of the song in one sentence?"],
        ["Habla 1 minuto: «Things are changing in my life: I'm getting…»", "Speak for 1 minute: “Things are changing in my life: I'm getting…”"]
      ]
    }
  },
  {
    id: "end-of-beginning", hunt: ["past", "contr", "subj", "prep"], title: "End of Beginning", artist: "Djo", year: 2022, yt: "xy3AcmW0lrQ", video: "oXSw8DGjf5E", dur: 159, level: "B1–B2",
    focus: { es: "Pasado vs. presente, nostalgia y sentimientos; extra: used to", en: "Past vs. present, nostalgia and feelings; extra: used to" },
    about: {
      es: "El cantante vuelve con la memoria a Chicago, la ciudad de su juventud. Siente nostalgia por la persona que era y entiende que esa etapa terminó: es «el fin del comienzo».",
      en: "The singer goes back in his mind to Chicago, the city of his youth. He feels nostalgic for the person he used to be and understands that stage is over: it's “the end of the beginning”."
    },
    practice: "song-end-of-beginning",
    tasks: {
      before: [
        ["¿Hay una ciudad o una época de tu vida que extrañas? ¿Por qué?", "Is there a city or a time in your life that you miss? Why?"],
        ["¿Qué crees que significa «the end of the beginning»?", "What do you think “the end of the beginning” means?"]
      ],
      while: [
        ["Marca los verbos en pasado y los verbos en presente: ¿cuándo habla del pasado y cuándo de ahora?", "Highlight past and present verbs: when is he talking about the past and when about now?"],
        ["Anota las palabras de sentimientos y de lugares.", "Note the words about feelings and places."]
      ],
      after: [
        ["¿Cómo se siente el cantante sobre su pasado: feliz, triste o las dos cosas?", "How does the singer feel about his past: happy, sad or both?"],
        ["Escribe 4 frases con used to sobre tu vida hace 10 años.", "Write 4 sentences with used to about your life 10 years ago."]
      ]
    }
  },
  {
    id: "shivers", hunt: ["ing", "obj", "contr", "neg"], title: "Shivers", artist: "Ed Sheeran", year: 2021, yt: "G1ej5up7JG0", video: "otp3PbPLSI4", dur: 208, level: "A2–B1",
    focus: { es: "Sentimientos y sensaciones, make + persona + verbo / adjetivo, want to / wanna", en: "Feelings and sensations, make + person + verb / adjective, want to / wanna" },
    about: {
      es: "Una canción alegre para bailar: el cantante está muy atraído por alguien y lo que siente es tan fuerte que le da escalofríos (shivers). Quiere estar con esa persona todo el tiempo.",
      en: "A happy dance song: the singer is very attracted to someone and the feeling is so strong it gives him shivers. He wants to be with that person all the time."
    },
    practice: "song-shivers",
    tasks: {
      before: [
        ["¿Qué significa «shivers»? ¿Cuándo sientes escalofríos: de frío, de miedo, de emoción?", "What does “shivers” mean? When do you get shivers: when you're cold, scared or excited?"],
        ["Di tres cosas que te hacen sentir feliz: «… makes me feel happy».", "Say three things that make you feel happy: “… makes me feel happy”."]
      ],
      while: [
        ["Marca las palabras de sentimientos y del cuerpo.", "Highlight the words about feelings and the body."],
        ["Anota cada vez que oigas wanna o gonna y escribe la forma completa en la nota.", "Note every wanna or gonna you hear and write the full form in the note."]
      ],
      after: [
        ["¿Cómo se siente el cantante? ¿Es una canción triste o feliz? ¿Por qué?", "How does the singer feel? Is it a sad or a happy song? Why?"],
        ["Habla 1 minuto: «A person / a song that gives me shivers is…»", "Speak for 1 minute: “A person / a song that gives me shivers is…”"]
      ]
    }
  },
  {
    id: "final-countdown", hunt: ["ing", "modal", "contr", "subj"], title: "The Final Countdown", artist: "Europe", year: 1986, yt: "4hj8M8XZpis", video: "9jK-NcRmVcw", dur: 310, level: "A2–B1",
    focus: { es: "Presente continuo para planes (we're leaving), futuro con will y preguntas con will; vocabulario del espacio y de viajes", en: "Present continuous for plans (we're leaving), future with will and will questions; space and travel vocabulary" },
    about: {
      es: "Un clásico del rock de los 80. Un grupo de personas deja la Tierra en una nave rumbo a otro planeta. Se despiden, sienten nostalgia y se preguntan si algo volverá a ser igual. La cuenta regresiva ya empezó.",
      en: "An 80s rock classic. A group of people leave Earth in a spaceship, heading for another planet. They say goodbye, feel nostalgic and wonder if things will ever be the same. The countdown has started."
    },
    practice: "song-final-countdown",
    tasks: {
      before: [
        ["¿Qué es una «countdown»? Cuenta de 10 a 0 en inglés.", "What is a “countdown”? Count from 10 to 0 in English."],
        ["Si pudieras viajar a otro planeta, ¿irías? ¿Qué extrañarías de la Tierra?", "If you could travel to another planet, would you go? What would you miss about Earth?"]
      ],
      while: [
        ["Primera escucha: ¿adónde van? ¿Cómo se sienten?", "First listen: where are they going? How do they feel?"],
        ["Marca los verbos en presente continuo que hablan de un plan (no de ahora mismo).", "Highlight the present continuous verbs that talk about a plan (not right now)."],
        ["Busca una pregunta con will y escribe en la nota cómo la responderías.", "Find a question with will and write in the note how you would answer it."]
      ],
      after: [
        ["¿Es una canción feliz, triste o las dos cosas? ¿Por qué?", "Is it a happy song, a sad song or both? Why?"],
        ["Escribe tus planes para el próximo mes con el presente continuo: «Next week I'm…»", "Write your plans for next month with the present continuous: “Next week I'm…”"]
      ]
    }
  }
];
