import type { ListeningLine, SpeakerGender } from '../types'

function line(speaker: string, gender: SpeakerGender, text: string, translationEs: string): ListeningLine {
  return { speaker, gender, text, translationEs }
}

const AUTHORED: Record<string, ListeningLine[]> = {
  'Hi, I’m Daniel. What’s your name? I’m Camila. Nice to meet you. Where are you from? I’m from Medellín. And you? I’m from Pereira, but I live here now. What do you do? I’m a nurse. I’m a student. I study English at night.': [
    line('Daniel', 'male', 'Hi, I’m Daniel. What’s your name?', 'Hola, soy Daniel. ¿Cómo te llamas?'),
    line('Camila', 'female', 'I’m Camila. Nice to meet you.', 'Soy Camila. Encantada de conocerte.'),
    line('Daniel', 'male', 'Where are you from?', '¿De dónde eres?'),
    line('Camila', 'female', 'I’m from Medellín. And you?', 'Soy de Medellín. ¿Y tú?'),
    line('Daniel', 'male', 'I’m from Pereira, but I live here now.', 'Soy de Pereira, pero ahora vivo aquí.'),
    line('Camila', 'female', 'What do you do?', '¿A qué te dedicas?'),
    line('Daniel', 'male', 'I’m a nurse.', 'Soy enfermero.'),
    line('Camila', 'female', 'I’m a student. I study English at night.', 'Soy estudiante. Estudio inglés por la noche.'),
  ],
  'I get up at six. I don’t drink coffee. I usually walk to the bus stop. I work from eight to five. In the evening I study English. I am never free at nine, because that is my class time.': [
    line('Luis', 'male', 'What time do you get up?', '¿A qué hora te levantas?'),
    line('Mafe', 'female', 'I get up at six. I don’t drink coffee.', 'Me levanto a las seis. No tomo café.'),
    line('Luis', 'male', 'How do you get to work?', '¿Cómo llegas al trabajo?'),
    line('Mafe', 'female', 'I usually walk to the bus stop. I work from eight to five.', 'Normalmente camino hasta la parada del bus. Trabajo de ocho a cinco.'),
    line('Luis', 'male', 'When do you study English?', '¿Cuándo estudias inglés?'),
    line('Mafe', 'female', 'In the evening I study English. I am never free at nine, because that is my class time.', 'Por la noche estudio inglés. Nunca estoy libre a las nueve, porque esa es mi hora de clase.'),
  ],
  'Do you work or study? I work in a shop, and I study English at night. What time does your class start? It starts at eight. Why are you learning English? Because I want to travel and pass B1 Preliminary.': [
    line('Teacher', 'male', 'Do you work or study?', '¿Trabajas o estudias?'),
    line('Camila', 'female', 'I work in a shop, and I study English at night.', 'Trabajo en una tienda y estudio inglés por la noche.'),
    line('Teacher', 'male', 'What time does your class start?', '¿A qué hora empieza tu clase?'),
    line('Camila', 'female', 'It starts at eight.', 'Empieza a las ocho.'),
    line('Teacher', 'male', 'Why are you learning English?', '¿Por qué estás aprendiendo inglés?'),
    line('Camila', 'female', 'Because I want to travel and pass B1 Preliminary.', 'Porque quiero viajar y aprobar el B1 Preliminary.'),
  ],
  'I work from Monday to Friday. I usually get up at six. My sister works in a hospital, so she sometimes works at night. We don’t watch TV on class days. We study English every evening.': [
    line('Daniel', 'male', 'Do you work every day?', '¿Trabajas todos los días?'),
    line('Laura', 'female', 'I work from Monday to Friday. I usually get up at six.', 'Trabajo de lunes a viernes. Normalmente me levanto a las seis.'),
    line('Daniel', 'male', 'Does your sister work at night?', '¿Tu hermana trabaja de noche?'),
    line('Laura', 'female', 'My sister works in a hospital, so she sometimes works at night.', 'Mi hermana trabaja en un hospital, así que a veces trabaja de noche.'),
    line('Laura', 'female', 'We don’t watch TV on class days. We study English every evening.', 'No vemos televisión los días de clase. Estudiamos inglés cada noche.'),
  ],
  'What are you doing? I’m reviewing vocabulary. Is your brother working? No, he isn’t. He’s cooking dinner. We’re both staying at home tonight because we have class later.': [
    line('Daniel', 'male', 'What are you doing?', '¿Qué estás haciendo?'),
    line('Sara', 'female', 'I’m reviewing vocabulary.', 'Estoy repasando vocabulario.'),
    line('Daniel', 'male', 'Is your brother working?', '¿Tu hermano está trabajando?'),
    line('Sara', 'female', 'No, he isn’t. He’s cooking dinner.', 'No, no está trabajando. Está cocinando la cena.'),
    line('Sara', 'female', 'We’re both staying at home tonight because we have class later.', 'Esta noche los dos nos quedamos en casa porque más tarde tenemos clase.'),
  ],
  'First I get up at six. Then I walk to the bus stop. After that I work until five. Finally I study English. I like this routine because I know what to do next.': [
    line('Luis', 'male', 'What is your weekday routine?', '¿Cuál es tu rutina entre semana?'),
    line('Ana', 'female', 'First I get up at six. Then I walk to the bus stop.', 'Primero me levanto a las seis. Luego camino hasta la parada del bus.'),
    line('Ana', 'female', 'After that I work until five. Finally I study English.', 'Después trabajo hasta las cinco. Por último estudio inglés.'),
    line('Luis', 'male', 'Do you like that routine?', '¿Te gusta esa rutina?'),
    line('Ana', 'female', 'I like this routine because I know what to do next.', 'Me gusta esta rutina porque sé qué hacer después.'),
  ],
  'Did you go out last weekend? Yes, I did. I went to a small concert. We arrived late, but we enjoyed the music. I didn’t buy a T-shirt because it was expensive.': [
    line('Luis', 'male', 'Did you go out last weekend?', '¿Saliste el fin de semana pasado?'),
    line('Camila', 'female', 'Yes, I did. I went to a small concert.', 'Sí, salí. Fui a un concierto pequeño.'),
    line('Camila', 'female', 'We arrived late, but we enjoyed the music.', 'Llegamos tarde, pero disfrutamos la música.'),
    line('Camila', 'female', 'I didn’t buy a T-shirt because it was expensive.', 'No compré una camiseta porque era cara.'),
  ],
  'What were you doing at nine? I was doing my homework. Was your sister sleeping? No, she was listening to music. While we were studying, the lights went out.': [
    line('Teacher', 'male', 'What were you doing at nine?', '¿Qué estabas haciendo a las nueve?'),
    line('Nora', 'female', 'I was doing my homework.', 'Estaba haciendo la tarea.'),
    line('Teacher', 'male', 'Was your sister sleeping?', '¿Tu hermana estaba durmiendo?'),
    line('Nora', 'female', 'No, she was listening to music.', 'No, estaba escuchando música.'),
    line('Nora', 'female', 'While we were studying, the lights went out.', 'Mientras estudiábamos, se fue la luz.'),
  ],
  'Let me tell you what happened. I was walking home when I found a small dog. I called the number on its collar. The owner was very grateful. In the end, it was a good evening.': [
    line('Sara', 'female', 'You look happy. What happened?', 'Te ves contento. ¿Qué pasó?'),
    line('Daniel', 'male', 'Let me tell you what happened. I was walking home when I found a small dog.', 'Déjame contarte lo que pasó. Iba caminando a casa cuando encontré un perro pequeño.'),
    line('Daniel', 'male', 'I called the number on its collar. The owner was very grateful.', 'Llamé al número de su collar. El dueño estaba muy agradecido.'),
    line('Sara', 'female', 'So it was a good evening?', '¿Entonces fue una buena noche?'),
    line('Daniel', 'male', 'In the end, it was a good evening.', 'Al final, fue una buena noche.'),
  ],
  'Have you finished the quiz? Yes, I have. I have already checked my answers. I haven’t listened to the audio yet. I’ll do that after dinner.': [
    line('Sara', 'female', 'Have you finished the quiz?', '¿Ya terminaste el quiz?'),
    line('Luis', 'male', 'Yes, I have. I have already checked my answers.', 'Sí, ya lo terminé. Ya revisé mis respuestas.'),
    line('Luis', 'male', 'I haven’t listened to the audio yet. I’ll do that after dinner.', 'Todavía no he escuchado el audio. Lo haré después de cenar.'),
  ],
  'Have you ever spoken English with a tourist? Yes, I have. I have never travelled alone, but I have been to the coast many times.': [
    line('Teacher', 'male', 'Have you ever spoken English with a tourist?', '¿Alguna vez has hablado inglés con un turista?'),
    line('Laura', 'female', 'Yes, I have. I have never travelled alone, but I have been to the coast many times.', 'Sí. Nunca he viajado sola, pero he ido a la costa muchas veces.'),
  ],
  'I’ve tried climbing once. I went with friends near the city. I felt scared at the top, but I was proud later. Have you ever tried it?': [
    line('Luis', 'male', 'Have you ever tried climbing?', '¿Alguna vez has probado la escalada?'),
    line('Camila', 'female', 'I’ve tried climbing once. I went with friends near the city.', 'He probado la escalada una vez. Fui con amigos cerca de la ciudad.'),
    line('Camila', 'female', 'I felt scared at the top, but I was proud later.', 'Me sentí asustada arriba, pero después me sentí orgullosa.'),
    line('Camila', 'female', 'Have you ever tried it?', '¿Alguna vez lo has probado?'),
  ],
  'Are you going to study tonight? Yes, I am. I’m going to do the reading first. I’m not going to watch a series until I finish.': [
    line('Daniel', 'male', 'Are you going to study tonight?', '¿Vas a estudiar esta noche?'),
    line('Mafe', 'female', 'Yes, I am. I’m going to do the reading first.', 'Sí. Primero voy a hacer la lectura.'),
    line('Mafe', 'female', 'I’m not going to watch a series until I finish.', 'No voy a ver una serie hasta que termine.'),
  ],
  'Will you call me later? Yes, I will. I think the shop will close at eight. Don’t worry, I’ll send the notes tonight.': [
    line('Sara', 'female', 'Will you call me later?', '¿Me llamarás más tarde?'),
    line('Luis', 'male', 'Yes, I will. I think the shop will close at eight.', 'Sí, te llamaré. Creo que la tienda cerrará a las ocho.'),
    line('Luis', 'male', 'Don’t worry, I’ll send the notes tonight.', 'No te preocupes, te enviaré los apuntes esta noche.'),
  ],
  'Are you doing anything on Sunday? Yes, I’m visiting my aunt. The bus leaves at ten. I’m going to take a small gift.': [
    line('Ana', 'female', 'Are you doing anything on Sunday?', '¿Vas a hacer algo el domingo?'),
    line('Daniel', 'male', 'Yes, I’m visiting my aunt. The bus leaves at ten.', 'Sí, voy a visitar a mi tía. El bus sale a las diez.'),
    line('Daniel', 'male', 'I’m going to take a small gift.', 'Voy a llevar un regalo pequeño.'),
  ],
  'Which is easier, reading or listening? For me, reading is easier. Listening is more tiring. The most important thing is to practise both.': [
    line('Teacher', 'male', 'Which is easier, reading or listening?', '¿Qué es más fácil, reading o listening?'),
    line('Mafe', 'female', 'For me, reading is easier. Listening is more tiring.', 'Para mí, reading es más fácil. Listening cansa más.'),
    line('Mafe', 'female', 'The most important thing is to practise both.', 'Lo más importante es practicar las dos.'),
  ],
  'Tell me about your street. There are trees and a small shop. It’s noisy in the afternoon, but it’s friendly. I like my neighbours because they always say hello.': [
    line('Laura', 'female', 'Tell me about your street.', 'Cuéntame sobre tu calle.'),
    line('Sofía', 'female', 'There are trees and a small shop. It’s noisy in the afternoon, but it’s friendly.', 'Hay árboles y una tienda pequeña. Por la tarde es ruidosa, pero es amable.'),
    line('Sofía', 'female', 'I like my neighbours because they always say hello.', 'Me gustan mis vecinos porque siempre saludan.'),
  ],
  'What’s your city like? It’s lively and green. The weather is pleasant. One disadvantage is the traffic. However, public transport helps a lot.': [
    line('Teacher', 'male', 'What’s your city like?', '¿Cómo es tu ciudad?'),
    line('Mafe', 'female', 'It’s lively and green. The weather is pleasant.', 'Es animada y verde. El clima es agradable.'),
    line('Mafe', 'female', 'One disadvantage is the traffic. However, public transport helps a lot.', 'Una desventaja es el tráfico. Sin embargo, el transporte público ayuda mucho.'),
  ],
}

