const EXACT: Record<string, string> = {
  'Start in English. Say how you feel, what you remember from last class, and one weekly word in a sentence.':
    'Empieza en inglés. Di cómo te sientes, qué recuerdas de la clase anterior y una palabra de la semana en una oración.',
  'Tonight we start like a first class with a new teacher. In English, introduce yourself with complete sentences: subject + verb + the rest. Say: My name is Mafe. I live in Medellín. I am from Colombia. I am learning English because I want to pass B1 Preliminary. Use I am / I’m for identity, and I like + noun or -ing for interests. Add one extra detail so the listener remembers you: I study in the evening, or I enjoy cooking on Sundays. Speak slowly, smile, and do not translate word for word from Spanish.':
    'Esta noche empezamos como en una primera clase con un profesor nuevo.\n\nEn inglés, preséntate con oraciones completas: sujeto + verbo + el resto. Di: My name is Mafe. I live in Medellín. I am from Colombia. I am learning English because I want to pass B1 Preliminary.\n\nUsa I am / I’m para la identidad, y I like + nombre o -ing para los intereses. Añade un detalle extra para que quien escucha te recuerde: I study in the evening, o I enjoy cooking on Sundays.\n\nHabla despacio, sonríe y no traduzcas palabra por palabra desde el español.',
  'Hi! My name is Laura. I’m from Cali, but I live in Medellín now. I’m a design student and I study English in the evening. I like photography and long walks in the hills. I’m learning English because I want to travel next year. Nice to meet you!':
    '¡Hola! Me llamo Laura. Soy de Cali, pero ahora vivo en Medellín. Soy estudiante de diseño y estudio inglés por la noche. Me gusta la fotografía y las caminatas largas por las colinas. Estoy aprendiendo inglés porque quiero viajar el próximo año. ¡Encantada de conocerte!',
  'English word order is usually Subject + Verb + Object: I study English. In negative sentences with most verbs, use do/does not: I don’t study in the morning. She doesn’t work on Sundays. Adverbs of frequency usually go before the main verb: I usually study at 8 p.m. With the verb be, the adverb goes after be: I am always ready at eight. Keep one idea in each sentence. Tonight, write five true sentences about your week and read them aloud.':
    'El orden de la oración en inglés suele ser sujeto + verbo + objeto: I study English.\n\nEn las oraciones negativas con la mayoría de verbos, usa do/does not: I don’t study in the morning. She doesn’t work on Sundays.\n\nLos adverbios de frecuencia suelen ir antes del verbo principal: I usually study at 8 p.m. Con el verbo be, el adverbio va después de be: I am always ready at eight.\n\nMantén una idea en cada oración. Esta noche, escribe cinco oraciones verdaderas sobre tu semana y léelas en voz alta.',
  'Mafe studies English every evening from 8 to 10. She doesn’t watch TV during that time. She usually starts with vocabulary, and she always finishes with a short writing task. On class days she speaks aloud. On homework days she does a quiz. She is never free at nine, because that is study time.':
    'Mafe estudia inglés cada noche de 8 a 10. No ve televisión en ese tiempo. Normalmente empieza con vocabulario y siempre termina con una tarea corta de writing. Los días de clase habla en voz alta. Los días de tarea hace un quiz. Nunca está libre a las nueve, porque esa es la hora de estudio.',
  'Yes/No questions with be invert the subject and verb: Are you ready? Is she a student? With other verbs, use Do/Does: Do you live here? Does he work at night? Wh- questions start with What, Where, When, Why, Who or How: Where do you study? Short answers repeat the auxiliary: Yes, I do. No, she isn’t. In Speaking Part 1, do not answer only Yes or No. Add a little information: Yes, I do. I study after dinner.':
    'Las preguntas de sí o no con be invierten el sujeto y el verbo: Are you ready? Is she a student?\n\nCon otros verbos, usa Do/Does: Do you live here? Does he work at night?\n\nLas preguntas con Wh- empiezan con What, Where, When, Why, Who o How: Where do you study?\n\nLas respuestas cortas repiten el auxiliar: Yes, I do. No, she isn’t.\n\nEn Speaking parte 1, no respondas solo Yes o No. Añade un poco de información: Yes, I do. I study after dinner.',
  'The teacher asks five questions. Where do you live? Do you work in the morning? What time do you study? Why are you learning English? Who helps you practise? Most students live in Medellín. Many work in the morning and study at night. One student says her sister helps her practise speaking.':
    'La profesora hace cinco preguntas. ¿Dónde vives? ¿Trabajas por la mañana? ¿A qué hora estudias? ¿Por qué estás aprendiendo inglés? ¿Quién te ayuda a practicar? La mayoría de estudiantes vive en Medellín. Muchos trabajan por la mañana y estudian de noche. Una estudiante dice que su hermana la ayuda a practicar speaking.',
  'Use the present simple for routines, habits and facts: I study every evening. She works in a shop. Add -s or -es with he, she and it: watches, goes, studies. Questions and negatives use do/does: Does she work on Saturdays? I don’t work on Sundays. Time expressions: always, usually, every day, on Mondays. Tonight, describe a typical weekday from morning to night.':
    'Usa el presente simple para rutinas, hábitos y hechos: I study every evening. She works in a shop.\n\nAñade -s o -es con he, she e it: watches, goes, studies. Las preguntas y los negativos usan do/does: Does she work on Saturdays? I don’t work on Sundays.\n\nExpresiones de tiempo: always, usually, every day, on Mondays. Esta noche, describe un día de semana típico de la mañana a la noche.',
  'Sofía works in a café in Laureles. She starts at seven and finishes at three. After work she usually goes home, cooks, and studies English. She doesn’t study on Saturday mornings because she visits her grandmother. On Sundays she revises vocabulary.':
    'Sofía trabaja en un café en Laureles. Empieza a las siete y termina a las tres. Después del trabajo suele ir a casa, cocinar y estudiar inglés. No estudia los sábados por la mañana porque visita a su abuela. Los domingos repasa vocabulario.',
  'Use am/is/are + verb-ing for actions happening now or around now: I am studying. She is listening to a podcast. Use it for temporary situations: This month I am preparing for PET. Do not use it for permanent facts: I live in Medellín, not I am living, unless the situation is temporary. Spelling: study → studying, write → writing, sit → sitting.':
    'Usa am/is/are + verbo-ing para acciones que ocurren ahora o alrededor de ahora: I am studying. She is listening to a podcast.\n\nÚsalo para situaciones temporales: This month I am preparing for PET. No lo uses para hechos permanentes: I live in Medellín, no I am living, salvo que la situación sea temporal.\n\nOrtografía: study → studying, write → writing, sit → sitting.',
  'Right now the library is quiet. Two students are reading, and a teacher is writing on the board. Mafe is sitting near the window. She is not checking her phone. She is preparing for tomorrow’s class.':
    'Ahora mismo la biblioteca está en silencio. Dos estudiantes están leyendo y un profesor está escribiendo en el tablero. Mafe está sentada cerca de la ventana. No está mirando el teléfono. Está preparando la clase de mañana.',
  'Describe a day with clear order: First I get up. Then I have breakfast. After that I take the bus. Finally I start work. Use present simple and time expressions: at 6:30, in the morning, before class. Add one opinion: I like mornings because the city is quiet. This language is useful in Speaking Part 1.':
    'Describe un día con un orden claro: First I get up. Then I have breakfast. After that I take the bus. Finally I start work.\n\nUsa el presente simple y expresiones de tiempo: at 6:30, in the morning, before class. Añade una opinión: I like mornings because the city is quiet. Este lenguaje es útil en Speaking parte 1.',
  'On weekdays Ana gets up at 5:45. First she drinks water and stretches. Then she takes the metro. After work she cooks a simple dinner. Finally, from 8 to 10, she studies English. She says this routine helps her feel calm.':
    'Entre semana Ana se levanta a las 5:45. Primero bebe agua y se estira. Luego toma el metro. Después del trabajo cocina una cena sencilla. Por último, de 8 a 10, estudia inglés. Dice que esta rutina la ayuda a sentirse tranquila.',
  'Use the past simple for finished actions: I visited Guatapé last year. Regular verbs take -ed: studied, watched. Learn irregular verbs: went, saw, had, made, took, bought. Negatives and questions use did: Did you enjoy it? I didn’t stay long. Time expressions: yesterday, last week, in 2024, two days ago.':
    'Usa el pasado simple para acciones terminadas: I visited Guatapé last year. Los verbos regulares llevan -ed: studied, watched.\n\nAprende verbos irregulares: went, saw, had, made, took, bought. Los negativos y las preguntas usan did: Did you enjoy it? I didn’t stay long.\n\nExpresiones de tiempo: yesterday, last week, in 2024, two days ago.',
  'Last Saturday Camila visited her cousins in Envigado. They cooked lunch, walked to the park and took photos. She didn’t take the metro because it was crowded. In the evening she watched a film and wrote five new words.':
    'El sábado pasado Camila visitó a sus primos en Envigado. Cocinaron el almuerzo, caminaron al parque y tomaron fotos. No tomó el metro porque estaba lleno. Por la noche vio una película y escribió cinco palabras nuevas.',
  'Use was/were + verb-ing for an action in progress: At 9 p.m. I was studying. Often a past simple action interrupts it: I was cooking when the phone rang. Use while with the longer action: While I was walking, I saw Ana. This contrast makes stories clearer.':
    'Usa was/were + verbo-ing para una acción en progreso: At 9 p.m. I was studying.\n\nA menudo una acción en pasado simple la interrumpe: I was cooking when the phone rang. Usa while con la acción más larga: While I was walking, I saw Ana. Este contraste hace las historias más claras.',
  'At eight o’clock last night, Luis was waiting for the bus. It was raining, and people were running to the station. While he was standing there, his friend called. They decided to take a taxi.':
    'Anoche a las ocho, Luis estaba esperando el bus. Estaba lloviendo y la gente corría hacia la estación. Mientras estaba allí de pie, su amigo llamó. Decidieron tomar un taxi.',
  'A B1 story needs a beginning, a problem and an ending. Use past tenses, sequencers and one feeling: I was nervous, but I was happy in the end. Writing Part 2 often asks for a story that starts with a given sentence. Do not change that first sentence.':
    'Una historia B1 necesita un inicio, un problema y un final. Usa tiempos pasados, secuenciadores y un sentimiento: I was nervous, but I was happy in the end.\n\nWriting parte 2 a menudo pide una historia que empieza con una oración dada. No cambies esa primera oración.',
  'Last month Nora missed the last bus. She was tired and a little worried. Then a neighbour saw her and offered a lift. In the end she arrived home safely and sent a thank-you message.':
    'El mes pasado Nora perdió el último bus. Estaba cansada y un poco preocupada. Luego un vecino la vio y le ofreció llevarla. Al final llegó a casa sana y envió un mensaje de agradecimiento.',
  'Use have/has + past participle for life experience or a past action with a present result: I have finished my homework. She has lost her keys. Use the past simple when the time is finished: I finished it yesterday. Common participles: been, gone, seen, done, written, taken.':
    'Usa have/has + participio para experiencias de vida o una acción pasada con un resultado presente: I have finished my homework. She has lost her keys.\n\nUsa el pasado simple cuando el tiempo ya terminó: I finished it yesterday. Participios comunes: been, gone, seen, done, written, taken.',
  'Mafe has started a new study plan. She has already learned twenty words this week. She hasn’t taken a mock test yet, but she has downloaded the official sample papers. Yesterday she finished her first writing task.':
    'Mafe ha empezado un plan de estudio nuevo. Ya ha aprendido veinte palabras esta semana. Todavía no ha hecho un simulacro, pero ha descargado los exámenes de muestra oficiales. Ayer terminó su primera tarea de writing.',
  'Have you ever…? asks about experience. I have never… means zero times. Use been to for places: I have been to Cartagena. Use gone to if the person is still there. Add a detail: I have been to Bogotá twice. The last time was in 2023.':
    'Have you ever…? pregunta por experiencias. I have never… significa cero veces.\n\nUsa been to para lugares: I have been to Cartagena. Usa gone to si la persona todavía está allí. Añade un detalle: I have been to Bogotá twice. The last time was in 2023.',
  'Have you ever tried British food? Laura has never eaten fish and chips, but she has tried Indian curry. She has been to London once. She wants to go again because she loved the museums.':
    '¿Alguna vez has probado comida británica? Laura nunca ha comido fish and chips, pero ha probado curry indio. Ha estado en Londres una vez. Quiere volver porque le encantaron los museos.',
  'When you talk about experiences, give three things: what happened, where or when, and how you felt. Example: I have tried salsa classes. I went with my cousin, and I felt shy at first, then happy. This helps Speaking Parts 1 and 4.':
    'Cuando hablas de experiencias, da tres cosas: qué pasó, dónde o cuándo, y cómo te sentiste.\n\nEjemplo: I have tried salsa classes. I went with my cousin, and I felt shy at first, then happy. Esto ayuda en Speaking partes 1 y 4.',
  'Daniel has tried many new things this year. He has joined a choir, and he has cooked for friends. He felt nervous before the first concert, but the audience was kind. Now he wants to learn the guitar.':
    'Daniel ha probado muchas cosas nuevas este año. Se ha unido a un coro y ha cocinado para amigos. Se sintió nervioso antes del primer concierto, pero el público fue amable. Ahora quiere aprender guitarra.',
  'Use be going to for plans you already have: I’m going to revise tonight. We’re going to take a mock test on Saturday. The negative is I’m not going to… Questions: Are you going to study later? This is different from a sudden decision.':
    'Usa be going to para planes que ya tienes: I’m going to revise tonight. We’re going to take a mock test on Saturday.\n\nEl negativo es I’m not going to… Preguntas: Are you going to study later? Esto es distinto de una decisión repentina.',
  'This month Mafe is going to focus on listening. She is going to use official sample tests, and she is not going to skip homework days. On Saturday she is going to log her score.':
    'Este mes Mafe se va a centrar en listening. Va a usar exámenes de muestra oficiales y no va a saltarse los días de tarea. El sábado va a registrar su puntaje.',
  'Use will for decisions made now: I’ll help you. Use it for offers: I’ll open the window. Use it for predictions: I think it will rain. The negative is won’t. After I think, we often use will: I think she will pass.':
    'Usa will para decisiones del momento: I’ll help you. Úsalo para ofertas: I’ll open the window. Úsalo para predicciones: I think it will rain.\n\nEl negativo es won’t. Después de I think, a menudo usamos will: I think she will pass.',
  'I think the exam will be challenging, but it will also be fair. If a question is hard, I won’t panic. I’ll read it again and move on. After the test, I’ll rest.':
    'Creo que el examen será exigente, pero también será justo. Si una pregunta es difícil, no voy a entrar en pánico. La leeré otra vez y seguiré. Después de la prueba, descansaré.',
  'Use present continuous for arrangements: I’m meeting Ana on Saturday. Use going to for intentions. Use present simple for timetables: The class starts at eight. In speaking, make plans sound natural: Would you like to…? Let’s… How about…?':
    'Usa el presente continuo para citas: I’m meeting Ana on Saturday. Usa going to para intenciones. Usa el presente simple para horarios: The class starts at eight.\n\nEn speaking, haz que los planes suenen naturales: Would you like to…? Let’s… How about…?',
  'On Saturday Mafe is meeting a friend at four. The café opens at three. After that she is going to review her mock test. The library closes at seven, so they will leave before then.':
    'El sábado Mafe se reúne con una amiga a las cuatro. El café abre a las tres. Después va a revisar su simulacro. La biblioteca cierra a las siete, así que se irán antes.',
  'Short adjectives take -er/est: cheaper, the cheapest. Long adjectives take more/most: more interesting, the most useful. Irregulars: good-better-best, bad-worse-worst, far-further-furthest. Use than in comparisons: Medellín is cooler than the coast.':
    'Los adjetivos cortos llevan -er/est: cheaper, the cheapest. Los adjetivos largos llevan more/most: more interesting, the most useful.\n\nIrregulares: good-better-best, bad-worse-worst, far-further-furthest. Usa than en las comparaciones: Medellín is cooler than the coast.',
  'For Mafe, evening study is better than morning study because the house is quieter. Listening is more difficult than reading at the moment. The most useful habit is reviewing mistakes the next day.':
    'Para Mafe, estudiar de noche es mejor que estudiar por la mañana porque la casa está más silenciosa. El listening es más difícil que el reading en este momento. El hábito más útil es revisar los errores al día siguiente.',
  'Describe a place with there is/are, prepositions and adjectives: There is a small park near my house. The streets are lively at weekends. Describe a person with appearance and personality: She is tall and patient. End with an opinion and a reason.':
    'Describe un lugar con there is/are, preposiciones y adjetivos: There is a small park near my house. The streets are lively at weekends.\n\nDescribe a una persona con apariencia y personalidad: She is tall and patient. Termina con una opinión y una razón.',
  'My neighbourhood is hilly and green. There is a bakery on the corner, and there are buses every few minutes. The park is peaceful in the morning. I like it because I can walk almost everywhere.':
    'Mi barrio es empinado y verde. Hay una panadería en la esquina y hay buses cada pocos minutos. El parque es tranquilo por la mañana. Me gusta porque puedo caminar casi a todas partes.',
  'When you talk about a city, organise your ideas: location, weather, transport, places to visit, food, and one recommendation. Use because, but and however. This is common in Speaking and in articles.':
    'Cuando hablas de una ciudad, organiza tus ideas: ubicación, clima, transporte, lugares para visitar, comida y una recomendación.\n\nUsa because, but y however. Esto es común en Speaking y en los articles.',
  'Medellín is in a valley, so the weather is mild. The metro is useful, but rush hour can be crowded. Visitors often go to the parks and the museums. I recommend a walk in the evening, when the air is cooler.':
    'Medellín está en un valle, así que el clima es templado. El metro es útil, pero la hora pico puede estar llena. Los visitantes suelen ir a los parques y a los museos. Recomiendo un paseo por la noche, cuando el aire está más fresco.',
  'Review today’s mistakes. Choose three words to reuse tomorrow. Stop at 10 p.m.':
    'Revisa los errores de hoy. Elige tres palabras para reutilizar mañana. Para a las 10 p. m.',
  'Treat this evening like exam practice. Follow the official timing as closely as you can.':
    'Trata esta noche como práctica de examen. Sigue el tiempo oficial lo más posible.',
  'Check your ID, arrival time and the four papers. Breathe, read each instruction, and keep going. You have trained for this.':
    'Revisa tu documento, la hora de llegada y las cuatro pruebas. Respira, lee cada instrucción y sigue adelante. Te has preparado para esto.',
  'Use the external listening page. After listening, write five key points in English.':
    'Usa la página externa de listening. Después de escuchar, escribe cinco ideas clave en inglés.',
}

