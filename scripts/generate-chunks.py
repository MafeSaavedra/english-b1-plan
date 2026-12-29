#!/usr/bin/env python3
"""Curated B1 lexical chunks for the study planner."""

# chunk, meaningEs, example, exampleEs, function, examPart, topics
RAW = []

def add(function, exam, topics, rows):
    for chunk, meaning, example, example_es in rows:
        RAW.append((chunk, meaning, example, example_es, function, exam, topics))

add("Opiniones", "Speaking Part 4", "opinions", [
    ("In my opinion", "En mi opinión", "In my opinion, the film was better than the book.", "En mi opinión, la película fue mejor que el libro."),
    ("I think that", "Creo que", "I think that public transport is useful.", "Creo que el transporte público es útil."),
    ("I believe that", "Creo que / considero que", "I believe that practice is more important than talent.", "Creo que la práctica es más importante que el talento."),
    ("From my point of view", "Desde mi punto de vista", "From my point of view, evenings are better for studying.", "Desde mi punto de vista, las noches son mejores para estudiar."),
    ("As far as I know", "Que yo sepa", "As far as I know, the exam is in June.", "Que yo sepa, el examen es en junio."),
    ("It seems to me that", "Me parece que", "It seems to me that listening is harder.", "Me parece que el listening es más difícil."),
    ("Personally, I", "Personalmente, yo", "Personally, I prefer studying at night.", "Personalmente, prefiero estudiar de noche."),
    ("If you ask me", "Si me preguntas", "If you ask me, the story was too short.", "Si me preguntas, la historia fue demasiado corta."),
    ("I'm convinced that", "Estoy convencida de que", "I'm convinced that daily practice works.", "Estoy convencida de que la práctica diaria funciona."),
    ("The way I see it", "Como yo lo veo", "The way I see it, both options are possible.", "Como yo lo veo, las dos opciones son posibles."),
    ("I have the impression that", "Tengo la impresión de que", "I have the impression that she is nervous.", "Tengo la impresión de que ella está nerviosa."),
    ("To my mind", "A mi parecer", "To my mind, the second photo is clearer.", "A mi parecer, la segunda foto es más clara."),
    ("What I mean is", "Lo que quiero decir es", "What I mean is that we need more time.", "Lo que quiero decir es que necesitamos más tiempo."),
    ("The main reason is", "La razón principal es", "The main reason is that I want a high score.", "La razón principal es que quiero una nota alta."),
    ("That's why", "Por eso", "I was tired. That's why I went to bed early.", "Estaba cansada. Por eso me acosté temprano."),
    ("For this reason", "Por esta razón", "For this reason, I revise every evening.", "Por esta razón, repaso cada noche."),
    ("It is clear that", "Está claro que", "It is clear that the notice is important.", "Está claro que el aviso es importante."),
    ("There is no doubt that", "No hay duda de que", "There is no doubt that speaking needs practice.", "No hay duda de que speaking necesita práctica."),
    ("I would say that", "Yo diría que", "I would say that the article is well organised.", "Yo diría que el artículo está bien organizado."),
    ("As I see it", "Según lo veo", "As I see it, the email answers every point.", "Según lo veo, el correo responde cada punto."),
])

