import { gap, mcq, tf } from './helpers'
import type { Exercise } from '../types'

export interface AuthoredClass {
  title: string
  titleEs: string
  goalEs: string
  explanation: string
  explanationEs: string
  exercises: Exercise[]
  readingTitle: string
  reading: string
  readingQs: Exercise[]
  listeningTitle: string
  listening: string
  listeningQs: Exercise[]
  speaking: string[]
  writingTitle: string
  writing: string
  writingNotes: string[]
}

export const AUTHORED_CLASSES: Record<string, AuthoredClass> = {
  '2027-01-04': {
    title: 'Introducing yourself',
    titleEs: 'Presentarte',
    goalEs: 'Presentarte con oraciones completas y un detalle personal.',
    explanation:
      'Tonight we start like a first class with a new teacher. In English, introduce yourself with complete sentences: subject + verb + the rest. Say: My name is Mafe. I live in Medellín. I am from Colombia. I am learning English because I want to pass B1 Preliminary. Use I am / I’m for identity, and I like + noun or -ing for interests. Add one extra detail so the listener remembers you: I study in the evening, or I enjoy cooking on Sundays. Speak slowly, smile, and do not translate word for word from Spanish.',
    explanationEs:
      'Preséntate con oraciones completas. Añade ciudad, motivo y un detalle personal. Habla despacio y no traduzcas palabra por palabra.',
    exercises: [
      mcq('w1c1-1', 'Choose the best introduction.', ['Name Mafe Medellín.', 'My name is Mafe and I live in Medellín.', 'I Mafe from Medellín.'], 'My name is Mafe and I live in Medellín.', 'A sentence needs a subject and a verb.', 'Una oración necesita sujeto y verbo.'),
      gap('w1c1-2', 'Complete: I ___ from Colombia.', "am|'m", 'Use am with I.', 'Con I se usa am.'),
      mcq('w1c1-3', 'Which question asks for a name?', ['Where are you from?', "What's your name?", 'How old are you?'], "What's your name?", "What's your name? asks for identity.", 'Pregunta el nombre.'),
      tf('w1c1-4', "I'm student is correct.", 'False', "We need an article: I'm a student.", 'Falta el artículo a.'),
      gap('w1c1-5', 'Complete: Nice to ___ you.', 'meet', 'The phrase is Nice to meet you.', 'La frase es Nice to meet you.'),
      mcq('w1c1-6', 'Choose the natural extra detail.', ['I like cooking on Sundays.', 'Like cooking Sundays I.', 'I cooking like.'], 'I like cooking on Sundays.', 'like + -ing is natural.', 'like + -ing es natural.'),
    ],
    readingTitle: 'A message from Laura',
    reading:
      'Hi! My name is Laura. I’m from Cali, but I live in Medellín now. I’m a design student and I study English in the evening. I like photography and long walks in the hills. I’m learning English because I want to travel next year. Nice to meet you!',
    readingQs: [
      mcq('w1c1-r1', 'Where does Laura live now?', ['Cali', 'Medellín', 'Bogotá'], 'Medellín', 'She lives in Medellín now.', 'Ahora vive en Medellín.'),
      tf('w1c1-r2', 'Laura studies English in the morning.', 'False', 'She studies in the evening.', 'Estudia en la noche.'),
      gap('w1c1-r3', 'Laura is a design ___.', 'student', 'She is a design student.', 'Es estudiante de diseño.'),
    ],
    listeningTitle: 'Two students meet',
    listening:
      'Hi, I’m Daniel. What’s your name? I’m Camila. Nice to meet you. Where are you from? I’m from Medellín. And you? I’m from Pereira, but I live here now. What do you do? I’m a nurse. I’m a student. I study English at night.',
    listeningQs: [
      mcq('w1c1-l1', 'Where is Daniel from?', ['Medellín', 'Pereira', 'Cali'], 'Pereira', 'Daniel is from Pereira.', 'Daniel es de Pereira.'),
      mcq('w1c1-l2', 'What does Camila do?', ['She is a nurse.', 'She is a student.', 'She is a teacher.'], 'She is a student.', 'Camila is a student.', 'Camila es estudiante.'),
      tf('w1c1-l3', 'Daniel lives in Pereira now.', 'False', 'He lives in Medellín now.', 'Ahora vive en Medellín.'),
    ],
    speaking: [
      'What’s your name, and how do you spell your surname?',
      'Where do you live, and what do you like about your neighbourhood?',
      'Why are you learning English?',
      'What do you usually do in the evening?',
    ],
    writingTitle: 'A short self-introduction',
    writing: 'Write 60–80 words introducing yourself to a new English class. Include your name, city, studies or work, and one hobby.',
    writingNotes: ['Say your name', 'Say where you live', 'Add one hobby'],
  },
  '2027-01-06': {
    title: 'Basic sentence structure',
    titleEs: 'Estructura de la oración',
    goalEs: 'Construir oraciones afirmativas, negativas y con adverbios de frecuencia.',
    explanation:
      'English word order is usually Subject + Verb + Object: I study English. In negative sentences with most verbs, use do/does not: I don’t study in the morning. She doesn’t work on Sundays. Adverbs of frequency usually go before the main verb: I usually study at 8 p.m. With the verb be, the adverb goes after be: I am always ready at eight. Keep one idea in each sentence. Tonight, write five true sentences about your week and read them aloud.',
    explanationEs:
      'El orden básico es sujeto + verbo + objeto. En negativo se usa don’t/doesn’t. Los adverbios de frecuencia van antes del verbo principal y después de be.',
    exercises: [
      mcq('w1c2-1', 'Choose the correct sentence.', ['English I study.', 'I study English.', 'Study I English.'], 'I study English.', 'Subject + verb + object.', 'Sujeto + verbo + objeto.'),
      gap('w1c2-2', 'She ___ like coffee.', "doesn't|does not", 'She takes doesn’t.', 'She usa doesn’t.'),
      mcq('w1c2-3', 'Choose the natural order.', ['I study usually at night.', 'I usually study at night.', 'Usually study I at night.'], 'I usually study at night.', 'Frequency adverbs go before the main verb.', 'El adverbio va antes del verbo.'),
      tf('w1c2-4', 'I am usually busy is correct.', 'True', 'With be, the adverb goes after be.', 'Con be, el adverbio va después.'),
      gap('w1c2-5', 'They ___ live in Bogotá.', "don't|do not", 'They takes don’t.', 'They usa don’t.'),
      mcq('w1c2-6', 'Choose the negative sentence.', ['She not works today.', "She doesn't work today.", "She don't work today."], "She doesn't work today.", 'Use doesn’t + base verb.', 'Usa doesn’t + verbo base.'),
    ],
    readingTitle: 'An evening plan',
    reading:
      'Mafe studies English every evening from 8 to 10. She doesn’t watch TV during that time. She usually starts with vocabulary, and she always finishes with a short writing task. On class days she speaks aloud. On homework days she does a quiz. She is never free at nine, because that is study time.',
    readingQs: [
      tf('w1c2-r1', 'Mafe studies in the morning.', 'False', 'She studies every evening.', 'Estudia cada noche.'),
      mcq('w1c2-r2', 'What does she always do at the end?', ['watch TV', 'a short writing task', 'go out'], 'a short writing task', 'She finishes with writing.', 'Termina con writing.'),
      gap('w1c2-r3', 'She ___ watch TV during study time.', "doesn't|does not", 'The text uses doesn’t.', 'El texto usa doesn’t.'),
    ],
    listeningTitle: 'A simple daily plan',
    listening:
      'I get up at six. I don’t drink coffee. I usually walk to the bus stop. I work from eight to five. In the evening I study English. I am never free at nine, because that is my class time.',
    listeningQs: [
      tf('w1c2-l1', 'The speaker drinks coffee.', 'False', 'The speaker doesn’t drink coffee.', 'No toma café.'),
      mcq('w1c2-l2', 'When does the speaker study English?', ['in the morning', 'in the evening', 'at lunch'], 'in the evening', 'The speaker studies in the evening.', 'Estudia en la noche.'),
      gap('w1c2-l3', 'I am ___ free at nine.', 'never', 'The speaker says never.', 'Dice never.'),
    ],
    speaking: [
      'What do you usually do after work or study?',
      'What don’t you do on class days?',
      'How often do you speak English aloud?',
      'Describe your evening in four sentences.',
    ],
    writingTitle: 'My study routine',
    writing: 'Write 70–90 words about your evening study routine. Use at least three adverbs of frequency and one negative sentence.',
    writingNotes: ['Use usually/always/never', 'Include one negative sentence', 'Keep subject-verb-object order'],
  },
  '2027-01-08': {
    title: 'Questions and short answers',
    titleEs: 'Preguntas y respuestas cortas',
    goalEs: 'Hacer preguntas con be y do/does, y responder con un dato extra.',
    explanation:
      'Yes/No questions with be invert the subject and verb: Are you ready? Is she a student? With other verbs, use Do/Does: Do you live here? Does he work at night? Wh- questions start with What, Where, When, Why, Who or How: Where do you study? Short answers repeat the auxiliary: Yes, I do. No, she isn’t. In Speaking Part 1, do not answer only Yes or No. Add a little information: Yes, I do. I study after dinner.',
    explanationEs:
      'Con be se invierte el orden. Con otros verbos se usa Do/Does. En el examen, añade un dato después de Yes o No.',
    exercises: [
      mcq('w1c3-1', 'Choose the correct question.', ['You are ready?', 'Are you ready?', 'Do you ready?'], 'Are you ready?', 'Invert be and the subject.', 'Invierte be y el sujeto.'),
      gap('w1c3-2', '___ she live in Medellín?', 'Does', 'She takes Does.', 'She usa Does.'),
      mcq('w1c3-3', 'Choose the correct short answer to Are you ready?', ['Yes, I am.', 'Yes, I do.', 'Yes, I.'], 'Yes, I am.', 'Repeat the auxiliary.', 'Repite el auxiliar.'),
      tf('w1c3-4', 'Where you do study? is correct.', 'False', 'The correct form is Where do you study?', 'Lo correcto es Where do you study?'),
      gap('w1c3-5', '___ do you study English? Because I need it.', 'Why', 'Why asks for a reason.', 'Why pregunta la razón.'),
      mcq('w1c3-6', 'Which question asks about time?', ['Who is your teacher?', 'When does the class start?', 'What is your name?'], 'When does the class start?', 'When asks about time.', 'When pregunta el tiempo.'),
    ],
    readingTitle: 'A class survey',
    reading:
      'The teacher asks five questions. Where do you live? Do you work in the morning? What time do you study? Why are you learning English? Who helps you practise? Most students live in Medellín. Many work in the morning and study at night. One student says her sister helps her practise speaking.',
    readingQs: [
      mcq('w1c3-r1', 'When do many students study?', ['in the morning', 'at night', 'at lunch'], 'at night', 'Many study at night.', 'Muchos estudian de noche.'),
      tf('w1c3-r2', 'The teacher asks about favourite food.', 'False', 'The questions are about life and study.', 'Las preguntas son sobre vida y estudio.'),
      gap('w1c3-r3', '___ do you live?', 'Where', 'The first question is Where do you live?', 'La primera pregunta es Where.'),
    ],
    listeningTitle: 'A short interview',
    listening:
      'Do you work or study? I work in a shop, and I study English at night. What time does your class start? It starts at eight. Why are you learning English? Because I want to travel and pass B1 Preliminary.',
    listeningQs: [
      mcq('w1c3-l1', 'Where does the candidate work?', ['in a shop', 'in a school', 'in a hospital'], 'in a shop', 'The candidate works in a shop.', 'Trabaja en una tienda.'),
      gap('w1c3-l2', 'The class starts at ___.', 'eight|8', 'It starts at eight.', 'Empieza a las ocho.'),
      tf('w1c3-l3', 'The candidate is learning English only for fun.', 'False', 'The candidate wants to travel and pass the exam.', 'Quiere viajar y pasar el examen.'),
    ],
    speaking: [
      'Do you prefer mornings or evenings? Why?',
      'Where do you usually study?',
      'Who do you speak English with?',
      'What time do you finish your homework?',
    ],
    writingTitle: 'Questions for a new friend',
    writing: 'Write 8 questions for a new English-speaking friend. Then answer 4 of them in full sentences, about 80 words in total.',
    writingNotes: ['Use Do/Does and Wh- words', 'Write full answers', 'Check question marks'],
  },
}