const TOPIC_ES: Record<string, string> = {
  introduce: 'Preséntate con oraciones completas: My name is… I live in… I am learning English because… Añade un detalle personal y habla despacio.',
  sentence: 'Usa sujeto + verbo + objeto. Haz negativos con don’t/doesn’t. Pon los adverbios de frecuencia antes del verbo principal, pero después de be.',
  questions: 'Invierte be en las preguntas. Usa Do/Does con otros verbos. Empieza las preguntas con What, Where, When, Why, Who o How, y da una respuesta corta más un dato.',
  'present simple': 'Usa el presente simple para rutinas y hechos. Añade -s/-es con he/she/it. Las preguntas y los negativos usan do/does.',
  'present continuous': 'Usa am/is/are + verbo-ing para acciones de ahora o situaciones temporales. No lo uses para hechos permanentes.',
  routines: 'Describe un día típico con expresiones de tiempo: get up, have breakfast, commute, study. Usa first, then, after that, finally.',
  'past simple': 'Usa el pasado simple para acciones terminadas. Los verbos regulares llevan -ed. Aprende irregulares comunes: went, saw, had, made, took.',
  'past continuous': 'Usa was/were + verbo-ing para una acción en progreso en el pasado. A menudo una acción en pasado simple la interrumpe: I was cooking when she called.',
  stories: 'Cuenta una historia corta con pasado simple, marcadores de tiempo y un final claro. Usa first, then, suddenly, in the end.',
  'present perfect': 'Usa have/has + participio para experiencias o un resultado presente. Compara con el pasado simple cuando el tiempo ya terminó.',
  'ever never': 'Usa Have you ever…? y I have never… para experiencias. Usa been to para lugares que visitaste y de los que volviste.',
  experiences: 'Habla de viajes, comida, películas y primeras veces. Da un detalle: dónde, cuándo y cómo te sentiste.',
  'going to': 'Usa be going to para planes e intenciones que ya tienes. Ejemplo: I’m going to revise tonight.',
  will: 'Usa will para decisiones del momento, ofertas y predicciones. Ejemplo: I’ll help you. I think it will rain.',
  'future plans': 'Usa el presente continuo para citas: I’m meeting Ana on Saturday. Contrasta planes, predicciones y horarios.',
  comparatives: 'Los adjetivos cortos llevan -er/than: cheaper than. Los largos llevan more: more interesting than. Irregulares: better, worse, further.',
  descriptions: 'Describe personas y lugares con adjetivos, there is/are y preposiciones de lugar. Da opinión y razón.',
  places: 'Describe tu ciudad: barrio, transporte, lugares para visitar, y una ventaja y una desventaja.',
  'can could': 'Can/can’t para habilidad y permiso. Could para habilidad pasada y peticiones amables: Could you repeat that?',
  'must have to': 'Must/have to para obligación. Mustn’t significa prohibición. Don’t have to significa que no es necesario.',
  should: 'Should/shouldn’t para consejos. En speaking y writing, da el consejo con una razón: You should rest because you look tired.',
  articles: 'Usa a/an para una cosa no específica, the para algo conocido y ningún artículo para plurales generales y la mayoría de ciudades.',
  quantifiers: 'Usa some/any, much/many, a lot of, a few/a little. Much y little van con incontables; many y few con contables.',
  countable: 'Los nombres contables pueden ir en plural. Los incontables, como information o advice, no llevan a/an ni -s.',
  'first conditional': 'If + presente simple, will + verbo: If I study every day, I will improve. Usa unless para if not.',
  unless: 'Unless significa if not: I won’t go unless you come. No uses will en la oración con unless.',
  advice: 'Da consejos con should, If I were you y Why don’t you…? Añade una razón y un tono amable.',
  'second conditional': 'If + pasado simple, would + verbo para situaciones imaginarias del presente: If I had more time, I would read more.',
  wishes: 'I wish + pasado simple para lamentos del presente: I wish I spoke more fluently. Esto se parece al segundo condicional.',
  imagination: 'Habla de elecciones imaginarias: viajes, trabajos, ciudades. Usa would, could y because.',
  'passive present': 'Pasiva presente: am/is/are + participio. El objeto pasa a ser el sujeto: English is spoken here.',
  'passive past': 'Pasiva pasada: was/were + participio: The window was broken yesterday.',
  notices: 'Los avisos suelen usar pasiva o instrucciones cortas: Tickets must be shown. Bags must not be left here.',
  'who which': 'Who para personas, which/that para cosas. La oración de relativo añade información esencial.',
  'where whose': 'Where para lugares, whose para posesión: the café where we met; the woman whose bag is red.',
  defining: 'Las oraciones de relativo especificativas identifican el nombre. No pongas comas alrededor.',
  'reported statements': 'Al pasar al estilo indirecto, los tiempos suelen retroceder: “I am tired” pasa a She said she was tired.',
  'reported questions': 'Las preguntas indirectas usan el orden de una afirmación: She asked where I lived. No conserves el signo de interrogación.',
  messages: 'Escribe mensajes cortos que informen con claridad: Ana said she would arrive at eight.',
  gerunds: 'Usa -ing después de enjoy, finish, avoid, don’t mind y después de preposiciones: interested in learning.',
  infinitives: 'Usa to + verbo después de want, decide, hope, need y después de adjetivos: happy to help.',
  'verb patterns': 'Algunos verbos cambian de significado: stop doing y stop to do; remember doing y remember to do.',
  'phrasal daily': 'Aprende phrasal verbs en oraciones: wake up, get up, look for, turn off. La partícula cambia el significado.',
  'phrasal travel': 'Phrasal verbs de viaje: check in, take off, get on/off, set off, look around.',
  'phrasal study': 'Phrasal verbs de estudio: look up, find out, hand in, go over, carry on.',
  linkers: 'Usa and, but, so, because, although, however, therefore. Un conector puede subir tu nota de Organisation.',
  paragraphs: 'Un párrafo B1 tiene una oración temática, dos oraciones de apoyo y una idea de cierre.',
  'email tone': 'Un correo informal empieza con Hi + nombre, responde cada nota y termina con Best wishes o See you soon.',
  'reading 1 2': 'Reading parte 1: encuentra el mensaje principal de avisos cortos. Parte 2: empareja personas con textos; un texto no se usa.',
  'reading 3 4': 'Parte 3: lee un texto más largo para detalles y opinión. Parte 4: elige la oración que completa cada hueco por significado y gramática.',
  'reading 5 6': 'Parte 5: elige la palabra correcta. Parte 6: escribe una palabra gramatical en cada hueco, a menudo una preposición, un artículo o un auxiliar.',
  'listening 1 2': 'Listening partes 1 y 2: escucha la idea general y las palabras clave. Los distractores a menudo mencionan una palabra de la opción incorrecta.',
  'listening 3': 'Parte 3: completa notas con una o dos palabras, un número, una fecha o una hora. La ortografía cuenta.',
  'listening 4': 'Parte 4: sigue una entrevista. Escucha opinión, actitud y palabras de contraste como but o actually.',
  'speaking 1 2': 'Parte 1: respuestas personales cortas. Parte 2: describe una foto durante un minuto: personas, lugar, acción, opinión.',
  'speaking 3': 'Parte 3: comenta opciones, haz sugerencias, acuerda o discrepa con educación e intenta llegar a una decisión.',
  'speaking 4': 'Parte 4: responde preguntas más generales sobre el mismo tema. Da razones y ejemplos.',
  'writing email': 'Writing parte 1 es un correo de unas 100 palabras. Responde todas las notas y añade un detalle extra.',
  'writing article': 'Un article necesita título, una opinión clara y ejemplos. Escribe para un lector, no solo para ti.',
  'writing story': 'Una historia debe empezar con la oración dada. Usa tiempos pasados, secuencia y un final corto.',
  'weak grammar': 'Repasa la gramática que todavía causa errores: tiempos, artículos, preposiciones y orden de palabras.',
  'weak reading': 'Practica la parte de reading donde pierdes más puntos. Subraya palabras clave y revisa los distractores.',
  'weak listening': 'Practica la parte de listening que se siente más difícil. Predice respuestas antes de que empiece el audio.',
  'review language': 'Mezcla tiempos, conectores y vocabulario de todo el curso. La precisión y la variedad importan para 170.',
  'review skills': 'Haz una mini tarea cronometrada de cada habilidad. Anota una fortaleza y un siguiente paso.',
  'exam day': 'El día del examen: duerme, llega temprano, lee cada instrucción, administra el tiempo y sigue adelante después de una pregunta difícil.',
  'final speaking': 'Practica las cuatro partes de speaking seguidas. Grábate y revisa pronunciación y duración.',
  'final writing': 'Escribe un correo y un article o una historia en menos de 45 minutos. Luego revisa los cuatro criterios de writing.',
  'final calm': 'Solo un repaso ligero. Revisa frases clave, prepara documentos y descansa. La confianza también forma parte del puntaje.',
}