add("Acordar y discrepar", "Speaking Part 3", "agreement", [
    ("I agree with you", "Estoy de acuerdo contigo", "I agree with you about the meeting time.", "Estoy de acuerdo contigo sobre la hora de la reunión."),
    ("I don't agree", "No estoy de acuerdo", "I don't agree, but I understand your idea.", "No estoy de acuerdo, pero entiendo tu idea."),
    ("That's a good point", "Es un buen punto", "That's a good point, but it may be expensive.", "Es un buen punto, pero puede ser caro."),
    ("I see what you mean", "Entiendo lo que quieres decir", "I see what you mean, although I prefer the other plan.", "Entiendo lo que quieres decir, aunque prefiero el otro plan."),
    ("You're right", "Tienes razón", "You're right, we should leave earlier.", "Tienes razón, deberíamos salir antes."),
    ("Exactly", "Exacto", "Exactly, that is the problem.", "Exacto, ese es el problema."),
    ("I suppose so", "Supongo que sí", "I suppose so, if we start now.", "Supongo que sí, si empezamos ahora."),
    ("Not necessarily", "No necesariamente", "Not necessarily, there is another option.", "No necesariamente, hay otra opción."),
    ("I'm not so sure", "No estoy tan segura", "I'm not so sure, because the weather may change.", "No estoy tan segura, porque el clima puede cambiar."),
    ("On the contrary", "Al contrario", "On the contrary, the task was easier than I expected.", "Al contrario, la tarea fue más fácil de lo que esperaba."),
    ("I partly agree", "Estoy de acuerdo en parte", "I partly agree, but the price is too high.", "Estoy de acuerdo en parte, pero el precio es demasiado alto."),
    ("That may be true, but", "Puede ser cierto, pero", "That may be true, but we need a cheaper option.", "Puede ser cierto, pero necesitamos una opción más barata."),
    ("I see it differently", "Lo veo de otra manera", "I see it differently, because I live far away.", "Lo veo de otra manera, porque vivo lejos."),
    ("Fair enough", "Me parece bien / de acuerdo", "Fair enough, let's choose the park.", "Me parece bien, elijamos el parque."),
    ("I couldn't agree more", "No podría estar más de acuerdo", "I couldn't agree more with that suggestion.", "No podría estar más de acuerdo con esa sugerencia."),
    ("That's not always true", "Eso no siempre es cierto", "That's not always true for every student.", "Eso no siempre es cierto para cada estudiante."),
    ("I take your point", "Entiendo tu punto", "I take your point, and I still prefer Friday.", "Entiendo tu punto, y aun así prefiero el viernes."),
    ("Let's agree on", "Pongámonos de acuerdo en", "Let's agree on a time for the call.", "Pongámonos de acuerdo en una hora para la llamada."),
    ("We both think that", "Los dos pensamos que", "We both think that the museum is a good idea.", "Los dos pensamos que el museo es una buena idea."),
    ("I'm afraid I disagree", "Me temo que no estoy de acuerdo", "I'm afraid I disagree with that plan.", "Me temo que no estoy de acuerdo con ese plan."),
])

add("Sugerencias", "Speaking Part 3", "suggestions", [
    ("What about", "Qué tal / qué te parece", "What about meeting at the library?", "¿Qué tal si quedamos en la biblioteca?"),
    ("How about", "Qué tal si", "How about taking the metro?", "¿Qué tal si tomamos el metro?"),
    ("Why don't we", "Por qué no", "Why don't we start with the easy questions?", "¿Por qué no empezamos con las preguntas fáciles?"),
    ("Shall we", "Vamos a / ¿hacemos?", "Shall we check the answers together?", "¿Revisamos las respuestas juntas?"),
    ("Let's", "Vamos a", "Let's write the email first.", "Escribamos el correo primero."),
    ("We could", "Podríamos", "We could visit the museum on Saturday.", "Podríamos visitar el museo el sábado."),
    ("I suggest", "Sugiero", "I suggest we leave at seven.", "Sugiero que salgamos a las siete."),
    ("It might be a good idea to", "Podría ser buena idea", "It might be a good idea to book early.", "Podría ser buena idea reservar temprano."),
    ("Have you thought about", "Has pensado en", "Have you thought about a cheaper hotel?", "¿Has pensado en un hotel más barato?"),
    ("Maybe we should", "Quizá deberíamos", "Maybe we should ask the teacher.", "Quizá deberíamos preguntarle a la profesora."),
    ("I'd recommend", "Recomendaría", "I'd recommend the morning class.", "Recomendaría la clase de la mañana."),
    ("If I were you", "Yo que tú", "If I were you, I would revise tonight.", "Yo que tú, repasaría esta noche."),
    ("You should", "Deberías", "You should read the question twice.", "Deberías leer la pregunta dos veces."),
    ("It's worth", "Vale la pena", "It's worth practising speaking every day.", "Vale la pena practicar speaking todos los días."),
    ("Why not", "Por qué no", "Why not try the sample test?", "¿Por qué no pruebas el examen de muestra?"),
    ("We'd better", "Más vale que", "We'd better leave now.", "Más vale que salgamos ahora."),
    ("How does that sound", "Qué te parece", "We can meet at six. How does that sound?", "Podemos quedar a las seis. ¿Qué te parece?"),
    ("Would it help if", "Ayudaría si", "Would it help if I sent the notes?", "¿Ayudaría si te envío los apuntes?"),
    ("One option is", "Una opción es", "One option is to study after dinner.", "Una opción es estudiar después de cenar."),
    ("Another possibility is", "Otra posibilidad es", "Another possibility is to take the bus.", "Otra posibilidad es tomar el bus."),
])