function laterClass(
  date: string,
  title: string,
  titleEs: string,
  goalEs: string,
  explanation: string,
  explanationEs: string,
  reading: string,
  listening: string,
  writing: string,
  correct: string,
  gapPrompt: string,
  gapAnswer: string,
): AuthoredClass {
  const id = date.replace(/-/g, '')
  return {
    title,
    titleEs,
    goalEs,
    explanation,
    explanationEs,
    exercises: [
      mcq(`${id}-1`, 'Choose the correct sentence.', [correct, 'She go yesterday to home.', 'I am agree with you.'], correct, 'This sentence follows today’s rule.', 'Esta oración sigue la regla de hoy.'),
      gap(`${id}-2`, gapPrompt, gapAnswer, 'Check the verb form.', 'Revisa la forma verbal.'),
      tf(`${id}-3`, 'You should use today’s language in speaking and writing.', 'True', 'Every class ends with production.', 'Cada clase termina con producción.'),
      mcq(`${id}-4`, 'A strong B1 answer usually has…', ['one word', 'a reason or example', 'only Spanish'], 'a reason or example', 'Reasons raise your speaking and writing score.', 'Las razones suben el puntaje.'),
      gap(`${id}-5`, 'Complete: I usually ___ at 8 p.m.', 'study', 'Present simple for routine.', 'Presente simple para rutina.'),
      mcq(`${id}-6`, 'What should you do after a mistake?', ['Ignore it', 'Write the correct sentence', 'Stop the class'], 'Write the correct sentence', 'Correction builds accuracy.', 'Corregir construye precisión.'),
    ],
    readingTitle: `Reading · ${title}`,
    reading,
    readingQs: [
      tf(`${id}-r1`, 'The text is connected to tonight’s class.', 'True', 'The reading practises today’s topic.', 'La lectura practica el tema de hoy.'),
      mcq(`${id}-r2`, 'What should you do after reading?', ['Close the book immediately', 'Answer the questions', 'Translate every word first'], 'Answer the questions', 'Answer, then check.', 'Responde y luego revisa.'),
      gap(`${id}-r3`, 'Mafe studies from 8 to __.', '10', 'Study time is 8 to 10.', 'El horario es de 8 a 10.'),
    ],
    listeningTitle: `Listening · ${title}`,
    listening,
    listeningQs: [
      mcq(`${id}-l1`, 'What is the speaker practising?', [title, 'only cooking', 'only sport'], title, 'The listening follows today’s topic.', 'El listening sigue el tema de hoy.'),
      tf(`${id}-l2`, 'The speaker studies in the evening.', 'True', 'The plan is an evening plan.', 'El plan es nocturno.'),
      gap(`${id}-l3`, 'The exam is in ___.', 'June', 'The speaker mentions June.', 'Menciona June.'),
    ],
    speaking: [
      `Talk about ${title} for one minute.`,
      'Give one example from your life.',
      'What is easy and what is difficult?',
      'Answer one follow-up question with a reason.',
    ],
    writingTitle: `Writing · ${title}`,
    writing,
    writingNotes: ['Use today’s language', 'Give a reason', 'Aim for about 100 words'],
  }
}

