/*
  Ejercicios de las canciones (pestaña «Songs» → «Ejercicios»). Grupo «Aprende con canciones».
  No citan la letra (tiene derechos de autor): preguntan por el tema, la historia y la gramática
  que aparece en la canción, con frases propias.
  Formato: ver data/groups.js.
*/
(function () {
  const { M, W, S, T } = window.YEB_X;
  const speak = (items) => ({
    title: { es: "Speaking: después de escuchar", en: "Speaking: after listening" },
    instructions: {
      es: "Responde en voz alta con frases completas. Si te trabas, abre «Ayuda» para ver respuestas modelo.",
      en: "Answer out loud in full sentences. If you get stuck, open «Help» to see model answers."
    },
    items
  });

  // ——— Ed Sheeran & Justin Bieber · I Don't Care ———
  const care = T("song-i-dont-care", ["Canción: I Don't Care (Ed Sheeran)", "Song: I Don't Care (Ed Sheeran)"], "A1–A2",
    ["Like / don't like y sentimientos con una canción.", "Like / don't like and feelings with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿Dónde están los cantantes?", "Where are the singers?"], "At a party", ["At school", "At the beach", "At work"], ["Toda la canción pasa en una fiesta.", "The whole song happens at a party."]),
      M(["¿Cómo se sienten en ese lugar?", "How do they feel in that place?"], "Uncomfortable", ["Very excited", "Hungry", "Sleepy"], ["No disfrutan la fiesta: se sienten incómodos, fuera de lugar.", "They don't enjoy the party: they feel uncomfortable, out of place."]),
      M(["¿Por qué al final «no les importa»?", "Why don't they “care” in the end?"], "Because the person they love is with them", ["Because the music is great", "Because the party ends", "Because they go home"], ["Con la persona que aman al lado, el lugar no importa.", "With the person they love next to them, the place doesn't matter."]),
      M(["¿Cuál es el mensaje principal?", "What's the main message?"], "Love makes a bad situation OK", ["Parties are always fun", "Don't go out at night", "Dancing is important"], ["El amor hace que una mala situación esté bien.", "Love makes a bad situation OK."]),
      M(["«I don't care» significa…", "“I don't care” means…"], "No me importa", ["No me gusta", "No tengo cuidado", "No sé"], ["care = importar (preocuparse por algo).", "care = to feel that something matters."], { "No tengo cuidado": ["Ojo: «be careful» es tener cuidado. «I don't care» es «no me importa».", "Careful: “be careful” is tener cuidado. “I don't care” is no me importa."] })
    ]),
    S(["Gramática: like / don't like", "Grammar: like / don't like"], ["Elige la forma correcta. Son frases sobre la historia de la canción.", "Choose the correct form. These sentences are about the story in the song."], [
      M("The singer ___ big parties.", "doesn't like", ["don't like", "doesn't likes"], ["The singer = he → doesn't like.", "The singer = he → doesn't like."], { "don't like": ["El sujeto es he → doesn't.", "The subject is he → doesn't."], "doesn't likes": ["Después de doesn't, like va sin -s.", "After doesn't, like has no -s."] }),
      M("He likes ___ time with his girlfriend.", "spending", ["spend", "spends"], ["like + -ing: likes spending.", "like + -ing: likes spending."]),
      M("They ___ crowded places.", "don't like", ["doesn't like", "not like"], ["They → don't like.", "They → don't like."]),
      M("___ she like the party?", "Does", ["Do", "Is"], ["she → Does she like…?", "she → Does she like…?"]),
      W(["She doesn't like ___ (dance) with strangers.", "She doesn't like ___ (dance) with strangers."], ["dancing", "to dance"], ["like + -ing o to + verbo: dancing / to dance.", "like + -ing or to + verb: dancing / to dance."]),
      W(["I ___ (not / like) loud music at parties.", "I ___ (not / like) loud music at parties."], ["don't like", "do not like"], ["I → don't like.", "I → don't like."]),
      W(["He ___ (love) being with her.", "He ___ (love) being with her."], ["loves"], ["he → loves (con -s).", "he → loves (with -s)."]),
      W(["What ___ you like about parties?", "What ___ you like about parties?"], ["do"], ["you → What do you like…?", "you → What do you like…?"])
    ]),
    S(["Vocabulario para hablar de la canción", "Vocabulary to talk about the song"], ["Elige el significado.", "Choose the meaning."], [
      M("crowd", "multitud", ["corona", "nube"], ["a crowd = mucha gente junta.", "a crowd = a lot of people together."]),
      M("out of place", "fuera de lugar", ["fuera de casa", "sin espacio"], ["Sentirse out of place = sentir que no perteneces.", "To feel out of place = to feel you don't belong."]),
      M("to hold someone", "abrazar / sostener a alguien", ["esperar a alguien", "llamar a alguien"], ["hold = sostener; hold me = abrázame.", "hold = keep in your arms."]),
      M("I'm fine", "estoy bien", ["estoy multado", "es fino"], ["fine = bien.", "fine = OK."]),
      M("social", "sociable (que disfruta estar con gente)", ["socio", "social media"], ["Not very social = no muy sociable.", "Not very social = doesn't enjoy groups much."])
    ])
  ]);
  care.speaking = speak([
    { q: "Do you like parties? Why or why not?", hint: ["Yes, I do / No, I don't + una razón.", "Yes, I do / No, I don't + a reason."],
      a: ["Yes, I do. I like dancing and meeting new people.", "Not really. I don't like loud music and crowded places.", "I like small parties with my friends, but I don't like big parties."] },
    { q: "What don't you like about big parties?", hint: ["I don't like + sustantivo / -ing.", "I don't like + noun / -ing."],
      a: ["I don't like the noise and the long lines.", "I don't like talking to strangers.", "I don't like staying up very late."] },
    { q: "Who makes a bad day better for you?", hint: ["My … + makes me feel …", "My … + makes me feel …"],
      a: ["My sister. She always makes me laugh.", "My best friend. When I'm with him, I don't care about problems.", "My partner. With her, everything is OK."] },
    { q: "When do you feel out of place?", hint: ["I feel out of place when…", "I feel out of place when…"],
      a: ["I feel out of place when I don't know anybody.", "I feel out of place at formal events.", "I feel out of place when people speak very fast in English."] }
  ]);

  // ——— One Direction · Night Changes ———
  const night = T("song-night-changes", ["Canción: Night Changes (One Direction)", "Song: Night Changes (One Direction)"], "A2–B1",
    ["Presente continuo para cambios y comparativos con una canción.", "Present continuous for change and comparatives with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿Qué hace la pareja en la canción?", "What is the couple doing in the song?"], "Going out at night", ["Studying for an exam", "Moving to another country", "Working late"], ["Salen de noche (una cita).", "They go out at night (a date)."]),
      M(["¿Qué cambia según la canción?", "What changes, according to the song?"], "Time, the nights and the people", ["Only the weather", "Their names", "Nothing"], ["El tiempo pasa, ellos crecen y las noches cambian.", "Time passes, they grow up and the nights change."]),
      M(["¿Qué NO va a cambiar?", "What is NOT going to change?"], "His love for her", ["Their age", "The city", "Their car"], ["La promesa: lo que siente por ella no cambia.", "The promise: his feelings for her don't change."]),
      M(["El tono de la canción es…", "The mood of the song is…"], "Romantic and a little nostalgic", ["Angry", "Funny", "Scary"], ["Romántica y un poco nostálgica (por el paso del tiempo).", "Romantic and a bit nostalgic (about time passing)."]),
      M(["«Night changes» significa…", "“Night changes” means…"], "Las noches cambian", ["Cambios de noche de trabajo", "Noche de cambios de ropa", "Cambia la noche por el día"], ["Aquí changes es verbo: the night changes = la noche cambia.", "Here changes is a verb: the night changes."])
    ]),
    S(["Gramática: presente continuo para cambios", "Grammar: present continuous for change"], [
      "get + comparativo en presente continuo = algo está cambiando: We're getting older (nos estamos haciendo mayores).",
      "get + comparative in the present continuous = something is changing: We're getting older."
    ], [
      M("We ___ older every year.", "are getting", ["get are", "is getting"], ["we → are getting.", "we → are getting."], { "is getting": ["Con we se usa are.", "With we, use are."] }),
      M("My English ___ better.", "is getting", ["are getting", "getting"], ["My English = it → is getting.", "My English = it → is getting."], { getting: ["Falta el verbo be: is getting.", "The verb be is missing: is getting."] }),
      M("The days are getting ___ in winter.", "shorter", ["short", "more short"], ["Comparativo de short: shorter.", "Comparative of short: shorter."], { "more short": ["Adjetivos cortos: -er, no more.", "Short adjectives take -er, not more."] }),
      M("Prices ___ more expensive.", "are getting", ["is getting", "gets"], ["Prices (plural) → are getting.", "Prices (plural) → are getting."]),
      W(["The city ___ (get) bigger.", "The city ___ (get) bigger."], ["is getting", "'s getting"], ["the city = it → is getting.", "the city = it → is getting."]),
      W(["I ___ (get) tired.", "I ___ (get) tired."], ["am getting", "'m getting"], ["I → am getting.", "I → am getting."]),
      W(["old → ___ (comparativo)", "old → ___ (comparative)"], ["older"], ["old → older.", "old → older."]),
      W(["fast → ___ (comparativo)", "fast → ___ (comparative)"], ["faster"], ["fast → faster.", "fast → faster."]),
      M("Nothing ___ going to change my love for you.", "is", ["are", "do"], ["Nothing va con is (singular).", "Nothing takes is (singular)."]),
      M(["«gonna» es la forma informal de…", "“gonna” is the informal form of…"], "going to", ["want to", "got to"], ["gonna = going to (futuro, planes y promesas).", "gonna = going to (future, plans and promises)."], { "want to": ["want to informal es «wanna».", "The informal form of want to is “wanna”."] })
    ]),
    S(["Vocabulario para hablar de la canción", "Vocabulary to talk about the song"], ["Elige el significado.", "Choose the meaning."], [
      M("to grow up", "crecer (hacerse adulto)", ["subir", "cultivar"], ["grow up = pasar de niño a adulto.", "grow up = become an adult."]),
      M("to chase", "perseguir", ["cambiar", "cantar"], ["chase = correr detrás de algo para alcanzarlo.", "chase = run after something."]),
      M("doubts", "dudas", ["deudas", "puertas"], ["a doubt = una duda.", "a doubt = when you're not sure."], { deudas: ["Deudas = debts. Doubts = dudas.", "Deudas = debts. Doubts = dudas."] }),
      M("to wear a dress", "llevar puesto un vestido", ["comprar un vestido", "lavar un vestido"], ["wear = llevar puesto (ropa).", "wear = have clothes on."]),
      M("to drive", "manejar / conducir", ["dibujar", "beber"], ["drive a car = manejar un carro.", "drive a car."])
    ])
  ]);
  night.speaking = speak([
    { q: "What is changing in your life right now?", hint: ["Usa presente continuo: I'm getting… / My … is getting…", "Use present continuous: I'm getting… / My … is getting…"],
      a: ["I'm getting more confident at work.", "My English is getting better every week.", "My kids are getting bigger and more independent."] },
    { q: "What doesn't change, even when time passes?", hint: ["Algo que se queda igual.", "Something that stays the same."],
      a: ["My love for my family doesn't change.", "My best friend is always there for me.", "I still love the same music."] },
    { q: "Describe a perfect night out.", hint: ["I like to… / We go to…", "I like to… / We go to…"],
      a: ["A perfect night out is dinner and a movie with my partner.", "I like going to a small concert with friends.", "We go to a nice restaurant and then walk by the beach."] },
    { q: "Is your city getting better or worse? Why?", hint: ["is getting + comparativo.", "is getting + comparative."],
      a: ["My city is getting more expensive.", "It's getting better: there are more parks.", "It's getting busier and the traffic is worse."] }
  ]);

  // ——— Djo · End of Beginning ———
  const end = T("song-end-of-beginning", ["Canción: End of Beginning (Djo)", "Song: End of Beginning (Djo)"], "B1–B2",
    ["Pasado vs. presente, used to y nostalgia con una canción.", "Past vs. present, used to and nostalgia with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿Qué ciudad es importante en la canción?", "Which city is important in the song?"], "Chicago", ["New York", "London", "Los Angeles"], ["La canción vuelve una y otra vez a Chicago.", "The song keeps going back to Chicago."]),
      M(["¿Qué representa esa ciudad para el cantante?", "What does that city mean to the singer?"], "His youth and the person he used to be", ["His new job", "A holiday he wants to take", "A place he has never visited"], ["Chicago = su juventud, quien era antes.", "Chicago = his youth, who he was before."]),
      M(["¿Qué sentimiento domina?", "Which feeling is strongest?"], "Nostalgia", ["Anger", "Fear", "Boredom"], ["Nostalgia: extrañar una época que ya pasó.", "Nostalgia: missing a time that is over."]),
      M(["«The end of the beginning» quiere decir…", "“The end of the beginning” means…"], "Una primera etapa de la vida terminó", ["La canción termina", "Empieza el invierno", "Se acaba la fiesta"], ["La etapa de la juventud (el comienzo) se terminó.", "The youth stage (the beginning) is over."]),
      M(["¿Cómo ve su pasado?", "How does he see his past?"], "With love, but he knows it's gone", ["He hates it", "He doesn't remember it", "He wants to forget it"], ["Lo recuerda con cariño, pero sabe que no vuelve.", "He remembers it with love, but knows it won't come back."])
    ]),
    S(["Gramática: used to", "Grammar: used to"], [
      "used to + verbo = algo que hacías antes y ya no: I used to live in Chicago. Negativa: didn't use to. Pregunta: Did you use to…?",
      "used to + verb = something you did before but not now: I used to live in Chicago. Negative: didn't use to. Question: Did you use to…?"
    ], [
      M("I ___ live in Chicago, but now I live in LA.", "used to", ["use to", "am used to"], ["Hábito o estado del pasado: used to + verbo.", "Past habit or state: used to + verb."], { "am used to": ["be used to = estar acostumbrado. Aquí es used to (antes).", "be used to = be accustomed to. Here it's used to (before)."] }),
      M("She didn't ___ like coffee.", "use to", ["used to", "uses to"], ["Con didn't, sin -d: didn't use to.", "With didn't, no -d: didn't use to."], { "used to": ["Después de didn't el verbo vuelve a la forma base: use to.", "After didn't, the verb goes back to the base form: use to."] }),
      M("___ you use to play in a band?", "Did", ["Do", "Were"], ["Pregunta en pasado: Did you use to…?", "Past question: Did you use to…?"]),
      M("We used to ___ out every weekend.", "go", ["going", "went"], ["used to + verbo base: go.", "used to + base verb: go."]),
      W(["He ___ (be) shy, but now he's very confident.", "He ___ (be) shy, but now he's very confident."], ["used to be"], ["Antes sí, ahora no → used to be.", "Before yes, now no → used to be."]),
      W(["I ___ (not / have) a car when I was young.", "I ___ (not / have) a car when I was young."], ["didn't use to have", "did not use to have"], ["Negativa: didn't use to + verbo.", "Negative: didn't use to + verb."]),
      W(["They ___ (live) near the lake.", "They ___ (live) near the lake."], ["used to live"], ["used to + live.", "used to + live."])
    ]),
    S(["Pasado o presente", "Past or present"], ["¿Qué tiempo verbal necesita la frase?", "Which tense does the sentence need?"], [
      M("When I was 20, I ___ in a small apartment.", "lived", ["live", "am living"], ["When I was 20 → pasado: lived.", "When I was 20 → past: lived."]),
      M("Now I ___ in a big city.", "live", ["lived", "used to live"], ["Now → presente: live.", "Now → present: live."], { "used to live": ["used to habla del pasado. Con now: live.", "used to is about the past. With now: live."] }),
      M("I ___ my old friends a lot.", "miss", ["lose", "lost"], ["miss = extrañar.", "miss = feel sad because someone is not with you."], { lose: ["lose = perder. Extrañar = miss.", "lose = perder. Extrañar = miss."] }),
      M("Every time I go back home, I ___ young again.", "feel", ["felt", "feels"], ["Every time + presente (hábito): I feel.", "Every time + present (habit): I feel."])
    ]),
    S(["Vocabulario para hablar de la canción", "Vocabulary to talk about the song"], ["Elige el significado.", "Choose the meaning."], [
      M("nostalgia", "nostalgia (extrañar el pasado)", ["dolor de cabeza", "nuevo comienzo"], ["Feeling nostalgic = extrañar una época.", "Feeling nostalgic = missing an old time."]),
      M("hometown", "ciudad natal", ["centro de la ciudad", "pueblo vecino"], ["hometown = donde creciste.", "hometown = where you grew up."]),
      M("to go back", "volver / regresar", ["ir hacia atrás de espaldas", "devolver"], ["go back = regresar a un lugar.", "go back = return to a place."]),
      M("to miss", "extrañar", ["perder", "fallar"], ["I miss you = te extraño (también puede ser «fallar» un tiro).", "I miss you = I feel sad you're not here."]),
      M("youth", "juventud", ["tú", "jugo"], ["youth = la época de joven.", "youth = the time when you are young."])
    ])
  ]);
  end.speaking = speak([
    { q: "Is there a place that reminds you of your youth?", hint: ["… reminds me of… / When I go there, I feel…", "… reminds me of… / When I go there, I feel…"],
      a: ["My grandmother's house reminds me of my childhood.", "When I go back to my hometown, I feel young again.", "The beach near my school reminds me of my friends."] },
    { q: "What did you use to do when you were a teenager?", hint: ["I used to… / I didn't use to…", "I used to… / I didn't use to…"],
      a: ["I used to play soccer every afternoon.", "I used to listen to rock music all day.", "I didn't use to like vegetables, but now I love them."] },
    { q: "How are you different now from 10 years ago?", hint: ["I used to…, but now I…", "I used to…, but now I…"],
      a: ["I used to be very shy, but now I talk to everybody.", "I used to live with my parents, but now I live alone.", "I used to work at night; now I have a normal schedule."] },
    { q: "Do you think nostalgia is a good or a bad feeling?", hint: ["Da tu opinión y una razón.", "Give your opinion and a reason."],
      a: ["I think it's both: it's nice to remember, but it can be sad.", "It's good because it reminds us of what's important.", "It's bad when you live in the past and forget the present."] }
  ]);

  // ——— Ed Sheeran · Shivers ———
  const shiv = T("song-shivers", ["Canción: Shivers (Ed Sheeran)", "Song: Shivers (Ed Sheeran)"], "A2–B1",
    ["Sentimientos, make + persona + verbo y wanna / gonna con una canción.", "Feelings, make + person + verb and wanna / gonna with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿Qué tipo de canción es?", "What kind of song is it?"], "A happy song to dance to", ["A sad song about goodbye", "A song about a city", "A song about work"], ["Es alegre y bailable.", "It's happy and good for dancing."]),
      M(["¿Qué siente el cantante?", "How does the singer feel?"], "Very attracted to someone", ["Bored", "Angry with a friend", "Tired of dancing"], ["Está muy atraído por alguien.", "He's very attracted to someone."]),
      M(["«Shivers» significa…", "“Shivers” means…"], "Escalofríos", ["Estrellas", "Sombras", "Zapatos"], ["shiver = temblar / escalofrío (de frío, miedo o emoción).", "shiver = shake a little (from cold, fear or excitement)."]),
      M(["Aquí, los escalofríos vienen de…", "Here, the shivers come from…"], "Emotion and excitement", ["Cold weather", "Fear of the dark", "Being sick"], ["Es la emoción de estar con esa persona.", "It's the excitement of being with that person."]),
      M(["¿Qué quiere el cantante?", "What does the singer want?"], "To be with that person all the time", ["To go home early", "To find a new job", "To travel alone"], ["Quiere estar con ella todo el tiempo.", "He wants to be with her all the time."])
    ]),
    S(["Gramática: make + persona + verbo / adjetivo", "Grammar: make + person + verb / adjective"], [
      "make + persona + verbo (sin to) = hacer que alguien haga algo: You make me smile. make + persona + adjetivo: You make me happy.",
      "make + person + verb (no to) = cause someone to do something: You make me smile. make + person + adjective: You make me happy."
    ], [
      M("Music makes me ___ good.", "feel", ["to feel", "feeling"], ["make + persona + verbo sin to: makes me feel.", "make + person + base verb: makes me feel."], { "to feel": ["Después de make + persona, el verbo va sin to.", "After make + person, the verb has no to."] }),
      M("My friends always make me ___.", "laugh", ["to laugh", "laughing"], ["make me laugh (sin to).", "make me laugh (no to)."]),
      M("This song ___ me want to dance.", "makes", ["make", "is make"], ["This song = it → makes.", "This song = it → makes."]),
      M("Cold weather makes me ___.", "tired", ["tiredly", "to tired"], ["make + persona + adjetivo: tired.", "make + person + adjective: tired."]),
      W(["You make me ___ (smile).", "You make me ___ (smile)."], ["smile"], ["make me + smile.", "make me + smile."]),
      W(["She ___ (make) me happy.", "She ___ (make) me happy."], ["makes"], ["she → makes.", "she → makes."]),
      W(["Scary movies make me ___ (scream).", "Scary movies make me ___ (scream)."], ["scream"], ["make me + scream.", "make me + scream."])
    ]),
    S(["Inglés informal: wanna / gonna", "Informal English: wanna / gonna"], ["Elige la forma completa.", "Choose the full form."], [
      M("I wanna dance = I ___ dance.", "want to", ["going to", "want"], ["wanna = want to.", "wanna = want to."]),
      M("I'm gonna call you = I'm ___ call you.", "going to", ["want to", "got to"], ["gonna = going to.", "gonna = going to."]),
      M("Do you wanna come? = Do you ___ come?", "want to", ["want", "going to"], ["wanna = want to.", "wanna = want to."]),
      M(["¿Cuándo se usa wanna / gonna?", "When do we use wanna / gonna?"], "In speaking and songs (informal)", ["In formal emails", "In written exams"], ["Son formas habladas e informales.", "They are spoken, informal forms."])
    ]),
    S(["Vocabulario para hablar de la canción", "Vocabulary to talk about the song"], ["Elige el significado.", "Choose the meaning."], [
      M("to shiver", "temblar / tener escalofríos", ["brillar", "gritar"], ["shiver = temblar un poco.", "shiver = shake a little."]),
      M("to be attracted to someone", "sentirse atraído por alguien", ["estar atrasado", "atraer clientes"], ["attracted = atraído.", "attracted = you like someone a lot."]),
      M("dance floor", "pista de baile", ["piso de la casa", "clase de baile"], ["the dance floor = donde se baila.", "the dance floor = where people dance."]),
      M("excited", "emocionado", ["excitado (solo sexual)", "cansado"], ["excited = emocionado (falso amigo).", "excited = very happy about something."], { "excitado (solo sexual)": ["Falso amigo: excited = emocionado.", "False friend: excited = emocionado."] }),
      M("to hold hands", "tomarse de la mano", ["esperar las manos", "lavarse las manos"], ["hold hands = ir de la mano.", "hold hands = take each other's hands."])
    ])
  ]);
  shiv.speaking = speak([
    { q: "What gives you shivers?", hint: ["… gives me shivers / I get shivers when…", "… gives me shivers / I get shivers when…"],
      a: ["Horror movies give me shivers.", "I get shivers when I hear my favorite song live.", "Cold water gives me shivers."] },
    { q: "What makes you happy?", hint: ["… makes me happy / … makes me smile.", "… makes me happy / … makes me smile."],
      a: ["My dog makes me happy.", "Sunny days make me smile.", "Good music makes me feel great."] },
    { q: "Do you like dancing? Where do you like to dance?", hint: ["I like dancing at… / I don't like dancing because…", "I like dancing at… / I don't like dancing because…"],
      a: ["Yes, I love dancing at weddings.", "I like dancing at home in the kitchen.", "Not really. I feel shy on the dance floor."] },
    { q: "What do you wanna do this weekend?", hint: ["I wanna… / I'm gonna…", "I wanna… / I'm gonna…"],
      a: ["I wanna go to the beach.", "I'm gonna visit my family.", "I wanna sleep and watch movies."] }
  ]);

  const fc = T("song-final-countdown", ["Canción: The Final Countdown (Europe)", "Song: The Final Countdown (Europe)"], "A2–B1",
    ["Planes con el presente continuo, futuro con will y vocabulario del espacio con una canción.", "Plans with the present continuous, future with will and space vocabulary with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿De qué trata la canción?", "What is the song about?"], "People leaving Earth for another planet", ["A football match", "A party on the beach", "A love story at school"], ["Se van de la Tierra en una nave.", "They are leaving Earth in a spaceship."]),
      M(["¿Qué es «the final countdown»?", "What is “the final countdown”?"], "The last seconds before the launch", ["The end of a concert", "A math test", "A new year party"], ["countdown = cuenta regresiva (10, 9, 8…).", "countdown = counting down (10, 9, 8…)."]),
      M(["¿Cómo se sienten al irse?", "How do they feel about leaving?"], "Excited but also a little sad", ["Only angry", "Bored", "Completely happy, no doubts"], ["Hay emoción y nostalgia a la vez.", "There's excitement and nostalgia at the same time."]),
      M(["¿Qué se preguntan?", "What do they wonder?"], "If things will ever be the same again", ["What time it is", "Where their keys are", "Who won the game"], ["Se preguntan si algo volverá a ser igual.", "They wonder if anything will be the same again."]),
      M(["¿De qué época es la canción?", "When is the song from?"], "The 1980s", ["The 1960s", "The 2000s", "The 2020s"], ["Es de 1986.", "It's from 1986."])
    ]),
    S(["Gramática: presente continuo para planes", "Grammar: present continuous for plans"], [
      "Usamos am / is / are + -ing para planes ya decididos en el futuro: We're leaving tomorrow. I'm meeting Ana on Friday.",
      "We use am / is / are + -ing for future plans that are already decided: We're leaving tomorrow. I'm meeting Ana on Friday."
    ], [
      M("We ___ for Paris next Monday. The tickets are booked.", "are leaving", ["leave", "leaving"], ["Plan decidido → are leaving.", "Fixed plan → are leaving."], { "leaving": ["Falta el verbo be: we are leaving.", "You need be: we are leaving."] }),
      M("I ___ my grandma this weekend.", "am visiting", ["visiting", "am visit"], ["am + verbo-ing.", "am + verb-ing."]),
      M(["¿Cuál habla de un plan futuro?", "Which one is about a future plan?"], "She's flying to Rome on Sunday.", ["She's flying a kite right now.", "She flies every week."], ["«on Sunday» indica el futuro.", "“on Sunday” shows the future."]),
      W(["They ___ (move) to a new house in June.", "They ___ (move) to a new house in June."], ["are moving", "'re moving"], ["they → are + moving.", "they → are + moving."]),
      W(["What ___ you ___ (do) tonight?", "What ___ you ___ (do) tonight?"], ["are doing", "are you doing"], ["Pregunta: What are you doing tonight?", "Question: What are you doing tonight?"])
    ]),
    S(["Gramática: will para predicciones y preguntas", "Grammar: will for predictions and questions"], [
      "will + verbo para predicciones o dudas sobre el futuro. Pregunta: Will + sujeto + verbo? Negativa: won't.",
      "will + verb for predictions or doubts about the future. Question: Will + subject + verb? Negative: won't."
    ], [
      M("___ things ever be the same?", "Will", ["Are", "Do"], ["Pregunta de futuro → Will.", "Future question → Will."]),
      M("I think it ___ rain tomorrow.", "will", ["is", "going"], ["Predicción → will rain.", "Prediction → will rain."]),
      M("Don't worry, I ___ forget you.", "won't", ["don't", "not will"], ["won't = will not.", "won't = will not."], { "not will": ["La negativa es will not → won't.", "The negative is will not → won't."] }),
      W(["___ you miss me? (¿Me vas a extrañar?)", "___ you miss me?"], ["will"], ["Will you miss me?", "Will you miss me?"])
    ]),
    S(["Vocabulario: el espacio y los viajes", "Vocabulary: space and travel"], ["Elige el significado.", "Choose the meaning."], [
      M("countdown", "cuenta regresiva", ["cuenta bancaria", "cuesta abajo"], ["10, 9, 8… = a countdown.", "10, 9, 8… = a countdown."]),
      M("spaceship", "nave espacial", ["barco de vapor", "estación de tren"], ["space + ship.", "space + ship."]),
      M("to head for", "ir rumbo a", ["tener dolor de cabeza", "ser el jefe"], ["We're heading for Venus = vamos rumbo a Venus.", "heading for = going towards."]),
      M("to say goodbye", "despedirse", ["saludar", "decir que sí"], ["goodbye = adiós.", "goodbye = what you say when you leave."]),
      M("to miss (a place)", "extrañar", ["perder el bus", "fallar el tiro"], ["Aquí miss = extrañar.", "Here miss = feel sad you're not there."])
    ])
  ]);
  fc.speaking = speak([
    { q: "What are you doing next weekend?", hint: ["I'm… / I'm going to…", "I'm… / I'm going to…"],
      a: ["I'm visiting my parents.", "I'm playing football on Saturday.", "I'm staying at home and resting."] },
    { q: "Would you like to travel to space? Why or why not?", hint: ["I'd love to… because… / No, because…", "I'd love to… because… / No, because…"],
      a: ["Yes, I'd love to see the Earth from space.", "No, because I'm afraid of flying.", "Maybe, but only for a short trip."] },
    { q: "What would you miss if you left your country?", hint: ["I'd miss… / I think I'll miss…", "I'd miss… / I think I'll miss…"],
      a: ["I'd miss my family and my friends.", "I'd miss the food, especially arepas.", "I think I'll miss the weather."] },
    { q: "Do you think life will be very different in 20 years?", hint: ["I think… will… / I don't think… will…", "I think… will… / I don't think… will…"],
      a: ["I think robots will do a lot of jobs.", "I don't think people will live on Mars.", "Cars will probably fly."] }
  ]);

  // ——— Calvin Harris ft. John Newman · Blame ———
  const blame = T("song-blame", ["Canción: Blame (Calvin Harris)", "Song: Blame (Calvin Harris)"], "A2–B1",
    ["Imperativos, blame something on someone y pronombres objeto con una canción.", "Imperatives, blame something on someone and object pronouns with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿De qué trata la canción?", "What is the song about?"], "A man who did something wrong and doesn't want the blame", ["A trip to the mountains", "A birthday party for a friend", "A person looking for a new job"], ["Hizo algo malo con otra mujer y no quiere aceptar la culpa.", "He did something wrong with another woman and doesn't want to accept the blame."]),
      M(["¿Por qué no puede dormir al principio?", "Why can't he sleep at the beginning?"], "He feels guilty", ["He drank too much coffee", "The music is too loud", "He has to work early"], ["Siente culpa (guilt) y le duele por dentro.", "He feels guilt and he's hurting inside."]),
      M(["¿A qué le echa la culpa?", "What does he blame?"], "The night", ["His mother", "His car", "The weather"], ["Pide que culpen a la noche, no a él.", "He asks for the night to be blamed, not him."]),
      M(["¿Qué excusa pone?", "What excuse does he give?"], "He says he had no choice", ["He says he was sick", "He says he forgot", "He says it was a joke"], ["Dice que lo manipularon y que no tuvo opción.", "He says he was manipulated and had no choice."]),
      M(["¿Qué hace al final?", "What does he do at the end?"], "He says sorry and promises to be better", ["He leaves the city", "He gets angry and shouts", "He goes back to sleep"], ["Pide perdón y promete: I'll be better.", "He apologizes and promises: I'll be better."]),
      M(["¿Qué tipo de música es?", "What kind of music is it?"], "Electronic dance music", ["Classical music", "Country music", "Jazz"], ["Calvin Harris es DJ y productor de música electrónica.", "Calvin Harris is an electronic music DJ and producer."])
    ]),
    S(["Gramática: el imperativo", "Grammar: the imperative"], [
      "El imperativo da órdenes o consejos: verbo en forma base (Blame it on the night). Negativo: Don't + verbo (Don't blame me). Sin sujeto.",
      "The imperative gives orders or advice: base verb (Blame it on the night). Negative: Don't + verb (Don't blame me). No subject."
    ], [
      M("___ me, it was the music!", "Don't blame", ["Not blame", "Doesn't blame"], ["Imperativo negativo: Don't + verbo.", "Negative imperative: Don't + verb."], { "Doesn't blame": ["El imperativo siempre usa don't, nunca doesn't.", "The imperative always uses don't, never doesn't."] }),
      M(["¿Cuál es un imperativo?", "Which one is an imperative?"], "Close the door, please.", ["You close the door.", "She closes the door."], ["Empieza con el verbo y no tiene sujeto.", "It starts with the verb and has no subject."]),
      M("___ angry with me. I'm sorry!", "Don't be", ["Not be", "Don't are"], ["Con be: Don't be + adjetivo.", "With be: Don't be + adjective."], { "Don't are": ["Después de don't va la forma base: be.", "After don't use the base form: be."] }),
      W(["___ (call) me tomorrow, OK?", "___ (call) me tomorrow, OK?"], ["call"], ["Imperativo = forma base: Call me tomorrow.", "Imperative = base form: Call me tomorrow."]),
      W(["___ (not / tell) anyone my secret!", "___ (not / tell) anyone my secret!"], ["don't tell", "do not tell"], ["Negativo: Don't tell…", "Negative: Don't tell…"])
    ]),
    S(["Gramática: blame + pronombres objeto", "Grammar: blame + object pronouns"], [
      "blame someone (culpar a alguien) / blame something on someone (echarle la culpa de algo a alguien). Después del verbo van los pronombres objeto: me, you, him, her, it, us, them.",
      "blame someone / blame something on someone. After the verb use object pronouns: me, you, him, her, it, us, them."
    ], [
      M("Don't blame ___. It wasn't my idea!", "me", ["I", "my"], ["Después del verbo → me.", "After the verb → me."], { "I": ["I es sujeto. Después del verbo va me.", "I is a subject. After the verb use me."] }),
      M("She broke the glass, but she blamed it ___ her brother.", "on", ["at", "to"], ["blame something on someone.", "blame something on someone."]),
      M("They lost the game and blamed ___ (the referee).", "him", ["he", "his"], ["the referee = him (objeto).", "the referee = him (object)."]),
      M("Our team was late. The boss blamed ___.", "us", ["we", "our"], ["we → us después del verbo.", "we → us after the verb."]),
      W(["I lost your book. You can blame ___ . (yo)", "I lost your book. You can blame ___ ."], ["me"], ["Pronombre objeto de I → me.", "Object pronoun of I → me."])
    ]),
    S(["Vocabulario: culpa y emociones", "Vocabulary: blame and feelings"], ["Elige el significado.", "Choose the meaning."], [
      M("to blame", "culpar", ["llamar", "brillar"], ["Don't blame me = no me culpes.", "blame = say someone caused a problem."]),
      M("fault", "culpa", ["falda", "fiesta"], ["It's my fault = es mi culpa.", "fault = responsibility for something bad."]),
      M("to hurt someone", "lastimar a alguien", ["cuidar a alguien", "abrazar a alguien"], ["hurt = causar dolor.", "hurt = cause pain."]),
      M("guilt", "sentimiento de culpa", ["guitarra", "regalo"], ["I feel guilty = me siento culpable.", "guilt = the bad feeling after doing something wrong."]),
      M("I had no choice", "no tuve opción", ["no tuve tiempo", "no tuve suerte"], ["choice = opción, elección.", "choice = the possibility to choose."]),
      M("to promise", "prometer", ["proponer", "probar"], ["I promise I'll be better = prometo que voy a ser mejor.", "promise = say you will really do something."])
    ])
  ]);
  blame.speaking = speak([
    { q: "When was the last time you blamed something else for a problem?", hint: ["I blamed… on… / It was because of…", "I blamed… on… / It was because of…"],
      a: ["I was late and I blamed it on the traffic.", "I blamed my phone because I didn't hear the alarm.", "I never blame other things, I say it's my fault."] },
    { q: "Is it easy for you to say “It was my fault”? Why?", hint: ["Yes, because… / No, because…", "Yes, because… / No, because…"],
      a: ["Yes, because I prefer to be honest.", "No, because I feel embarrassed.", "It depends on the situation."] },
    { q: "Give three tips (imperatives) to a friend who made a mistake.", hint: ["Say sorry… / Don't…", "Say sorry… / Don't…"],
      a: ["Say sorry and be honest.", "Don't blame other people.", "Talk to them and fix the problem."] },
    { q: "Do you like dance music? Where do you listen to it?", hint: ["I love… / I don't really like…", "I love… / I don't really like…"],
      a: ["Yes, I listen to it at the gym.", "I like it at parties, not at home.", "Not really, I prefer rock."] }
  ]);

  // ——— Chicago · If You Leave Me Now ———
  const iylmn = T("song-if-you-leave-me-now", ["Canción: If You Leave Me Now (Chicago)", "Song: If You Leave Me Now (Chicago)"], "A2–B1",
    ["Primer condicional, please + imperativo y vocabulario del amor con una canción.", "First conditional, please + imperative and love vocabulary with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿Qué le pide el cantante a su pareja?", "What does the singer ask his partner?"], "Not to leave him", ["To call him later", "To buy a new house", "To go to a concert"], ["Le pide que no se vaya.", "He asks her not to leave."]),
      M(["Según él, ¿qué pasará si ella se va?", "According to him, what will happen if she leaves?"], "She'll take away the most important part of him", ["He'll move to another city", "He'll find a new girlfriend", "He'll be happy"], ["Si se va, se lleva la parte más importante de él.", "If she leaves, she takes the most important part of him."]),
      M(["¿Cómo describe su amor?", "How does he describe their love?"], "Special and hard to find", ["Boring and easy", "New and short", "Funny and silly"], ["Un amor así es difícil de encontrar.", "A love like theirs is hard to find."]),
      M(["¿Qué tipo de canción es?", "What kind of song is it?"], "A slow romantic ballad", ["A fast dance song", "A rap song", "A children's song"], ["Es una balada lenta de 1976.", "It's a slow ballad from 1976."]),
      M(["¿Cómo se siente el cantante?", "How does the singer feel?"], "Sad and worried", ["Angry and loud", "Excited and happy", "Bored"], ["Está triste y preocupado por perderla.", "He's sad and worried about losing her."]),
      M(["¿De qué se arrepentirán mañana?", "What will they regret tomorrow?"], "The things they said today", ["Buying a new car", "Missing a concert", "Moving to a new city"], ["Parece que pelearon: se arrepentirán de lo que se dijeron.", "It seems they had a fight: they'll regret what they said."])
    ]),
    S(["Gramática: el primer condicional", "Grammar: the first conditional"], [
      "Primer condicional = algo posible en el futuro y su resultado: If + presente simple, will / 'll + verbo. If you leave, I'll be sad. La parte con if puede ir al final: I'll be sad if you leave.",
      "First conditional = a possible future situation and its result: If + present simple, will / 'll + verb. If you leave, I'll be sad. The if part can go at the end: I'll be sad if you leave."
    ], [
      M("If you ___ me now, I'll be very sad.", "leave", ["will leave", "left"], ["Después de if → presente simple.", "After if → present simple."], { "will leave": ["No se usa will después de if: If you leave…", "Don't use will after if: If you leave…"] }),
      M("If it rains tomorrow, we ___ at home.", "'ll stay", ["stayed", "staying"], ["Resultado → will / 'll + verbo.", "Result → will / 'll + verb."]),
      M("She ___ the bus tomorrow if she doesn't hurry.", "will miss", ["missed", "is miss"], ["Resultado futuro → will miss.", "Future result → will miss."]),
      M(["¿Cuál es correcta?", "Which one is correct?"], "If he calls, I'll answer.", ["If he will call, I'll answer.", "If he calls, I answer tomorrow."], ["if + presente, will + verbo.", "if + present, will + verb."]),
      W(["If you ___ (study), you'll pass the test.", "If you ___ (study), you'll pass the test."], ["study"], ["Después de if → presente: study.", "After if → present: study."]),
      W(["If we leave now, we ___ (arrive) on time.", "If we leave now, we ___ (arrive) on time."], ["will arrive", "'ll arrive"], ["Resultado → will arrive.", "Result → will arrive."])
    ]),
    S(["Gramática: please + imperativo", "Grammar: please + imperative"], [
      "Para pedir algo con amabilidad: Please + verbo (Please stay). Negativo: Please don't + verbo (Please don't go). Also: Don't go, please.",
      "To ask for something politely: Please + verb (Please stay). Negative: Please don't + verb (Please don't go). Also: Don't go, please."
    ], [
      M("Please ___ go. I need you here.", "don't", ["not", "doesn't"], ["Please don't + verbo.", "Please don't + verb."], { "not": ["Hace falta don't: Please don't go.", "You need don't: Please don't go."] }),
      M("Please ___ with me tonight.", "stay", ["staying", "to stay"], ["Después de please → forma base.", "After please → base form."]),
      M(["¿Cuál es la forma más amable?", "Which one is the most polite?"], "Please wait for me.", ["Wait me.", "You wait."], ["please + verbo + for me.", "please + verb + for me."]),
      W(["Please ___ (not / cry). Everything will be OK.", "Please ___ (not / cry). Everything will be OK."], ["don't cry", "do not cry"], ["Please don't cry.", "Please don't cry."])
    ]),
    S(["Vocabulario: amor y despedidas", "Vocabulary: love and goodbyes"], ["Elige el significado.", "Choose the meaning."], [
      M("to leave someone", "dejar a alguien", ["llevar a alguien", "llamar a alguien"], ["leave = irse / dejar.", "leave = go away from someone."], { "llevar a alguien": ["Ojo: llevar es take. leave es dejar o irse.", "Careful: llevar is take. leave is dejar / irse."] }),
      M("to take away", "llevarse, quitar", ["tomar el desayuno", "tomar una foto"], ["take away = quitar o llevarse algo.", "take away = remove something."]),
      M("hard to find", "difícil de encontrar", ["duro de comer", "fácil de ver"], ["hard = difícil aquí.", "hard = difficult here."]),
      M("to regret", "arrepentirse de", ["regresar", "regalar"], ["We'll regret it = nos vamos a arrepentir.", "regret = feel sorry about something you did."], { "regresar": ["Ojo: regresar es come back. regret es arrepentirse.", "Careful: regresar is come back. regret is arrepentirse."] }),
      M("to slip away", "escaparse, perderse poco a poco", ["resbalar en la calle", "dormirse"], ["let it slip away = dejar que se pierda.", "slip away = be lost slowly."]),
      M("to leave it all behind", "dejarlo todo atrás", ["dejarlo para después", "llevarlo todo"], ["behind = atrás.", "leave behind = go away and not take it with you."])
    ])
  ]);
  iylmn.speaking = speak([
    { q: "What will you do if you have a free day this week?", hint: ["If I have a free day, I'll…", "If I have a free day, I'll…"],
      a: ["If I have a free day, I'll go to the beach.", "If I have a free day, I'll sleep a lot.", "I'll visit my friends if I have time."] },
    { q: "What will happen if you don't practice English for a month?", hint: ["If I don't…, I'll…", "If I don't…, I'll…"],
      a: ["If I don't practice, I'll forget words.", "I'll feel less confident if I stop.", "If I don't practice, my listening will get worse."] },
    { q: "Do you like old songs from the 70s or 80s? Which ones?", hint: ["I love… / My parents listen to…", "I love… / My parents listen to…"],
      a: ["Yes, I love classic rock ballads.", "My parents listen to them in the car.", "Not much, I prefer new music."] },
    { q: "What would you say to someone to ask them to stay?", hint: ["Please don't… / Please stay…", "Please don't… / Please stay…"],
      a: ["Please don't go, I'll miss you.", "Please stay a little longer.", "If you stay, I'll cook dinner for you."] }
  ]);

  // ——— Ricky Montgomery · Mr Loverman ———
  const lover = T("song-mr-loverman", ["Canción: Mr Loverman (Ricky Montgomery)", "Song: Mr Loverman (Ricky Montgomery)"], "B1–B2",
    ["Presente continuo para sentimientos, miss, be supposed to y vocabulario de las emociones con una canción.", "Present continuous for feelings, miss, be supposed to and vocabulary about emotions with a song."], [
    S(["Comprensión", "Comprehension"], ["Escucha la canción y elige la mejor respuesta.", "Listen to the song and choose the best answer."], [
      M(["¿De qué trata la canción?", "What is the song about?"], "A man who is falling apart after a breakup", ["A man who is planning his wedding", "A trip with friends", "A man who wins a prize"], ["Después de una ruptura, está deshecho y extraña a su pareja.", "After a breakup, he's falling apart and misses his partner."]),
      M(["¿Qué extraña el cantante?", "What does the singer miss?"], "His lover", ["His old car", "His job", "His hometown"], ["«I miss my lover» = extraño a mi amor.", "“I miss my lover” = he feels sad without the person he loves."]),
      M(["¿Cómo está su cuerpo al principio?", "How is his body at the beginning?"], "His legs are shaking and he's falling to the floor", ["He's running very fast", "He's sleeping well", "He's dancing happily"], ["Le tiemblan las piernas y va directo al piso.", "His legs are shaking and he's headed for the floor."]),
      M(["¿Por qué se siente así, en parte?", "Partly, why does he feel like this?"], "He drank too much alcohol", ["He ate too much sugar", "He ran a marathon", "He didn't sleep for a week"], ["La letra menciona el alcohol.", "The lyrics mention alcohol."]),
      M(["¿Qué pregunta hace al final?", "What question does he ask near the end?"], "What he's supposed to do without that person", ["Where his keys are", "What time it is", "Who wants to dance"], ["«What am I supposed to do without you?»", "“What am I supposed to do without you?”"]),
      M(["¿Qué juego de palabras hay en el estribillo?", "What's the wordplay in the chorus?"], "“lover, man” and “loverman” sound almost the same", ["“man” and “moon” rhyme", "He says his name backwards", "He sings in two languages"], ["«my lover, man» (hablándole a alguien) y «my loverman» (mi hombre amado) suenan igual.", "“my lover, man” (talking to someone) and “my loverman” sound the same."])
    ]),
    S(["Gramática: presente continuo para lo que sientes ahora", "Grammar: present continuous for what you feel now"], [
      "am / is / are + verbo-ing describe lo que está pasando ahora mismo, también en el cuerpo o en las emociones: I'm shaking. You're cracking up. My head is spinning.",
      "am / is / are + verb-ing describes what is happening right now, also in your body or your feelings: I'm shaking. You're cracking up. My head is spinning."
    ], [
      M("Look at me! My hands ___ .", "are shaking", ["shake", "is shaking"], ["Ahora mismo + plural (hands) → are shaking.", "Right now + plural (hands) → are shaking."], { "is shaking": ["hands es plural → are.", "hands is plural → are."] }),
      M("I can't talk now, I ___ .", "'m crying", ["cry", "cried"], ["Algo que pasa en este momento → I'm crying.", "Happening at this moment → I'm crying."]),
      M(["¿Cuál describe algo que pasa ahora mismo?", "Which one describes something happening right now?"], "She's feeling sad today.", ["She feels sad every Monday.", "She felt sad last year."], ["today + -ing → ahora.", "today + -ing → now."]),
      M("Why ___ you ___ ? Is something funny?", "are / laughing", ["do / laughing", "are / laugh"], ["Pregunta en presente continuo: Why are you laughing?", "Present continuous question: Why are you laughing?"]),
      W(["My heart ___ (beat) so fast right now!", "My heart ___ (beat) so fast right now!"], ["is beating", "'s beating"], ["My heart = it → is beating.", "My heart = it → is beating."]),
      W(["We ___ (not / sleep) well these days.", "We ___ (not / sleep) well these days."], ["aren't sleeping", "are not sleeping", "'re not sleeping"], ["Negativo: aren't + -ing.", "Negative: aren't + -ing."])
    ]),
    S(["Gramática: be supposed to", "Grammar: be supposed to"], [
      "be supposed to + verbo = lo que se espera, lo planeado o lo que «deberías» hacer: I'm supposed to study tonight. What am I supposed to do? (¿Qué se supone que debo hacer?)",
      "be supposed to + verb = what is expected, planned or what you “should” do: I'm supposed to study tonight. What am I supposed to do?"
    ], [
      M("What am I ___ to do without you?", "supposed", ["suppose", "supposing"], ["La forma es be + supposed to.", "The form is be + supposed to."], { "suppose": ["Se dice «supposed» (con -d), aunque casi no se oye.", "It's “supposed” (with -d), even if you can't hear it."] }),
      M("The class ___ supposed to start at 8, but the teacher is late.", "is", ["does", "has"], ["be supposed to → is supposed to.", "be supposed to → is supposed to."]),
      M("You ___ supposed to use your phone in the exam.", "aren't", ["don't", "not"], ["Negativo: aren't supposed to = no se debe.", "Negative: aren't supposed to = it's not allowed."]),
      M(["«I'm supposed to call my mom» significa…", "“I'm supposed to call my mom” means…"], "Se supone que tengo que llamar a mi mamá", ["Supongo que llamé a mi mamá", "Mi mamá me va a llamar"], ["Es algo que debo hacer (lo esperan de mí).", "It's something I should do (it's expected)."]),
      W(["We ___ supposed to be here at 9. We're late!", "We ___ supposed to be here at 9. We're late!"], ["were", "are"], ["En pasado: were supposed to; en presente: are supposed to.", "Past: were supposed to; present: are supposed to."])
    ]),
    S(["Vocabulario: emociones y cuerpo", "Vocabulary: feelings and the body"], ["Elige el significado.", "Choose the meaning."], [
      M("to miss someone", "extrañar a alguien", ["perder a alguien", "equivocarse con alguien"], ["I miss my lover = extraño a mi amor. (I missed the bus = perdí el bus.)", "miss someone = feel sad without them."], { "perder a alguien": ["Con personas, miss = extrañar. «Perder el bus» sí es miss the bus.", "With people, miss = extrañar. “Miss the bus” is perder el bus."] }),
      M("to crack up", "derrumbarse (o reírse sin parar)", ["arreglar algo", "subir rápido"], ["Depende del contexto: llorar/derrumbarse o reír mucho.", "It depends: fall apart, or laugh a lot."]),
      M("shattered", "hecho pedazos", ["muy contento", "bien vestido"], ["Como un vidrio roto: «I've shattered».", "Like broken glass."]),
      M("daft", "tonto, atontado", ["valiente", "rápido"], ["Palabra informal (muy británica).", "Informal word: silly."]),
      M("to shake", "temblar, sacudir", ["compartir", "cocinar"], ["I've got this shake in my legs = me tiemblan las piernas.", "shake = move quickly from side to side."]),
      M("my lover", "mi amor, mi pareja", ["mi amante de la música", "mi amigo"], ["lover = la persona que amas (pareja).", "lover = the person you love (partner)."])
    ])
  ]);
  lover.speaking = speak([
    { q: "Who or what do you miss? Why?", hint: ["I miss… because… / I really miss…", "I miss… because… / I really miss…"],
      a: ["I miss my grandmother because she lives far away.", "I miss my old school friends.", "I really miss the food from my country."] },
    { q: "How are you feeling right now? Use the present continuous.", hint: ["Right now I'm feeling… / I'm thinking about…", "Right now I'm feeling… / I'm thinking about…"],
      a: ["Right now I'm feeling a bit tired.", "I'm feeling happy because I'm learning a song.", "I'm thinking about my weekend plans."] },
    { q: "What are you supposed to do this week that you don't want to do?", hint: ["I'm supposed to…, but…", "I'm supposed to…, but…"],
      a: ["I'm supposed to clean my room, but I'm lazy.", "I'm supposed to go to the dentist.", "I'm supposed to finish a project at work."] },
    { q: "What advice would you give to someone after a breakup?", hint: ["You should… / Don't… / Try to…", "You should… / Don't… / Try to…"],
      a: ["You should talk to your friends.", "Don't call your ex every day.", "Try to do things you enjoy."] }
  ]);

  window.YEB_EXERCISES.push(care, night, end, shiv, fc, blame, iylmn, lover);
})();