add("Preferencias", "Speaking Part 1", "preferences", [
    ("I'd rather", "Preferiría", "I'd rather stay at home tonight.", "Preferiría quedarme en casa esta noche."),
    ("I'd prefer to", "Preferiría", "I'd prefer to write the story.", "Preferiría escribir la historia."),
    ("I prefer A to B", "Prefiero A a B", "I prefer tea to coffee.", "Prefiero el té al café."),
    ("I like ... better", "Me gusta más", "I like the second photo better.", "Me gusta más la segunda foto."),
    ("My favourite", "Mi favorito", "My favourite subject is history.", "Mi materia favorita es historia."),
    ("I'm more interested in", "Me interesa más", "I'm more interested in travel than sport.", "Me interesa más viajar que el deporte."),
    ("I'd love to", "Me encantaría", "I'd love to visit Cartagena.", "Me encantaría visitar Cartagena."),
    ("I don't mind", "No me importa", "I don't mind studying in the evening.", "No me importa estudiar de noche."),
    ("I'm keen on", "Me gusta mucho", "I'm keen on photography.", "Me gusta mucho la fotografía."),
    ("Nothing special", "Nada especial", "I did nothing special last weekend.", "No hice nada especial el fin de semana pasado."),
    ("It depends on", "Depende de", "It depends on the weather.", "Depende del clima."),
    ("I'm not sure, but", "No estoy segura, pero", "I'm not sure, but I think the shop is open.", "No estoy segura, pero creo que la tienda está abierta."),
    ("If I had to choose", "Si tuviera que elegir", "If I had to choose, I would pick the article.", "Si tuviera que elegir, escogería el artículo."),
    ("The best thing is", "Lo mejor es", "The best thing is the quiet neighbourhood.", "Lo mejor es el barrio tranquilo."),
    ("I can't stand", "No soporto", "I can't stand noisy streets at night.", "No soporto las calles ruidosas de noche."),
    ("I'm used to", "Estoy acostumbrada a", "I'm used to studying after dinner.", "Estoy acostumbrada a estudiar después de cenar."),
    ("Get used to", "Acostumbrarse a", "You will get used to the exam timing.", "Te acostumbrarás al tiempo del examen."),
    ("I'd be happy to", "Con gusto", "I'd be happy to help with the plan.", "Con gusto ayudo con el plan."),
    ("That sounds great", "Suena genial", "That sounds great, let's do it.", "Suena genial, hagámoslo."),
    ("That sounds good", "Suena bien", "Saturday at four? That sounds good.", "¿El sábado a las cuatro? Suena bien."),
])