Object.assign(AUTHORED_CLASSES, {
  '2027-01-11': laterClass('2027-01-11', 'Present simple', 'Presente simple', 'Hablar de rutinas y hechos.', 'Use the present simple for routines, habits and facts: I study every evening. She works in a shop. Add -s or -es with he, she and it: watches, goes, studies. Questions and negatives use do/does: Does she work on Saturdays? I don’t work on Sundays. Time expressions: always, usually, every day, on Mondays. Tonight, describe a typical weekday from morning to night.', 'El presente simple sirve para rutinas y hechos. Con he/she/it se añade -s. Preguntas y negativos usan do/does.', 'Sofía works in a café in Laureles. She starts at seven and finishes at three. After work she usually goes home, cooks, and studies English. She doesn’t study on Saturday mornings because she visits her grandmother. On Sundays she revises vocabulary.', 'I work from Monday to Friday. I usually get up at six. My sister works in a hospital, so she sometimes works at night. We don’t watch TV on class days. We study English every evening.', 'Write 90–100 words about your weekly routine. Use present simple, two frequency adverbs and one negative sentence.', 'She works in a café.', 'He ___ (watch) videos in English.', 'watches'),
  '2027-01-13': laterClass('2027-01-13', 'Present continuous', 'Presente continuo', 'Hablar de lo que ocurre ahora y de situaciones temporales.', 'Use am/is/are + verb-ing for actions happening now or around now: I am studying. She is listening to a podcast. Use it for temporary situations: This month I am preparing for PET. Do not use it for permanent facts: I live in Medellín, not I am living, unless the situation is temporary. Spelling: study → studying, write → writing, sit → sitting.', 'Usa am/is/are + verbo-ing para acciones en curso o situaciones temporales. No lo uses para hechos permanentes.', 'Right now the library is quiet. Two students are reading, and a teacher is writing on the board. Mafe is sitting near the window. She is not checking her phone. She is preparing for tomorrow’s class.', 'What are you doing? I’m reviewing vocabulary. Is your brother working? No, he isn’t. He’s cooking dinner. We’re both staying at home tonight because we have class later.', 'Write 80–100 words about what people in your home or street are doing this evening, and one temporary plan for this month.', 'I am studying now.', 'Look! It ___ (rain).', 'is raining'),
  '2027-01-15': laterClass('2027-01-15', 'Daily routines', 'Rutinas diarias', 'Describir un día típico con secuenciadores.', 'Describe a day with clear order: First I get up. Then I have breakfast. After that I take the bus. Finally I start work. Use present simple and time expressions: at 6:30, in the morning, before class. Add one opinion: I like mornings because the city is quiet. This language is useful in Speaking Part 1.', 'Describe el día en orden: first, then, after that, finally. Añade una opinión con because.', 'On weekdays Ana gets up at 5:45. First she drinks water and stretches. Then she takes the metro. After work she cooks a simple dinner. Finally, from 8 to 10, she studies English. She says this routine helps her feel calm.', 'First I get up at six. Then I walk to the bus stop. After that I work until five. Finally I study English. I like this routine because I know what to do next.', 'Write 100 words about a typical weekday. Use at least four sequencers and one opinion with because.', 'First I get up, then I have breakfast.', '___ I study, I review my notes.', 'After|After that'),
  '2027-01-18': laterClass('2027-01-18', 'Past simple', 'Pasado simple', 'Contar acciones terminadas.', 'Use the past simple for finished actions: I visited Guatapé last year. Regular verbs take -ed: studied, watched. Learn irregular verbs: went, saw, had, made, took, bought. Negatives and questions use did: Did you enjoy it? I didn’t stay long. Time expressions: yesterday, last week, in 2024, two days ago.', 'El pasado simple es para acciones terminadas. Los irregulares hay que memorizarlos. Preguntas y negativos usan did.', 'Last Saturday Camila visited her cousins in Envigado. They cooked lunch, walked to the park and took photos. She didn’t take the metro because it was crowded. In the evening she watched a film and wrote five new words.', 'Did you go out last weekend? Yes, I did. I went to a small concert. We arrived late, but we enjoyed the music. I didn’t buy a T-shirt because it was expensive.', 'Write 90–100 words about last weekend. Use at least five past simple verbs, including two irregulars.', 'I went to the park yesterday.', 'We ___ (see) a film last night.', 'saw'),
  '2027-01-20': laterClass('2027-01-20', 'Past continuous', 'Pasado continuo', 'Describir acciones en progreso en el pasado.', 'Use was/were + verb-ing for an action in progress: At 9 p.m. I was studying. Often a past simple action interrupts it: I was cooking when the phone rang. Use while with the longer action: While I was walking, I saw Ana. This contrast makes stories clearer.', 'Usa was/were + -ing para una acción en progreso. El pasado simple suele interrumpirla.', 'At eight o’clock last night, Luis was waiting for the bus. It was raining, and people were running to the station. While he was standing there, his friend called. They decided to take a taxi.', 'What were you doing at nine? I was doing my homework. Was your sister sleeping? No, she was listening to music. While we were studying, the lights went out.', 'Write 90–100 words about a moment when something interrupted you. Use past continuous and past simple.', 'I was studying when she called.', 'They ___ (wait) when the bus arrived.', 'were waiting'),
  '2027-01-22': laterClass('2027-01-22', 'Telling a story', 'Contar una historia', 'Organizar una historia corta con pasado y final claro.', 'A B1 story needs a beginning, a problem and an ending. Use past tenses, sequencers and one feeling: I was nervous, but I was happy in the end. Writing Part 2 often asks for a story that starts with a given sentence. Do not change that first sentence.', 'Una historia B1 tiene inicio, problema y final. En el examen no cambies la primera oración dada.', 'Last month Nora missed the last bus. She was tired and a little worried. Then a neighbour saw her and offered a lift. In the end she arrived home safely and sent a thank-you message.', 'Let me tell you what happened. I was walking home when I found a small dog. I called the number on its collar. The owner was very grateful. In the end, it was a good evening.', 'Write a story of about 100 words. Start with: I opened the door and smiled. Include a friend and a surprise.', 'In the end, she arrived home safely.', 'The story must start with the ___ sentence.', 'given|first'),
  '2027-01-25': laterClass('2027-01-25', 'Present perfect', 'Present perfect', 'Hablar de experiencias y resultados presentes.', 'Use have/has + past participle for life experience or a past action with a present result: I have finished my homework. She has lost her keys. Use the past simple when the time is finished: I finished it yesterday. Common participles: been, gone, seen, done, written, taken.', 'Usa have/has + participio para experiencias o resultados presentes. Si el tiempo ya terminó, usa pasado simple.', 'Mafe has started a new study plan. She has already learned twenty words this week. She hasn’t taken a mock test yet, but she has downloaded the official sample papers. Yesterday she finished her first writing task.', 'Have you finished the quiz? Yes, I have. I have already checked my answers. I haven’t listened to the audio yet. I’ll do that after dinner.', 'Write 90–100 words about things you have done this year and one thing you haven’t done yet.', 'I have finished my homework.', 'She has ___ (write) the email.', 'written'),
  '2027-01-27': laterClass('2027-01-27', 'Ever and never', 'Ever y never', 'Preguntar y hablar de experiencias.', 'Have you ever…? asks about experience. I have never… means zero times. Use been to for places: I have been to Cartagena. Use gone to if the person is still there. Add a detail: I have been to Bogotá twice. The last time was in 2023.', 'Have you ever pregunta por experiencias. Been to es para lugares visitados. Añade un detalle.', 'Have you ever tried British food? Laura has never eaten fish and chips, but she has tried Indian curry. She has been to London once. She wants to go again because she loved the museums.', 'Have you ever spoken English with a tourist? Yes, I have. I have never travelled alone, but I have been to the coast many times.', 'Write 80–100 words answering: Have you ever done something for the first time that made you proud?', 'I have never been to London.', 'Have you ___ tried sushi?', 'ever'),
  '2027-01-29': laterClass('2027-01-29', 'Life experiences', 'Experiencias', 'Contar experiencias con un detalle y un sentimiento.', 'When you talk about experiences, give three things: what happened, where or when, and how you felt. Example: I have tried salsa classes. I went with my cousin, and I felt shy at first, then happy. This helps Speaking Parts 1 and 4.', 'Cuenta qué pasó, dónde o cuándo, y cómo te sentiste.', 'Daniel has tried many new things this year. He has joined a choir, and he has cooked for friends. He felt nervous before the first concert, but the audience was kind. Now he wants to learn the guitar.', 'I’ve tried climbing once. I went with friends near the city. I felt scared at the top, but I was proud later. Have you ever tried it?', 'Write 100 words about an experience you have had. Include where, when and how you felt.', 'I felt proud later.', 'I have ___ salsa classes.', 'tried'),
  '2027-02-01': laterClass('2027-02-01', 'Going to', 'Going to', 'Hablar de planes e intenciones.', 'Use be going to for plans you already have: I’m going to revise tonight. We’re going to take a mock test on Saturday. The negative is I’m not going to… Questions: Are you going to study later? This is different from a sudden decision.', 'Going to es para planes que ya tienes. No es para decisiones repentinas.', 'This month Mafe is going to focus on listening. She is going to use official sample tests, and she is not going to skip homework days. On Saturday she is going to log her score.', 'Are you going to study tonight? Yes, I am. I’m going to do the reading first. I’m not going to watch a series until I finish.', 'Write 90–100 words about your study plans for this month. Use going to at least four times.', 'I’m going to revise tonight.', 'We ___ going to take a mock test.', 'are'),
  '2027-02-03': laterClass('2027-02-03', 'Will', 'Will', 'Usar will para decisiones, ofertas y predicciones.', 'Use will for decisions made now: I’ll help you. Use it for offers: I’ll open the window. Use it for predictions: I think it will rain. The negative is won’t. After I think, we often use will: I think she will pass.', 'Will sirve para decisiones del momento, ofertas y predicciones. El negativo es won’t.', 'I think the exam will be challenging, but it will also be fair. If a question is hard, I won’t panic. I’ll read it again and move on. After the test, I’ll rest.', 'Will you call me later? Yes, I will. I think the shop will close at eight. Don’t worry, I’ll send the notes tonight.', 'Write 80–100 words with two predictions, one offer and one decision using will.', 'I think it will rain.', 'I ___ panic. I’ll stay calm.', "won't|will not"),
  '2027-02-05': laterClass('2027-02-05', 'Future plans', 'Planes futuros', 'Contrastar planes, citas y horarios.', 'Use present continuous for arrangements: I’m meeting Ana on Saturday. Use going to for intentions. Use present simple for timetables: The class starts at eight. In speaking, make plans sound natural: Would you like to…? Let’s… How about…?', 'Presente continuo para citas, going to para intenciones, presente simple para horarios.', 'On Saturday Mafe is meeting a friend at four. The café opens at three. After that she is going to review her mock test. The library closes at seven, so they will leave before then.', 'Are you doing anything on Sunday? Yes, I’m visiting my aunt. The bus leaves at ten. I’m going to take a small gift.', 'Write an email of about 100 words inviting a friend and suggesting a plan for the weekend.', 'I’m meeting Ana on Saturday.', 'The class ___ at eight.', 'starts'),
  '2027-02-08': laterClass('2027-02-08', 'Comparatives and superlatives', 'Comparativos y superlativos', 'Comparar personas, lugares y opciones.', 'Short adjectives take -er/est: cheaper, the cheapest. Long adjectives take more/most: more interesting, the most useful. Irregulars: good-better-best, bad-worse-worst, far-further-furthest. Use than in comparisons: Medellín is cooler than the coast.', 'Adjetivos cortos: -er. Largos: more. Irregulares: better, worse. Usa than para comparar.', 'For Mafe, evening study is better than morning study because the house is quieter. Listening is more difficult than reading at the moment. The most useful habit is reviewing mistakes the next day.', 'Which is easier, reading or listening? For me, reading is easier. Listening is more tiring. The most important thing is to practise both.', 'Write 100 words comparing two ways of studying. Use at least three comparatives and one superlative.', 'Evening study is better than morning study.', 'Listening is ___ difficult than reading.', 'more'),
  '2027-02-10': laterClass('2027-02-10', 'Describing people and places', 'Describir personas y lugares', 'Describir con adjetivos, there is/are y opinión.', 'Describe a place with there is/are, prepositions and adjectives: There is a small park near my house. The streets are lively at weekends. Describe a person with appearance and personality: She is tall and patient. End with an opinion and a reason.', 'Usa there is/are, preposiciones y adjetivos. Cierra con una opinión y una razón.', 'My neighbourhood is hilly and green. There is a bakery on the corner, and there are buses every few minutes. The park is peaceful in the morning. I like it because I can walk almost everywhere.', 'Tell me about your street. There are trees and a small shop. It’s noisy in the afternoon, but it’s friendly. I like my neighbours because they always say hello.', 'Write 100 words describing your neighbourhood for a visitor. Include two places and one opinion.', 'There is a bakery on the corner.', 'There ___ buses every few minutes.', 'are'),
  '2027-02-12': laterClass('2027-02-12', 'My city', 'Mi ciudad', 'Hablar de Medellín con ventaja, desventaja y recomendación.', 'When you talk about a city, organise your ideas: location, weather, transport, places to visit, food, and one recommendation. Use because, but and however. This is common in Speaking and in articles.', 'Organiza: ubicación, clima, transporte, lugares, comida y una recomendación.', 'Medellín is in a valley, so the weather is mild. The metro is useful, but rush hour can be crowded. Visitors often go to the parks and the museums. I recommend a walk in the evening, when the air is cooler.', 'What’s your city like? It’s lively and green. The weather is pleasant. One disadvantage is the traffic. However, public transport helps a lot.', 'Write an article of about 100 words: The best thing about my city. Include one advantage, one disadvantage and a recommendation.', 'The metro is useful, but rush hour can be crowded.', 'I recommend a walk ___ the evening.', 'in'),
})
