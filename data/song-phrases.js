/*
  Expresiones que aparecen en canciones (y en el inglés de todos los días), con su traducción
  natural (no literal). La pestaña «Songs» las busca sola en la letra de cada canción: quedan
  subrayadas con puntos y al pasar el mouse (o tocar) se ve su significado.

  Formato:
    f  = formas en inglés (minúsculas; ' para los apóstrofos). Se buscan como palabras completas.
         «*» = cualquier palabra en ese lugar (ej. "drive * crazy" encuentra drive me / you / her crazy).
    es = traducción natural al español        en = explicación sencilla en inglés
    songs = { "id-canción": ["es", "en"] }   (opcional) significado especial en esa canción

  Para agregar una: copia una línea y cambia el texto. Las más largas ganan a las más cortas.
*/
window.YEB_SONG_PHRASES = [
  // ——— got / get ———
  { f: ["you got me", "you've got me", "you have got me"], es: "me tienes (loco/a, enganchado/a); me conquistaste", en: "I'm completely into you; you've won me over",
    songs: { shivers: ["me tienes loco, me tienes enganchado", "I'm totally into you, you've got me hooked"] } },
  { f: ["got me", "got you", "got her", "got him"], es: "me / te / la / lo tiene (enganchado, atrapado)", en: "has someone hooked or caught" },
  { f: ["i got you", "i've got you"], es: "te tengo; cuenta conmigo; yo te cuido", en: "I'm here for you, I'll support you" },
  { f: ["got to", "gotta", "have got to"], es: "tengo que, hay que", en: "have to, must" },
  { f: ["i got", "i've got", "you got", "you've got", "we got", "we've got"], es: "tengo / tienes / tenemos (informal de have)", en: "have (informal: have got)" },
  { f: ["get enough", "can't get enough"], es: "no me canso de…; nunca es suficiente", en: "I always want more of it" },
  { f: ["get over"], es: "superar (a alguien o algo)", en: "recover from something or someone" },
  { f: ["get to know"], es: "llegar a conocer", en: "start to know someone better" },
  { f: ["getting older", "getting old"], es: "haciéndose mayor, envejeciendo", en: "becoming older (a change in progress)" },
  { f: ["getting better", "getting worse"], es: "mejorando / empeorando", en: "becoming better / worse" },

  // ——— Formas informales ———
  { f: ["gonna"], es: "voy a / vas a… (going to)", en: "going to" },
  { f: ["wanna"], es: "quiero / quieres… (want to)", en: "want to" },
  { f: ["kinda"], es: "medio, un poco, como que (kind of)", en: "kind of, a little" },
  { f: ["ain't"], es: "no es / no estoy / no tengo (muy informal)", en: "isn't / am not / haven't (very informal)" },
  { f: ["'cause", "cause", "'cos", "cos"], es: "porque (because)", en: "because" },
  { f: ["'til", "till"], es: "hasta (until)", en: "until" },
  { f: ["y'all"], es: "ustedes (you all, del sur de EE. UU.)", en: "you all" },
  { f: ["lemme"], es: "déjame (let me)", en: "let me" },
  { f: ["gimme"], es: "dame (give me)", en: "give me" },
  { f: ["outta"], es: "fuera de (out of)", en: "out of" },
  { f: ["c'mon", "come on"], es: "¡vamos!; ¡anda!", en: "hurry up / encouragement" },

  // ——— Sentimientos y amor ———
  { f: ["i don't care"], es: "no me importa", en: "it doesn't matter to me" },
  { f: ["don't care"], es: "no importa(r), no le(s) importa", en: "doesn't matter to them" },
  { f: ["give me shivers", "gives me shivers", "give you shivers"], es: "me da escalofríos (de la emoción)", en: "makes me shake with excitement" },
  { f: ["fall in love", "falling in love", "fell in love"], es: "enamorarse", en: "start loving someone" },
  { f: ["fall for", "falling for", "fell for"], es: "enamorarse de; caer rendido por", en: "start to love someone" },
  { f: ["can't help"], es: "no puedo evitar", en: "I can't stop myself from…" },
  { f: ["on my mind", "on your mind"], es: "en mi / tu cabeza (pensando en eso)", en: "you keep thinking about it" },
  { f: ["in my head"], es: "en mi cabeza", en: "in my thoughts" },
  { f: ["lose my mind", "losing my mind", "lost my mind"], es: "volverme loco/a", en: "go crazy" },
  { f: ["drive * crazy", "drives * crazy", "driving * crazy"], es: "volver loco/a a alguien", en: "make someone feel crazy (annoyed or in love)" },
  { f: ["by my side", "by your side"], es: "a mi / tu lado", en: "next to me / you, supporting" },
  { f: ["make me feel", "makes me feel", "make you feel"], es: "me hace sentir / te hace sentir", en: "causes a feeling in me / you" },
  { f: ["make me smile", "makes me smile"], es: "me hace sonreír", en: "makes me smile" },
  { f: ["all i need", "all i want"], es: "todo lo que necesito / quiero", en: "the only thing I need / want" },
  { f: ["as long as"], es: "siempre que; mientras", en: "if; only if" },
  { f: ["out of place"], es: "fuera de lugar", en: "you feel you don't belong" },
  { f: ["fit in"], es: "encajar", en: "feel part of a group" },
  { f: ["i'm fine", "i'm okay", "i'm alright"], es: "estoy bien", en: "I'm OK" },
  { f: ["hold me", "hold you", "hold on"], es: "abrázame / abrazarte; aguanta, espera", en: "keep in your arms; wait, don't give up" },
  { f: ["let go", "let it go"], es: "soltar, dejar ir", en: "stop holding; stop worrying about it" },
  { f: ["miss you", "missing you", "miss it"], es: "te extraño / lo extraño", en: "I feel sad you're not here" },
  { f: ["nothing's gonna change", "nothing is gonna change", "never change"], es: "nada va a cambiar; nunca cambiará", en: "it will stay the same" },
  { f: ["be afraid of", "afraid of"], es: "tenerle miedo a", en: "feel fear about" },
  { f: ["no regrets"], es: "sin arrepentimientos", en: "not feeling sorry about anything" },
  { f: ["dream of", "dreamed of", "dreamt of", "dreaming of"], es: "soñar con", en: "imagine something you want" },

  // ——— Verbos con partícula (phrasal verbs) ———
  { f: ["show off", "showing off"], es: "presumir, lucirse", en: "try to impress people" },
  { f: ["wake up", "woke up"], es: "despertarse", en: "stop sleeping" },
  { f: ["go out", "going out", "went out"], es: "salir (de fiesta, en una cita)", en: "go somewhere to have fun" },
  { f: ["come back", "coming back", "came back", "go back", "going back"], es: "volver, regresar", en: "return" },
  { f: ["figure out"], es: "descubrir, entender", en: "understand after thinking" },
  { f: ["find out"], es: "enterarse, descubrir", en: "learn new information" },
  { f: ["run away", "running away"], es: "escapar(se), huir", en: "leave quickly to escape" },
  { f: ["break up", "broke up"], es: "terminar (una relación)", en: "end a relationship" },
  { f: ["hang out"], es: "pasar el rato", en: "spend time together" },
  { f: ["look for", "looking for"], es: "buscar", en: "try to find" },
  { f: ["turn around"], es: "darse la vuelta", en: "face the other way" },
  { f: ["slow down"], es: "ir más despacio, calmarse", en: "go slower" },
  { f: ["calm down"], es: "calmarse", en: "relax" },
  { f: ["freak out", "freaking out"], es: "asustarse, enloquecer", en: "suddenly feel scared or upset" },
  { f: ["work out"], es: "hacer ejercicio; salir bien", en: "exercise; end well" },
  { f: ["give up"], es: "rendirse", en: "stop trying" },
  { f: ["grow up", "growing up", "grew up"], es: "crecer (hacerse adulto)", en: "become an adult" },
  { f: ["running 'round", "running round", "running around"], es: "dando vueltas (en la cabeza)", en: "moving around (in your mind)" },

  // ——— Tiempo y lugares ———
  { f: ["the final countdown"], es: "la cuenta regresiva final", en: "the last seconds before something starts" },
  { f: ["heading for", "head for", "headed for"], es: "rumbo a, en camino a", en: "going towards" },
  { f: ["say goodbye", "said goodbye", "saying goodbye"], es: "despedirse", en: "say bye when you leave" },
  { f: ["the same again"], es: "igual que antes", en: "like it was before" },
  { f: ["blame it on", "blame it all on"], es: "échale la culpa a…", en: "say that something else caused the problem" },
  { f: ["don't blame", "don't blame me", "don't blame it on me"], es: "no me culpes; no me eches la culpa", en: "don't say it's my fault" },
  { f: ["take away", "takes away", "took away", "taking away"], es: "llevarse, quitar", en: "remove, take something from someone" },
  { f: ["the biggest part of me"], es: "la parte más importante de mí", en: "the most important part of me" },
  { f: ["hard to find"], es: "difícil de encontrar", en: "not easy to find; rare" },
  { f: ["please don't go"], es: "por favor, no te vayas", en: "I'm asking you to stay" },
  { f: ["if you leave me now"], es: "si me dejas ahora", en: "if you go away from me now" },
  { f: ["what am i supposed to do", "what are we supposed to do"], es: "¿qué se supone que debo hacer?", en: "I don't know what to do" },
  { f: ["supposed to", "suppose to"], es: "se supone que (debo / debería)", en: "what is expected or planned" },
  { f: ["cracking up", "crack up", "cracked up"], es: "derrumbarse, quebrarse (también: reírse sin parar)", en: "fall apart emotionally (also: laugh a lot)" },
  { f: ["cramping up", "cramp up"], es: "acalambrarse, quedarse tieso", en: "your muscles get tight and painful" },
  { f: ["on and on"], es: "sin parar, una y otra vez", en: "without stopping" },
  { f: ["spilling out", "spill out"], es: "derramarse, desbordarse", en: "come out like liquid from a full glass" },
  { f: ["reeling in"], es: "recoger, jalar hacia adentro (como un hilo de pescar)", en: "pull something back in, like a fishing line" },
  { f: ["headed straight for", "heading straight for"], es: "directo hacia", en: "going directly towards" },
  { f: ["miss my lover", "miss my loverman"], es: "extraño a mi amor", en: "I feel sad without the person I love" },
  { f: ["without you"], es: "sin ti", en: "when you're not with me" },
  { f: ["slip away", "slips away", "slipped away"], es: "escaparse, perderse poco a poco", en: "be lost slowly, without noticing" },
  { f: ["leave it all behind", "leave * behind"], es: "dejar (todo) atrás", en: "go away and not take something with you" },
  { f: ["come too far", "we've come too far"], es: "haber llegado demasiado lejos (para rendirse)", en: "have done too much together to stop now" },
  { f: ["no choice", "had no choice"], es: "no tener opción", en: "not able to choose something else" },
  { f: ["keep on"], es: "seguir (+ -ing), no parar de", en: "continue doing something" },
  { f: ["i'll be better", "i will be better"], es: "voy a ser mejor (promesa)", en: "I promise to improve" },
  { f: ["the end of the beginning"], es: "el fin del comienzo (se termina la primera etapa)", en: "the first stage is over" },
  { f: ["back in"], es: "de vuelta en; en aquel entonces en", en: "returning to a place / in the past" },
  { f: ["all night", "all night long"], es: "toda la noche", en: "the whole night" },
  { f: ["right now"], es: "ahora mismo", en: "at this moment" },
  { f: ["one more time"], es: "una vez más", en: "again" },
  { f: ["every time"], es: "cada vez que", en: "whenever" },
  { f: ["these days"], es: "estos días, últimamente", en: "nowadays" },
  { f: ["all the time"], es: "todo el tiempo", en: "always" },
  { f: ["tonight"], es: "esta noche", en: "this night" },
  { f: ["lately"], es: "últimamente", en: "recently" }
];