add("Conectores de tiempo", "Writing and Speaking", "time", [
    ("Whenever you want", "Cuando quieras", "Call me whenever you want.", "Llámame cuando quieras."),
    ("Whenever you need me", "Cuando me necesites", "I'm here whenever you need me.", "Estoy aquí cuando me necesites."),
    ("As soon as", "Tan pronto como", "Call me as soon as you arrive.", "Llámame tan pronto como llegues."),
    ("As soon as possible", "Lo antes posible", "Please reply as soon as possible.", "Por favor responde lo antes posible."),
    ("While", "Mientras", "While I was cooking, she called.", "Mientras cocinaba, ella llamó."),
    ("Until", "Hasta", "Wait until the recording finishes.", "Espera hasta que termine la grabación."),
    ("By the time", "Para cuando", "By the time we arrived, the film had started.", "Para cuando llegamos, la película había empezado."),
    ("Before", "Antes de", "Check the timetable before you leave.", "Revisa el horario antes de salir."),
    ("After that", "Después de eso", "We had dinner. After that, we studied.", "Cenamos. Después de eso, estudiamos."),
    ("At the same time", "Al mismo tiempo", "Listen and read at the same time.", "Escucha y lee al mismo tiempo."),
    ("In the meantime", "Mientras tanto", "The bus is late. In the meantime, read the notes.", "El bus va tarde. Mientras tanto, lee los apuntes."),
    ("Sooner or later", "Tarde o temprano", "Sooner or later, practice shows.", "Tarde o temprano, la práctica se nota."),
    ("From time to time", "De vez en cuando", "I watch films in English from time to time.", "De vez en cuando veo películas en inglés."),
    ("These days", "Hoy en día", "These days I study every evening.", "Hoy en día estudio cada noche."),
    ("At the moment", "En este momento", "At the moment I am preparing for the exam.", "En este momento me estoy preparando para el examen."),
    ("In the end", "Al final", "In the end, we chose the park.", "Al final, elegimos el parque."),
    ("At first", "Al principio", "At first the exercise seemed difficult.", "Al principio el ejercicio parecía difícil."),
    ("Later on", "Más tarde", "Later on, we checked the answers.", "Más tarde, revisamos las respuestas."),
    ("For a while", "Durante un rato", "We waited for a while.", "Esperamos durante un rato."),
    ("Once", "Una vez que", "Once you finish, check your spelling.", "Una vez que termines, revisa la ortografía."),
])

add("Conectores para writing", "Writing Parts 1 and 2", "linking", [
    ("On the other hand", "Por otro lado", "Buses are cheap. On the other hand, they can be slow.", "Los buses son baratos. Por otro lado, pueden ser lentos."),
    ("In addition", "Además", "In addition, the hotel is near the beach.", "Además, el hotel está cerca de la playa."),
    ("What's more", "Además", "What's more, the staff were friendly.", "Además, el personal fue amable."),
    ("For example", "Por ejemplo", "I like fruit, for example mango.", "Me gusta la fruta, por ejemplo el mango."),
    ("For instance", "Por ejemplo", "Some tasks, for instance Part 6, need grammar.", "Algunas tareas, por ejemplo la parte 6, necesitan gramática."),
    ("However", "Sin embargo", "The room was small. However, it was clean.", "La habitación era pequeña. Sin embargo, estaba limpia."),
    ("Although", "Aunque", "Although it was late, we kept studying.", "Aunque era tarde, seguimos estudiando."),
    ("Despite", "A pesar de", "Despite the noise, I finished the test.", "A pesar del ruido, terminé el test."),
    ("Therefore", "Por lo tanto", "I was tired; therefore, I stopped.", "Estaba cansada; por lo tanto, paré."),
    ("As a result", "Como resultado", "I practised daily. As a result, I felt calmer.", "Practiqué a diario. Como resultado, me sentí más tranquila."),
    ("In contrast", "En contraste", "In contrast, the second photo is indoors.", "En contraste, la segunda foto es en interiores."),
    ("Similarly", "De forma similar", "Similarly, the listening task needs two listens.", "De forma similar, la tarea de listening necesita dos escuchas."),
    ("In other words", "En otras palabras", "In other words, answer every note.", "En otras palabras, responde cada nota."),
    ("To sum up", "En resumen", "To sum up, the trip was useful.", "En resumen, el viaje fue útil."),
    ("All in all", "En conjunto", "All in all, I enjoyed the course.", "En conjunto, disfruté el curso."),
    ("First of all", "En primer lugar", "First of all, read the question.", "En primer lugar, lee la pregunta."),
    ("Finally", "Por último", "Finally, check the word count.", "Por último, revisa el número de palabras."),
    ("Because of", "Debido a", "We were late because of the traffic.", "Llegamos tarde debido al tráfico."),
    ("Due to", "Debido a", "The delay was due to the weather.", "El retraso se debió al clima."),
    ("Even though", "Aunque", "Even though I was nervous, I spoke.", "Aunque estaba nerviosa, hablé."),
])

