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
  },
  {
    id: "blame", hunt: ["neg", "obj", "past", "contr"], title: "Blame", artist: "Calvin Harris ft. John Newman", lrc: { track: "Blame", artist: "Calvin Harris" }, year: 2014, yt: "HJb0VYVtaNc", video: "6ACl8s_tBzE", dur: 213, level: "A2–B1",
    focus: { es: "Imperativo afirmativo y negativo (blame it… / don't blame…), blame something on someone, pronombres objeto, promesas con will y vocabulario de la culpa y las excusas", en: "Positive and negative imperatives (blame it… / don't blame…), blame something on someone, object pronouns, promises with will and vocabulary about guilt and excuses" },
    about: {
      es: "Un éxito de música electrónica de 2014. El cantante no puede dormir: se siente culpable por algo que pasó una noche con otra mujer. Primero pone excusas (dice que lo manipularon, que no tuvo opción) y pide que culpen a la noche y no a él; al final pide perdón y promete ser mejor. Es buena para hablar de responsabilidad, excusas y promesas.",
      en: "A 2014 electronic dance hit. The singer can't sleep: he feels guilty about something that happened one night with another woman. First he makes excuses (he says he was manipulated, that he had no choice) and asks for the night to be blamed, not him; in the end he says sorry and promises to be better. It's great for talking about responsibility, excuses and promises."
    },
    practice: "song-blame",
    tasks: {
      before: [
        ["¿Qué significa «blame»? Da un ejemplo: «Don't blame me, it was…»", "What does “blame” mean? Give an example: “Don't blame me, it was…”"],
        ["¿Alguna vez culpaste a otra cosa (el tráfico, el clima) por algo que hiciste tú?", "Have you ever blamed something else (traffic, the weather) for something you did?"]
      ],
      while: [
        ["Primera escucha: ¿a quién o a qué quiere culpar el cantante?", "First listen: who or what does the singer want to blame?"],
        ["Marca cada orden (imperativo) y fíjate si es afirmativa o negativa.", "Highlight every command (imperative) and notice if it's positive or negative."],
        ["Busca los pronombres objeto (me, it, her) después de los verbos.", "Find the object pronouns (me, it, her) after the verbs."],
        ["Al final: ¿qué promete? Escribe la promesa con will en la nota.", "At the end: what does he promise? Write the promise with will in the note."]
      ],
      after: [
        ["¿Te parece justo lo que pide el cantante? ¿Por qué?", "Do you think what the singer asks is fair? Why?"],
        ["Escribe tres excusas con «Blame it on…», una frase honesta con «It was my fault» y una promesa con «I'll…».", "Write three excuses with “Blame it on…”, one honest sentence with “It was my fault” and a promise with “I'll…”."]
      ]
    }
  },
  {
    id: "if-you-leave-me-now", hunt: ["modal", "subj", "obj", "neg"], title: "If You Leave Me Now", artist: "Chicago", year: 1976, yt: "OaOQdWyN67U", video: "-9_d-sFhmRM", dur: 237, level: "A2–B1",
    focus: { es: "Primer condicional (if + presente, will / 'll), please + imperativo (please don't go) y vocabulario del amor y las despedidas", en: "First conditional (if + present, will / 'll), please + imperative (please don't go) and vocabulary about love and goodbyes" },
    about: {
      es: "Una balada romántica de 1976 que llegó al número 1 en Estados Unidos y el Reino Unido. Después de una pelea, el cantante le pide a su pareja que no se vaya: si se va ahora, se llevará la parte más importante de él. Dice que un amor así es difícil de encontrar, que han llegado demasiado lejos para dejarlo todo y que mañana los dos se arrepentirán de lo que se dijeron hoy.",
      en: "A 1976 love ballad that reached number 1 in the US and the UK. After a fight, the singer begs his partner not to leave: if she leaves now, she'll take away the most important part of him. He says a love like theirs is hard to find, they've come too far to leave it all behind, and tomorrow they'll both regret the things they said today."
    },
    practice: "song-if-you-leave-me-now",
    tasks: {
      before: [
        ["Completa: «If you leave me now, I'll…» Inventa tres finales.", "Complete: “If you leave me now, I'll…” Invent three endings."],
        ["¿Conoces canciones de los años 70? ¿Qué instrumentos crees que vas a oír en una balada?", "Do you know any songs from the 70s? What instruments do you think you'll hear in a ballad?"]
      ],
      while: [
        ["Primera escucha: ¿qué le pide el cantante a su pareja?", "First listen: what does the singer ask his partner?"],
        ["Marca la frase con if y la parte con will ('ll): es un primer condicional.", "Highlight the sentence with if and the part with will ('ll): it's a first conditional."],
        ["Busca las dos preguntas con How could we…? ¿Qué quieren decir?", "Find the two questions with How could we…? What do they mean?"],
        ["Usa «Pausa por línea» y repite despacio: la canción es lenta y clara, ideal para pronunciar.", "Turn on “Pause each line” and repeat slowly: the song is slow and clear, perfect for pronunciation."]
      ],
      after: [
        ["¿Crees que la pareja se queda o se va? Escribe el final de la historia.", "Do you think the partner stays or leaves? Write the end of the story."],
        ["Escribe cinco frases con primer condicional sobre tu semana: «If it rains, I'll…»", "Write five first conditional sentences about your week: “If it rains, I'll…”"]
      ]
    }
  },
  {
    id: "mr-loverman", hunt: ["ing", "contr", "subj", "poss"], title: "Mr Loverman", artist: "Ricky Montgomery", year: 2016, yt: "MxXM3H2VGy4", video: "DPn1jwz3Wqk", dur: 217, level: "B1–B2",
    focus: { es: "Presente continuo para describir cómo te sientes ahora (I'm cramping up, you're cracking up), miss = extrañar, be supposed to y vocabulario de las emociones y del cuerpo", en: "Present continuous to describe how you feel right now (I'm cramping up, you're cracking up), miss = feel sad without someone, be supposed to and vocabulary about feelings and the body" },
    about: {
      es: "Canción indie de 2016 que se volvió viral en TikTok en 2020. Después de una ruptura, el cantante está deshecho: tomó de más, le tiemblan las piernas, se siente roto en mil pedazos y extraña a su pareja. Se pregunta qué se supone que debe hacer sin esa persona. Tiene vocabulario exigente, ideal para B1–B2.",
      en: "A 2016 indie song that went viral on TikTok in 2020. After a breakup, the singer is falling apart: he drank too much, his legs are shaking, he feels shattered and he misses his partner. He wonders what he's supposed to do without that person. The vocabulary is challenging, great for B1–B2."
    },
    practice: "song-mr-loverman",
    tasks: {
      before: [
        ["¿Qué significa «I miss you»? ¿Y «I missed the bus»? ¿Cuál es la diferencia?", "What does “I miss you” mean? And “I missed the bus”? What's the difference?"],
        ["El título es «Mr Loverman». ¿Qué tipo de persona imaginas? ¿Feliz o triste?", "The title is “Mr Loverman”. What kind of person do you imagine? Happy or sad?"]
      ],
      while: [
        ["Primera escucha: ¿cómo se siente el cantante? Escribe tres adjetivos en una nota.", "First listen: how does the singer feel? Write three adjectives in a note."],
        ["Marca los verbos en presente continuo (-ing) que describen lo que le pasa ahora mismo.", "Highlight the present continuous verbs (-ing) that describe what is happening to him right now."],
        ["Busca la pregunta con «supposed to» al final. ¿Qué quiere decir?", "Find the question with “supposed to” near the end. What does it mean?"],
        ["Escucha el estribillo: «lover, man» y «loverman» suenan casi igual. ¿Qué juego de palabras hay?", "Listen to the chorus: “lover, man” and “loverman” sound almost the same. What's the wordplay?"]
      ],
      after: [
        ["¿Qué le dirías a un amigo que se siente como el cantante? Da tres consejos.", "What would you tell a friend who feels like the singer? Give three pieces of advice."],
        ["Describe cómo te sientes hoy con el presente continuo: «Today I'm feeling…, I'm thinking about…»", "Describe how you feel today with the present continuous: “Today I'm feeling…, I'm thinking about…”"]
      ]
    }
  }
];