const PROMPTS: Record<string, string> = {
  'What’s your name, and how do you spell your surname?': '¿Cómo te llamas y cómo se escribe tu apellido?',
  'Where do you live, and what do you like about your neighbourhood?': '¿Dónde vives y qué te gusta de tu barrio?',
  'Why are you learning English?': '¿Por qué estás aprendiendo inglés?',
  'What do you usually do in the evening?': '¿Qué sueles hacer por la noche?',
  'What do you usually do after work or study?': '¿Qué sueles hacer después del trabajo o del estudio?',
  'What don’t you do on class days?': '¿Qué no haces los días de clase?',
  'How often do you speak English aloud?': '¿Con qué frecuencia hablas inglés en voz alta?',
  'Describe your evening in four sentences.': 'Describe tu noche en cuatro oraciones.',
  'Do you prefer mornings or evenings? Why?': '¿Prefieres las mañanas o las noches? ¿Por qué?',
  'Where do you usually study?': '¿Dónde sueles estudiar?',
  'Who do you speak English with?': '¿Con quién hablas inglés?',
  'What time do you finish your homework?': '¿A qué hora terminas la tarea?',
  'Give one example from your life.': 'Da un ejemplo de tu vida.',
  'What is easy and what is difficult?': '¿Qué es fácil y qué es difícil?',
  'Answer one follow-up question with a reason.': 'Responde una pregunta de seguimiento con una razón.',
  'Give one personal example from your life in Medellín.': 'Da un ejemplo personal de tu vida en Medellín.',
  'What is easy and what is difficult about this topic?': '¿Qué es fácil y qué es difícil de este tema?',
  'Ask and answer one follow-up question, as in Speaking Part 4.': 'Haz y responde una pregunta de seguimiento, como en Speaking parte 4.',
}