add("Correo", "Writing Part 1", "email", [
    ("Hi Sam", "Hola Sam", "Hi Sam, thanks for your email.", "Hola Sam, gracias por tu correo."),
    ("Thanks for your email", "Gracias por tu correo", "Thanks for your email. It was lovely to hear from you.", "Gracias por tu correo. Me alegró saber de ti."),
    ("It was great to hear from you", "Me alegró saber de ti", "It was great to hear from you after so long.", "Me alegró saber de ti después de tanto tiempo."),
    ("I'm writing to", "Te escribo para", "I'm writing to invite you to dinner.", "Te escribo para invitarte a cenar."),
    ("I'm sorry I didn't reply sooner", "Siento no haber respondido antes", "I'm sorry I didn't reply sooner.", "Siento no haber respondido antes."),
    ("How are you?", "¿Cómo estás?", "How are you? I hope you are well.", "¿Cómo estás? Espero que estés bien."),
    ("I hope you're well", "Espero que estés bien", "I hope you're well and enjoying the holidays.", "Espero que estés bien y disfrutando las vacaciones."),
    ("You asked me about", "Me preguntaste sobre", "You asked me about my weekend.", "Me preguntaste sobre mi fin de semana."),
    ("I'd like to suggest", "Me gustaría sugerir", "I'd like to suggest Saturday evening.", "Me gustaría sugerir el sábado por la noche."),
    ("Would you like to", "Te gustaría", "Would you like to come to the concert?", "¿Te gustaría venir al concierto?"),
    ("Let me know", "Avísame", "Let me know if Saturday is possible.", "Avísame si el sábado es posible."),
    ("Please let me know", "Por favor avísame", "Please let me know what time you arrive.", "Por favor avísame a qué hora llegas."),
    ("I'm looking forward to", "Tengo muchas ganas de", "I'm looking forward to seeing you.", "Tengo muchas ganas de verte."),
    ("Looking forward to hearing from you", "Quedo atenta a tu respuesta", "Looking forward to hearing from you.", "Quedo atenta a tu respuesta."),
    ("Best wishes", "Un abrazo / saludos", "Best wishes, Mafe", "Un abrazo, Mafe"),
    ("See you soon", "Nos vemos pronto", "See you soon, and thanks again.", "Nos vemos pronto, y gracias otra vez."),
    ("Take care", "Cuídate", "Take care and write soon.", "Cuídate y escribe pronto."),
    ("Sorry for the late reply", "Perdona la respuesta tardía", "Sorry for the late reply. I was busy.", "Perdona la respuesta tardía. Estaba ocupada."),
    ("Thanks again for", "Gracias otra vez por", "Thanks again for the invitation.", "Gracias otra vez por la invitación."),
    ("If you have any questions", "Si tienes alguna pregunta", "If you have any questions, just ask.", "Si tienes alguna pregunta, solo pregunta."),
])

add("Narración", "Writing Part 2", "story", [
    ("One day", "Un día", "One day, I found a small key.", "Un día, encontré una llave pequeña."),
    ("Suddenly", "De repente", "Suddenly, the lights went out.", "De repente, se fue la luz."),
    ("At that moment", "En ese momento", "At that moment, I understood the problem.", "En ese momento, entendí el problema."),
    ("A few minutes later", "Unos minutos después", "A few minutes later, the bus arrived.", "Unos minutos después, llegó el bus."),
    ("The next morning", "A la mañana siguiente", "The next morning, everything was quiet.", "A la mañana siguiente, todo estaba tranquilo."),
    ("To begin with", "Para empezar", "To begin with, the street was empty.", "Para empezar, la calle estaba vacía."),
    ("After a while", "Después de un rato", "After a while, we heard music.", "Después de un rato, oímos música."),
    ("In the end", "Al final", "In the end, she found her bag.", "Al final, ella encontró su bolso."),
    ("Luckily", "Por suerte", "Luckily, a neighbour helped us.", "Por suerte, un vecino nos ayudó."),
    ("Unfortunately", "Por desgracia", "Unfortunately, the shop was closed.", "Por desgracia, la tienda estaba cerrada."),
    ("I couldn't believe", "No podía creer", "I couldn't believe what I saw.", "No podía creer lo que vi."),
    ("It was a surprise", "Fue una sorpresa", "It was a surprise to see my old teacher.", "Fue una sorpresa ver a mi antigua profesora."),
    ("I decided to", "Decidí", "I decided to call my friend.", "Decidí llamar a mi amigo."),
    ("Without thinking", "Sin pensarlo", "Without thinking, I opened the door.", "Sin pensarlo, abrí la puerta."),
    ("As soon as I", "Tan pronto como", "As soon as I arrived, I sent a message.", "Tan pronto como llegué, envié un mensaje."),
    ("I felt nervous", "Me sentí nerviosa", "I felt nervous, but I continued.", "Me sentí nerviosa, pero continué."),
    ("To my surprise", "Para mi sorpresa", "To my surprise, the answer was easy.", "Para mi sorpresa, la respuesta fue fácil."),
    ("The story ends when", "La historia termina cuando", "The story ends when they return home.", "La historia termina cuando vuelven a casa."),
    ("From that day on", "Desde ese día", "From that day on, she practised every evening.", "Desde ese día, practicó cada noche."),
    ("I'll never forget", "Nunca olvidaré", "I'll never forget that journey.", "Nunca olvidaré ese viaje."),
])

