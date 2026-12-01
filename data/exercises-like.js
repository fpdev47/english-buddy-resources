/*
  Tema «Like / don't like + sustantivos o verbos» (Unidad 1, lección 8: I like parties!).
  Sujeto + (don't / doesn't) like(s) + sustantivo en plural o verbo (to walk / walking).
  Preguntas: What do / does + sujeto + like? Lo mismo con love y hate.
  Formato: ver data/groups.js. «speaking» = preguntas para responder en voz alta, con respuestas
  modelo escondidas detrás de «Help / Ayuda» (no cuentan en el progreso).
*/
(function () {
  const { M, W, S, T } = window.YEB_X;
  const ASK = (n) => [`(${n}) ¿Cuál va aquí?`, `(${n}) Which one goes here?`];
  const FIND = ["¿Qué parte está mal?", "Which part is wrong?"];
  const topic = T("like-dislike", ["Like / don't like + sustantivos o verbos", "Like / don't like + nouns or verbs"], "A1", ["I like parties. She doesn't like cooking.", "I like parties. She doesn't like cooking."], [

    S(["Lectura: What do you like?", "Reading: What do you like?"], [
      "Lee la conversación y elige la forma correcta en cada número. Toca un círculo para ir a su pregunta.",
      "Read the conversation and choose the correct form for each number. Tap a circle to go to its question."
    ], [
      M(ASK(1), "like", ["likes", "liking"], ["I → like (sin -s).", "I → like (no -s)."], { likes: ["Con I no se agrega -s: I like.", "With I there's no -s: I like."] }),
      M(ASK(2), "languages", ["language", "the languages"], ["Hablando en general → plural: languages.", "Talking in general → plural: languages."]),
      M(ASK(3), "Do you like", ["Does you like", "You like do"], ["Pregunta con you → Do you like…?", "Question with you → Do you like…?"], { "Does you like": ["Does solo va con he, she, it. Con you: Do.", "Does is only for he, she, it. With you: Do."] }),
      M(ASK(4), "to play", ["play", "plays"], ["like + to + verbo (o -ing): like to play / like playing.", "like + to + verb (or -ing): like to play / like playing."], { play: ["Después de like, el verbo va con to o con -ing: to play.", "After like, the verb takes to or -ing: to play."] }),
      M(ASK(5), "don't like", ["doesn't like", "not like"], ["I → don't like.", "I → don't like."], { "doesn't like": ["doesn't es para he, she, it. Con I: don't.", "doesn't is for he, she, it. With I: don't."] }),
      M(ASK(6), "doesn't like", ["don't like", "doesn't likes"], ["My brother = he → doesn't like (sin -s en like).", "My brother = he → doesn't like (no -s on like)."], { "doesn't likes": ["Después de doesn't, like va sin -s.", "After doesn't, like has no -s."] }),
      M(ASK(7), "likes", ["like", "is like"], ["He → likes (con -s).", "He → likes (with -s)."], { "is like": ["«is like» significa «se parece a». Aquí es likes.", "“is like” means “is similar to”. Here it's likes."] }),
      M(ASK(8), "doing", ["do", "does"], ["likes + -ing: likes doing physical activities.", "likes + -ing: likes doing physical activities."])
    ].map((it, i) => Object.assign(it, {
      quote: [
        "B: I [[like]] sports, music and languages.",
        "B: I like sports, music and [[languages]].",
        "B: Nice. [[Do you like]] to play videogames?",
        "B: Nice. Do you like [[to play]] videogames?",
        "A: Yeah. But I [[don't like]] to play videogames all the time.",
        "B: I understand. My brother [[doesn't like]] videogames at all.",
        "B: Well, he only [[likes]] doing physical activities.",
        "B: Well, he only likes [[doing]] physical activities."
      ][i]
    })), {
      story: "A: What do you like?\n\nB: I (1) like sports, music and (2) languages. What about you?\n\nA: Well, I like food, movies and cars.\n\nB: Nice. (3) Do you like (4) to play videogames?\n\nA: Yeah. But I (5) don't like to play videogames all the time.\n\nB: I understand. My brother (6) doesn't like videogames at all (= nada, para nada).\n\nA: Why?\n\nB: Well, he only (7) likes (8) doing physical activities."
    }),

    S(["Like, likes, don't, doesn't", "Like, likes, don't, doesn't"], [
      "I / you / we / they → like · don't like. He / she / it → likes · doesn't like. Para cosas en general, usa el plural: I like parties.",
      "I / you / we / they → like · don't like. He / she / it → likes · doesn't like. For things in general, use the plural: I like parties."
    ], [
      M("I ___ my job.", "like", ["likes", "liking", "am like"], ["I → like.", "I → like."], { "am like": ["No se usa am con like: I like my job.", "Don't use am with like: I like my job."] }),
      M("She ___ Italian food.", "likes", ["like", "is like", "likeds"], ["She → likes.", "She → likes."], { like: ["Con she, el verbo lleva -s: likes.", "With she, the verb takes -s: likes."] }),
      M("We ___ Canada. It's beautiful!", "like", ["likes", "are like", "liking"], ["We → like.", "We → like."]),
      M("My cat ___ cookies.", "likes", ["like", "do like", "liking"], ["My cat = it → likes.", "My cat = it → likes."]),
      M("I like ___.", "parties", ["party", "a parties", "the party"], ["En general → plural: I like parties.", "In general → plural: I like parties."], { party: ["Para hablar en general se usa el plural: parties.", "To talk in general, use the plural: parties."] }),
      M("They like ___.", "movies", ["movie", "a movie", "the movie"], ["En general → plural: movies.", "In general → plural: movies."]),
      M("I ___ fish.", "don't like", ["doesn't like", "not like", "no like"], ["I → don't like.", "I → don't like."], { "no like": ["En inglés no se dice «no like»: I don't like.", "We don't say “no like”: I don't like."] }),
      M("He ___ classical music.", "doesn't like", ["don't like", "doesn't likes", "not likes"], ["He → doesn't like.", "He → doesn't like."], { "doesn't likes": ["Con doesn't, like va sin -s.", "With doesn't, like has no -s."] }),
      M("My parents ___ loud music.", "don't like", ["doesn't like", "don't likes", "not like"], ["My parents = they → don't like.", "My parents = they → don't like."]),
      M("Sara ___ airports. She gets nervous.", "doesn't like", ["don't like", "no likes", "isn't like"], ["Sara = she → doesn't like.", "Sara = she → doesn't like."]),
      M("I like ___ in the park.", "walking", ["walk", "walks", "walked"], ["like + -ing: walking (o like to walk).", "like + -ing: walking (or like to walk)."]),
      M("My brother likes ___.", "to cook", ["cook", "cooks", "to cooking"], ["like + to + verbo: to cook (o cooking).", "like + to + verb: to cook (or cooking)."], { "to cooking": ["Es to cook o cooking, no las dos juntas.", "It's to cook or cooking, not both together."] }),
      M("___ do you like?", "What", ["Who", "Do", "Does"], ["Pregunta: What do you like?", "Question: What do you like?"]),
      M("What ___ your sister like?", "does", ["do", "is", "likes"], ["she → What does she like?", "she → What does she like?"], { do: ["your sister = she → does.", "your sister = she → does."] }),
      M("What does he ___?", "like", ["likes", "liking", "to like"], ["Después de does, like va sin -s.", "After does, like has no -s."], { likes: ["Con does, el verbo va sin -s: What does he like?", "With does, the verb has no -s: What does he like?"] }),
      M("I love ___ to music.", "listening", ["listen", "listens", "to listening"], ["love también va con -ing (o to): listening.", "love also takes -ing (or to): listening."]),
      M("She hates ___ the dishes.", "washing", ["wash", "washes", "to washing"], ["hate + -ing: washing (o to wash).", "hate + -ing: washing (or to wash)."])
    ]),

    S(["Completa la frase", "Complete the sentence"], [
      "Escribe la forma correcta con el verbo entre paréntesis.",
      "Write the correct form using the verb in brackets."
    ], [
      W("My sister ___ (like) dogs.", ["likes"], ["she → likes.", "she → likes."]),
      W("I ___ (not / like) buses.", ["don't like", "do not like"], ["I → don't like.", "I → don't like."]),
      W("He ___ (not / like) baths.", ["doesn't like", "does not like"], ["he → doesn't like.", "he → doesn't like."]),
      W("We ___ (love) languages.", ["love"], ["we → love.", "we → love."]),
      W("You ___ (not / like) drama movies.", ["don't like", "do not like"], ["you → don't like.", "you → don't like."]),
      W("What ___ they like?", ["do"], ["they → do.", "they → do."]),
      W("Tom ___ (hate) jeans.", ["hates"], ["Tom = he → hates.", "Tom = he → hates."]),
      W("I like ___ (cook) on weekends.", ["cooking", "to cook"], ["like + cooking / to cook.", "like + cooking / to cook."])
    ]),

    S(["Encuentra el error", "Find the mistake"], [
      "Cada frase tiene un error. Toca la parte equivocada.",
      "Each sentence has one mistake. Tap the wrong part."
    ], [
      M(FIND[0], "like", ["My brother", "videogames"], ["He → likes: My brother likes videogames.", "He → likes: My brother likes videogames."]),
      M(FIND[0], "doesn't likes", ["She", "cookies"], ["Después de doesn't, like va sin -s: She doesn't like cookies.", "After doesn't, no -s: She doesn't like cookies."]),
      M(FIND[0], "the movie", ["I like"], ["En general → plural: I like movies.", "In general → plural: I like movies."]),
      M(FIND[0], "no like", ["We", "fish"], ["We don't like fish.", "We don't like fish."]),
      M(FIND[0], "don't like", ["My mom", "loud music"], ["My mom = she → doesn't like.", "My mom = she → doesn't like."]),
      M(FIND[0], "do", ["What", "she like?"], ["she → What does she like?", "she → What does she like?"]),
      M(FIND[0], "likes", ["What does he"], ["Con does, like va sin -s: What does he like?", "With does, no -s: What does he like?"]),
      M(FIND[0], "play", ["They like", "soccer"], ["like + to play / playing: They like playing soccer.", "like + to play / playing: They like playing soccer."]),
      M(FIND[0], "is like", ["My dad", "baseball"], ["My dad likes baseball. «is like» = «se parece a».", "My dad likes baseball. “is like” = “is similar to”."]),
      M(FIND[0], "to cooking", ["I love"], ["to cook o cooking, no las dos: I love cooking.", "to cook or cooking, not both: I love cooking."])
    ].map((it, i) => Object.assign(it, {
      quote: [
        "My brother like videogames.",
        "She doesn't likes cookies.",
        "I like the movie.",
        "We no like fish.",
        "My mom don't like loud music.",
        "What do she like?",
        "What does he likes?",
        "They like play soccer.",
        "My dad is like baseball.",
        "I love to cooking."
      ][i],
      en: Object.assign(it.en || {}, { q: FIND[1] })
    })))
    ,
    S(["De positivo a negativo", "From positive to negative"], [
      "Escribe la frase en negativo. I / you / we / they → don't like. He / she / it → doesn't like (y like va sin -s).",
      "Write the sentence in the negative. I / you / we / they → don't like. He / she / it → doesn't like (and like has no -s)."
    ], [
      W("I like fish. → I ___ fish.", ["don't like", "do not like", "I don't like fish", "I do not like fish"], ["I → don't like.", "I → don't like."]),
      W("She likes cookies. → She ___ cookies.", ["doesn't like", "does not like", "She doesn't like cookies", "She does not like cookies"], ["likes → doesn't like (sin -s).", "likes → doesn't like (no -s)."]),
      W("We like loud music. → ___", ["We don't like loud music", "We do not like loud music"], ["We → don't like.", "We → don't like."]),
      W("My brother likes videogames. → ___", ["My brother doesn't like videogames", "My brother does not like videogames"], ["My brother = he → doesn't like.", "My brother = he → doesn't like."]),
      W("They like airports. → ___", ["They don't like airports", "They do not like airports"], ["They → don't like.", "They → don't like."]),
      W("My cat likes baths. → ___", ["My cat doesn't like baths", "My cat does not like baths"], ["My cat = it → doesn't like.", "My cat = it → doesn't like."]),
      W("You like drama movies. → ___", ["You don't like drama movies", "You do not like drama movies"], ["You → don't like.", "You → don't like."]),
      W("Sara loves cooking. → ___", ["Sara doesn't love cooking", "Sara does not love cooking"], ["loves → doesn't love. Igual que like.", "loves → doesn't love. Same as like."]),
      W("I like to walk in the park. → ___", ["I don't like to walk in the park", "I do not like to walk in the park"], ["I → don't like to walk.", "I → don't like to walk."]),
      W("My parents like classical music. → ___", ["My parents don't like classical music", "My parents do not like classical music"], ["My parents = they → don't like.", "My parents = they → don't like."]),
      W("He hates buses. → ___", ["He doesn't hate buses", "He does not hate buses"], ["hates → doesn't hate.", "hates → doesn't hate."]),
      W("Tom and I like jeans. → ___", ["Tom and I don't like jeans", "Tom and I do not like jeans"], ["Tom and I = we → don't like.", "Tom and I = we → don't like."])
    ]),
    S(["De negativo a positivo", "From negative to positive"], [
      "Escribe la frase en positivo. Quita don't / doesn't. Con he / she / it, el verbo vuelve a llevar -s: doesn't like → likes.",
      "Write the sentence in the positive. Remove don't / doesn't. With he / she / it, the verb takes -s again: doesn't like → likes."
    ], [
      W("I don't like buses. → I ___ buses.", ["like", "I like buses"], ["don't like → like.", "don't like → like."]),
      W("He doesn't like classical music. → He ___ classical music.", ["likes", "He likes classical music"], ["doesn't like → likes (vuelve la -s).", "doesn't like → likes (the -s comes back)."]),
      W("We don't like baths. → ___", ["We like baths"], ["We → like.", "We → like."]),
      W("My sister doesn't like dogs. → ___", ["My sister likes dogs"], ["My sister = she → likes.", "My sister = she → likes."]),
      W("They don't like parties. → ___", ["They like parties"], ["They → like.", "They → like."]),
      W("It doesn't like cookies. → ___", ["It likes cookies"], ["It → likes.", "It → likes."]),
      W("You don't like jeans. → ___", ["You like jeans"], ["You → like.", "You → like."]),
      W("My dad doesn't love cooking. → ___", ["My dad loves cooking"], ["doesn't love → loves.", "doesn't love → loves."]),
      W("I don't like to play videogames. → ___", ["I like to play videogames"], ["don't like to play → like to play.", "don't like to play → like to play."]),
      W("Mary doesn't hate airports. → ___", ["Mary hates airports"], ["doesn't hate → hates.", "doesn't hate → hates."]),
      W("My friends don't like drama movies. → ___", ["My friends like drama movies"], ["My friends = they → like.", "My friends = they → like."]),
      W("She doesn't like walking. → ___", ["She likes walking"], ["doesn't like → likes.", "doesn't like → likes."])
    ])
  ]);

  // Speaking: answer out loud. The model answers are hidden behind «Help» (they don't count in the progress).
  topic.speaking = {
    title: { es: "Speaking: responde en voz alta", en: "Speaking: answer out loud" },
    instructions: {
      es: "Lee la pregunta (o escúchala), piensa y responde en voz alta con frases completas. Si te trabas, abre «Ayuda» para ver respuestas modelo.",
      en: "Read the question (or listen to it), think and answer out loud in full sentences. If you get stuck, open «Help» to see model answers."
    },
    items: [
      { q: "What do you like?", hint: ["Di tres cosas que te gustan (en plural).", "Say three things you like (in plural)."],
        a: ["I like music, movies and Italian food.", "I like sports, books and coffee.", "I really like dogs, beaches and parties."] },
      { q: "What do you like to do on weekends?", hint: ["Usa like + to + verbo o like + -ing.", "Use like + to + verb or like + -ing."],
        a: ["On weekends, I like to sleep late and watch movies.", "I like going to the park with my family.", "I like cooking a big breakfast on Saturdays."] },
      { q: "What do you like to do when you travel?", hint: ["Piensa en lugares, comida y actividades.", "Think about places, food and activities."],
        a: ["When I travel, I like to try the local food.", "I like visiting museums and taking pictures.", "I like walking around the city and meeting people."] },
      { q: "What does your best friend like?", hint: ["Cuidado: he / she → likes.", "Careful: he / she → likes."],
        a: ["My best friend likes soccer and videogames.", "She likes reading and going to concerts.", "He likes cars, but he doesn't like airports."] },
      { q: "What do you hate to do on weekends?", hint: ["hate + to + verbo o hate + -ing.", "hate + to + verb or hate + -ing."],
        a: ["I hate to wake up early on weekends.", "I hate cleaning the house on Sundays.", "I hate doing homework on Saturday nights."] },
      { q: "What do you love doing on your days off?", hint: ["love + -ing. Days off = días libres.", "love + -ing."],
        a: ["On my days off, I love sleeping and watching series.", "I love going to the beach with my friends.", "I love cooking for my family."] },
      { q: "What food don't you like?", hint: ["Usa I don't like + plural o un sustantivo incontable.", "Use I don't like + plural or an uncountable noun."],
        a: ["I don't like fish or mushrooms.", "I don't like spicy food.", "I don't like onions at all."] },
      { q: "What kind of music do you like? What music don't you like?", hint: ["Una afirmativa y una negativa.", "One affirmative and one negative."],
        a: ["I like pop and reggaeton, but I don't like heavy metal.", "I love classical music. I don't like loud music.", "I like rock, but I don't like jazz very much."] },
      { q: "What does your mom (or dad) like to do?", hint: ["she / he → likes to… / likes …-ing.", "she / he → likes to… / likes …-ing."],
        a: ["My mom likes to cook and to watch soap operas.", "My dad likes fixing things at home.", "My mom likes walking in the morning, but she doesn't like running."] },
      { q: "Do you like your job (or your studies)? Why?", hint: ["Yes, I do / No, I don't + una razón.", "Yes, I do / No, I don't + a reason."],
        a: ["Yes, I do. I like my coworkers and I like helping people.", "Not really. I don't like the schedule, but I like the salary.", "Yes, I love it. I like learning new things every day."] },
      { q: "What do you and your family like to do together?", hint: ["We like… / We don't like…", "We like… / We don't like…"],
        a: ["We like eating out on Sundays.", "We like watching movies together, but we don't like long trips.", "We love going to the beach in the summer."] },
      { q: "What sports do you like to watch or play?", hint: ["like + to watch / to play, o watching / playing.", "like + to watch / to play, or watching / playing."],
        a: ["I like watching soccer, but I don't like playing it.", "I like to play basketball with my friends.", "I don't like sports very much. I prefer music."] }
    ]
  };
  window.YEB_EXERCISES.push(topic);
})();