export function translateTimelineText(text: string): string {
  if (EXACT[text]) return EXACT[text]
  if (PROMPTS[text]) return PROMPTS[text]
  if (text.startsWith('Write ') && text.includes(' words')) {
    return text
      .replace(/^Write /, 'Escribe ')
      .replace(' words', ' palabras')
      .replace('Use today’s language', 'Usa el lenguaje de hoy')
      .replace('Include one reason, one example and a clear ending.', 'Incluye una razón, un ejemplo y un final claro.')
      .replace('If this is a class day, start now and finish the draft carefully.', 'Si hoy es día de clase, empieza ahora y termina el borrador con cuidado.')
  }
  if (text.startsWith('Talk about ') && text.endsWith(' for one minute.')) {
    return `Habla de ${text.slice('Talk about '.length, -' for one minute.'.length)} durante un minuto.`
  }
  if (text.startsWith('This week the class') || text.startsWith('This is a compact')) {
    const topic = text.split('practises ')[1]?.split('.')[0] ?? 'el tema'
    const lead = text.startsWith('This week')
      ? 'Esta semana la clase construye una base fuerte.'
      : 'Esta es una clase compacta de repaso.'
    return `${lead}\n\nMafe se prepara para B1 Preliminary en junio. Estudia de 8 a 10 cada noche. La lectura de hoy practica ${topic}.\n\nLa semana pasada aprendió a escribir oraciones completas y a dar razones. Sigue repasando vocabulario viejo, porque el examen es acumulativo.\n\nEn el texto, fíjate en los verbos, los conectores y las palabras cotidianas. Después de leer, responde las preguntas sin mirar atrás primero y luego revisa.`
  }
  if (text.startsWith('This reading reviews the course so far:')) {
    const titles = text.split('so far: ')[1]?.split('. Mafe started')[0] ?? ''
    return `Esta lectura repasa el curso hasta ahora: ${titles}.\n\nMafe empezó con presentaciones y la estructura de la oración. Luego añadió presente, pasado y present perfect, planes futuros, comparación, modales, condicionales, la pasiva, oraciones de relativo y estilo indirecto.\n\nPractica reading, writing, listening y speaking cada semana. El examen de junio mezclará todas estas habilidades, así que esta noche lee despacio, nota la gramática vieja y responde con oraciones completas.`
  }
  if (text.startsWith('Today’s focus is ') || text.includes('. Today’s focus is ')) {
    const rest = text.startsWith('Today’s focus is ') ? text.slice('Today’s focus is '.length) : text.split('. Today’s focus is ')[1]
    const title = text.startsWith('Today’s focus is ') ? '' : text.split('. Today’s focus is ')[0]
    const topic = rest.split('. ')[0]
    const rule = TOPIC_ES[topic] ?? `Estudia ${topic} con ejemplos claros y úsalo en speaking y writing.`
    const extra = text.includes('Work slowly')
      ? 'Trabaja despacio y di cada ejemplo en voz alta. Luego tapa la explicación y reconstruye la regla de memoria.'
      : 'Mantén la regla corta y úsala en una oración hablada y una escrita.'
    const lead = title ? `${title}. Hoy el foco es ${topic}.` : `Hoy el foco es ${topic}.`
    return `${lead}\n\n${rule}\n\n${extra}`
  }
  if (text.startsWith('Hello. This is your listening practice')) {
    return 'Escucha el diálogo. Primero la idea general, luego los detalles.'
  }
  return text
}

export function translationParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
}