add("Speaking y turnos", "Speaking Parts 1–4", "speaking", [
    ("To be honest", "Para ser sincera", "To be honest, I prefer the first photo.", "Para ser sincera, prefiero la primera foto."),
    ("Well", "Bueno", "Well, it depends on the day.", "Bueno, depende del día."),
    ("Let me think", "Déjame pensar", "Let me think. I usually study at night.", "Déjame pensar. Normalmente estudio de noche."),
    ("That's a difficult question", "Es una pregunta difícil", "That's a difficult question, but I'll try.", "Es una pregunta difícil, pero lo intentaré."),
    ("What do you think?", "¿Qué piensas?", "What do you think about this idea?", "¿Qué piensas de esta idea?"),
    ("Do you agree?", "¿Estás de acuerdo?", "The park is quieter. Do you agree?", "El parque es más tranquilo. ¿Estás de acuerdo?"),
    ("Can I add something?", "¿Puedo añadir algo?", "Can I add something about the price?", "¿Puedo añadir algo sobre el precio?"),
    ("Sorry, could you repeat that?", "Perdón, ¿puedes repetir?", "Sorry, could you repeat that?", "Perdón, ¿puedes repetir eso?"),
    ("What I mean is", "Lo que quiero decir es", "What I mean is that both photos show people.", "Lo que quiero decir es que las dos fotos muestran personas."),
    ("In the photo I can see", "En la foto puedo ver", "In the photo I can see two friends.", "En la foto puedo ver a dos amigos."),
    ("It looks like", "Parece que", "It looks like they are cooking.", "Parece que están cocinando."),
    ("They seem to be", "Parecen estar", "They seem to be enjoying the class.", "Parecen estar disfrutando la clase."),
    ("On the left", "A la izquierda", "On the left, there is a window.", "A la izquierda, hay una ventana."),
    ("In the background", "Al fondo", "In the background, I can see trees.", "Al fondo, puedo ver árboles."),
    ("Shall I start?", "¿Empiezo yo?", "Shall I start with the first picture?", "¿Empiezo con la primera imagen?"),
    ("After you", "Después de ti", "After you. What do you think?", "Después de ti. ¿Qué piensas?"),
    ("That's interesting", "Qué interesante", "That's interesting. Tell me more.", "Qué interesante. Cuéntame más."),
    ("I hadn't thought of that", "No había pensado en eso", "I hadn't thought of that option.", "No había pensado en esa opción."),
    ("Let me explain", "Déjame explicar", "Let me explain my reason.", "Déjame explicar mi razón."),
    ("So, to sum up", "Entonces, en resumen", "So, to sum up, we choose the museum.", "Entonces, en resumen, elegimos el museo."),
])