export function compactListeningLines(topic: string, week: number): ListeningLine[] {
  return [
    line(
      'Teacher',
      'male',
      `Hello. This is your listening practice for week ${week}. Today we are working on ${topic}.`,
      `Hola. Esta es tu práctica de listening de la semana ${week}. Hoy trabajamos ${topic}.`,
    ),
    line(
      'Student',
      'female',
      'I study every evening. I revise old words, and I want a high score in June.',
      'Estudio cada noche. Repaso palabras viejas y quiero una nota alta en junio.',
    ),
    line('Teacher', 'male', 'Is listening difficult for you?', '¿El listening te parece difícil?'),
    line(
      'Student',
      'female',
      'Yes. I listen twice, just like in the exam. At the end, I write three new sentences.',
      'Sí. Escucho dos veces, como en el examen. Al final, escribo tres oraciones nuevas.',
    ),
  ]
}

export function homeworkListeningLines(): ListeningLine[] {
  return [
    line(
      'Guide',
      'female',
      'Use the external listening page. After listening, write five key points in English.',
      'Usa la página externa de listening. Después de escuchar, escribe cinco ideas clave en inglés.',
    ),
  ]
}

export function linesForScript(script: string): ListeningLine[] {
  if (AUTHORED[script]) return AUTHORED[script]
  if (script.startsWith('Hello. This is your listening practice for week')) {
    const week = Number(script.split('week ')[1]?.split('.')[0] ?? '1')
    const topic = script.split('working on ')[1]?.split('.')[0] ?? 'today’s topic'
    return compactListeningLines(topic, week)
  }
  if (script.startsWith('Use the external listening page.')) return homeworkListeningLines()
  return [line('Speaker', 'neutral', script, script)]
}

export function scriptFromLines(lines: ListeningLine[]): string {
  return lines.map((item) => item.text).join(' ')
}