add("Colocaciones", "Use of language", "collocations", [
    ("Make a decision", "Tomar una decisión", "We need to make a decision today.", "Necesitamos tomar una decisión hoy."),
    ("Take part in", "Participar en", "I want to take part in the conversation.", "Quiero participar en la conversación."),
    ("Make a mistake", "Cometer un error", "It's normal to make a mistake.", "Es normal cometer un error."),
    ("Do homework", "Hacer la tarea", "I do my homework after dinner.", "Hago la tarea después de cenar."),
    ("Take a photo", "Tomar una foto", "Can you take a photo of the notice?", "¿Puedes tomar una foto del aviso?"),
    ("Have a look", "Echar un vistazo", "Have a look at the example.", "Echa un vistazo al ejemplo."),
    ("Pay attention", "Prestar atención", "Pay attention to the keywords.", "Presta atención a las palabras clave."),
    ("Take notes", "Tomar apuntes", "Take notes while you listen.", "Toma apuntes mientras escuchas."),
    ("Catch a bus", "Tomar un bus", "I catch a bus at seven.", "Tomo un bus a las siete."),
    ("Miss the bus", "Perder el bus", "Hurry, or we will miss the bus.", "Date prisa, o perderemos el bus."),
    ("Spend time", "Pasar tiempo", "I spend time revising vocabulary.", "Paso tiempo repasando vocabulario."),
    ("Waste time", "Perder el tiempo", "Don't waste time on one question.", "No pierdas tiempo en una sola pregunta."),
    ("Save time", "Ahorrar tiempo", "A plan can save time.", "Un plan puede ahorrar tiempo."),
    ("Keep in touch", "Mantener el contacto", "We keep in touch by email.", "Mantenemos el contacto por correo."),
    ("Get in touch", "Ponerse en contacto", "Please get in touch when you arrive.", "Por favor ponte en contacto cuando llegues."),
    ("Make progress", "Progresar", "I can make progress every week.", "Puedo progresar cada semana."),
    ("Take an exam", "Presentar un examen", "I will take an exam in June.", "Presentaré un examen en junio."),
    ("Pass an exam", "Aprobar un examen", "I want to pass the exam with a high score.", "Quiero aprobar el examen con una nota alta."),
    ("Have a break", "Tomar un descanso", "Have a short break after the quiz.", "Toma un descanso corto después del quiz."),
    ("Do exercise", "Hacer ejercicio", "I do exercise in the morning.", "Hago ejercicio por la mañana."),
    ("Make a plan", "Hacer un plan", "Let's make a plan for the weekend.", "Hagamos un plan para el fin de semana."),
    ("Keep a promise", "Cumplir una promesa", "I want to keep my promise to study.", "Quiero cumplir mi promesa de estudiar."),
    ("Tell the truth", "Decir la verdad", "To be honest means to tell the truth.", "To be honest significa decir la verdad."),
    ("Ask for help", "Pedir ayuda", "Don't be afraid to ask for help.", "No tengas miedo de pedir ayuda."),
    ("Give advice", "Dar un consejo", "The teacher can give advice.", "La profesora puede dar un consejo."),
])

# Deduplicate by chunk text
seen = set()
chunks = []
for row in RAW:
    key = row[0].lower()
    if key in seen:
        continue
    seen.add(key)
    chunks.append(row)

print("chunks", len(chunks))
if len(chunks) < 200:
    raise SystemExit("Need at least 200 chunks")

def esc(s):
    return s.replace("\\", "\\\\").replace("'", "\\'")

lines = [
    "export interface LexicalChunk {",
    "  id: string",
    "  chunk: string",
    "  meaningEs: string",
    "  example: string",
    "  exampleEs: string",
    "  functionEs: string",
    "  examPart: string",
    "  topics: string",
    "}",
    "",
    "export const CHUNKS: LexicalChunk[] = [",
]
for i, (chunk, meaning, example, example_es, function, exam, topics) in enumerate(chunks, start=1):
    lines.append(
        "  { id: 'c%03d', chunk: '%s', meaningEs: '%s', example: '%s', exampleEs: '%s', functionEs: '%s', examPart: '%s', topics: '%s' },"
        % (i, esc(chunk), esc(meaning), esc(example), esc(example_es), esc(function), esc(exam), esc(topics))
    )
lines.append("]")
lines.append("")
lines.append("export const CHUNK_BY_ID = Object.fromEntries(CHUNKS.map((chunk) => [chunk.id, chunk]))")
lines.append("")

open("/workspace/src/content/chunks.ts", "w", encoding="utf-8").write("\n".join(lines))
print("wrote chunks.ts")
