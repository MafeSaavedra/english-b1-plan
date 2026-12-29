#!/usr/bin/env python3
"""Author class and homework payloads for the B1 plan."""
from pathlib import Path
import json

def mcq(i, prompt, options, answer, explanation, explanation_es):
    return {
        "id": i, "type": "mcq", "prompt": prompt, "options": options,
        "answer": answer, "explanation": explanation, "explanationEs": explanation_es,
    }

def gap(i, prompt, answer, explanation, explanation_es):
    return {
        "id": i, "type": "gap", "prompt": prompt, "answer": answer,
        "explanation": explanation, "explanationEs": explanation_es,
    }

def tf(i, prompt, answer, explanation, explanation_es):
    return {
        "id": i, "type": "truefalse", "prompt": prompt, "options": ["True", "False"],
        "answer": answer, "explanation": explanation, "explanationEs": explanation_es,
    }

# Fully authored class topics for weeks 1-6, plus compact topics for later weeks.
TOPICS = {}

def add(topic, **kwargs):
    TOPICS[topic] = kwargs

# ---------- WEEK 1 ----------
add("introduce",
    title="Introducing yourself",
    titleEs="Presentarte",
    goalEs="Decir quién eres, de dónde eres y qué estudias, con oraciones completas.",
    explanation="When you introduce yourself in English, use complete sentences: subject + verb + complement. Say: My name is Mafe. I am from Medellín. I live in Colombia. I am learning English because I want to pass B1 Preliminary. Use I am / I'm for identity and feelings, and I have for possessions or family. Speak slowly, smile, and add one extra detail: I like music, or I study in the evening.",
    explanationEs="En inglés, preséntate con oraciones completas: sujeto + verbo + complemento. No basta con decir solo el nombre. Añade ciudad, país, motivo y un detalle personal.",
    exercises=[
        mcq("i1", "Choose the best introduction.", ["Name Mafe Medellín.", "My name is Mafe and I live in Medellín.", "I Mafe from Medellín."], "My name is Mafe and I live in Medellín.", "A complete sentence needs a subject and a verb.", "Una oración completa necesita sujeto y verbo."),
        gap("i2", "Complete: I ___ from Colombia.", "am|'m", "Use am with I.", "Con I se usa am."),
        mcq("i3", "Which question asks for a name?", ["Where are you from?", "What's your name?", "How old are you?"], "What's your name?", "What's your name? asks for identity.", "What's your name? pregunta el nombre."),
        tf("i4", "I'm student is a complete, correct sentence.", "False", "We need an article: I'm a student.", "Falta el artículo: I'm a student."),
        gap("i5", "Complete: Nice to ___ you.", "meet", "The fixed phrase is Nice to meet you.", "La frase fija es Nice to meet you."),
        mcq("i6", "Choose the natural extra detail.", ["I like cooking on Sundays.", "Like cooking Sundays I.", "I cooking like."], "I like cooking on Sundays.", "like + -ing is natural after I.", "Después de I like se usa verbo en -ing."),
    ],
    reading_title="A message from a new classmate",
    reading="Hi! My name is Laura. I'm from Cali, but I live in Medellín now. I'm a design student and I study English in the evening. I like photography and long walks. Nice to meet you!",
    reading_qs=[
        mcq("ir1", "Where does Laura live now?", ["Cali", "Medellín", "Bogotá"], "Medellín", "The text says she lives in Medellín now.", "El texto dice que ahora vive en Medellín."),
        tf("ir2", "Laura studies English in the morning.", "False", "She studies English in the evening.", "Estudia inglés en la noche."),
        gap("ir3", "Laura is a design ___.", "student", "She says she is a design student.", "Dice que es estudiante de diseño."),
    ],
    listening_title="Two students meet",
    listening="A: Hi, I'm Daniel. What's your name? B: I'm Camila. Nice to meet you. A: Where are you from? B: I'm from Medellín. And you? A: I'm from Pereira, but I live here now. B: What do you do? A: I'm a nurse. B: I'm a student. I study English at night.",
    listening_qs=[
        mcq("il1", "Where is Daniel from?", ["Medellín", "Pereira", "Cali"], "Pereira", "Daniel says he is from Pereira.", "Daniel dice que es de Pereira."),
        mcq("il2", "What does Camila do?", ["She is a nurse.", "She is a student.", "She is a teacher."], "She is a student.", "Camila says she is a student.", "Camila dice que es estudiante."),
        tf("il3", "Daniel lives in Pereira now.", "False", "He lives in Medellín now.", "Ahora vive en Medellín."),
    ],
    speaking_part="Speaking Part 1 · Interview",
    speaking=["What's your name, and how do you spell your surname?", "Where do you live, and what do you like about your neighbourhood?", "Why are you learning English?", "What do you usually do in the evening?"],
    speaking_seconds=90,
    writing_title="A short self-introduction",
    writing="Write 60–80 words introducing yourself to a new English class. Include your name, city, studies or work, and one hobby.",
    writing_notes=["Say your name", "Say where you live", "Add one hobby"],
)

add("sentence",
    title="Basic English sentence structure",
    titleEs="Estructura básica de la oración",
    goalEs="Construir oraciones afirmativas, negativas y con adverbios de frecuencia.",
    explanation="English word order is usually Subject + Verb + Object. Example: I study English. In negative sentences, use do/does not: I don't study in the morning. She doesn't work on Sundays. Adverbs of frequency usually go before the main verb: I usually study at 8 p.m. With the verb be, the adverb goes after be: I am always tired after work. Keep one idea in each sentence at first.",
    explanationEs="El orden básico es sujeto + verbo + objeto. En negativo se usa don't/doesn't. Los adverbios de frecuencia van antes del verbo principal, pero después de be.",
    exercises=[
        mcq("s1", "Choose the correct sentence.", ["English I study.", "I study English.", "Study I English."], "I study English.", "Subject + verb + object.", "Sujeto + verbo + objeto."),
        gap("s2", "She ___ like coffee. (negative)", "doesn't|does not", "She/he/it takes doesn't.", "She/he/it usa doesn't."),
        mcq("s3", "Where does usually go?", ["I study usually at night.", "I usually study at night.", "Usually I study at night always."], "I usually study at night.", "Frequency adverbs go before the main verb.", "Los adverbios de frecuencia van antes del verbo principal."),
        tf("s4", "I am usually busy is correct.", "True", "With be, the adverb goes after be.", "Con be, el adverbio va después."),
        gap("s5", "They ___ live in Bogotá.", "don't|do not", "They takes don't.", "They usa don't."),
        mcq("s6", "Choose the negative sentence.", ["She not works today.", "She doesn't work today.", "She don't work today."], "She doesn't work today.", "Use doesn't + base verb.", "Usa doesn't + verbo base."),
    ],
    reading_title="Mafe's study evening",
    reading="Mafe studies English every evening from 8 to 10. She doesn't watch TV during that time. She usually starts with vocabulary, and she always finishes with a short writing task. On class days she speaks aloud. On homework days she does a quiz.",
    reading_qs=[
        tf("sr1", "Mafe studies in the morning.", "False", "She studies every evening.", "Estudia cada noche."),
        mcq("sr2", "What does she always do at the end?", ["watch TV", "a short writing task", "go out"], "a short writing task", "She always finishes with writing.", "Siempre termina con writing."),
        gap("sr3", "She ___ watch TV during study time.", "doesn't|does not", "The text uses doesn't.", "El texto usa doesn't."),
    ],
    listening_title="A simple daily plan",
    listening="I get up at six. I don't drink coffee. I usually walk to the bus stop. I work from eight to five. In the evening I study English. I am never free at nine, because that is my class time.",
    listening_qs=[
        tf("sl1", "The speaker drinks coffee.", "False", "The speaker says: I don't drink coffee.", "Dice que no toma café."),
        mcq("sl2", "When does the speaker study English?", ["in the morning", "in the evening", "at lunch"], "in the evening", "The speaker studies in the evening.", "Estudia en la noche."),
        gap("sl3", "I am ___ free at nine.", "never", "The speaker says never free at nine.", "Dice never free at nine."),
    ],
    speaking_part="Speaking · short answers with full sentences",
    speaking=["What do you usually do after work or study?", "What don't you do on class days?", "How often do you speak English aloud?", "Describe your evening in four sentences."],
    speaking_seconds=90,
    writing_title="My study routine",
    writing="Write 70–90 words about your evening study routine. Use at least three adverbs of frequency and one negative sentence.",
    writing_notes=["Use usually/always/never", "Include one negative sentence", "Keep subject-verb-object order"],
)

add("questions",
    title="Questions and short answers",
    titleEs="Preguntas y respuestas cortas",
    goalEs="Hacer preguntas con be y do/does, y responder con frases cortas.",
    explanation="Yes/No questions with be invert the subject and verb: Are you ready? Is she a student? With other verbs, use Do/Does: Do you live here? Does he work at night? Wh- questions start with What, Where, When, Why, Who or How: Where do you study? Short answers repeat the auxiliary: Yes, I do. No, she isn't. Don't answer only with Yes or No in the exam; add a little information.",
    explanationEs="Con be se invierte el orden. Con otros verbos se usa Do/Does. En el examen, no respondas solo Yes o No: añade un dato.",
    exercises=[
        mcq("q1", "Choose the correct question.", ["You are ready?", "Are you ready?", "Do you ready?"], "Are you ready?", "Invert be and the subject.", "Invierte be y el sujeto."),
        gap("q2", "___ she live in Medellín?", "Does", "She takes Does.", "She usa Does."),
        mcq("q3", "Choose the correct short answer.", ["Yes, I am.", "Yes, I do am.", "Yes, I."], "Yes, I am.", "Repeat the auxiliary.", "Repite el auxiliar."),
        tf("q4", "Where you do study? is correct.", "False", "The correct form is Where do you study?", "Lo correcto es Where do you study?"),
        gap("q5", "___ do you study English? Because I need it for work.", "Why", "Why asks for a reason.", "Why pregunta la razón."),
        mcq("q6", "Which question asks about time?", ["Who is your teacher?", "When does the class start?", "What is your name?"], "When does the class start?", "When asks about time.", "When pregunta el tiempo."),
    ],
    reading_title="A class survey",
    reading="The teacher asks five questions. Where do you live? Do you work in the morning? What time do you study? Why are you learning English? Who helps you practise? Most students live in Medellín. Many work in the morning and study at night.",
    reading_qs=[
        mcq("qr1", "When do many students study?", ["in the morning", "at night", "at lunch"], "at night", "Many study at night.", "Muchos estudian de noche."),
        tf("qr2", "The teacher asks about favourite food.", "False", "The questions are about life and study.", "Las preguntas son sobre vida y estudio."),
        gap("qr3", "___ do you live?", "Where", "The first question is Where do you live?", "La primera pregunta es Where do you live?"),
    ],
    listening_title="A short interview",
    listening="Examiner: Do you work or study? Candidate: I work in a shop, and I study English at night. Examiner: What time does your class start? Candidate: It starts at eight. Examiner: Why are you learning English? Candidate: Because I want to travel and pass B1 Preliminary.",
    listening_qs=[
        mcq("ql1", "Where does the candidate work?", ["in a shop", "in a school", "in a hospital"], "in a shop", "The candidate works in a shop.", "Trabaja en una tienda."),
        gap("ql2", "The class starts at ___.", "eight|8", "It starts at eight.", "Empieza a las ocho."),
        tf("ql3", "The candidate is learning English only for fun.", "False", "The candidate wants to travel and pass the exam.", "Quiere viajar y pasar el examen."),
    ],
    speaking_part="Speaking Part 1 · questions",
    speaking=["Do you prefer mornings or evenings? Why?", "Where do you usually study?", "Who do you speak English with?", "What time do you finish your homework?"],
    speaking_seconds=90,
    writing_title="Questions for a new friend",
    writing="Write 8 questions you could ask a new English-speaking friend. Then answer 4 of them in full sentences.",
    writing_notes=["Use Do/Does and Wh- words", "Write full answers", "Check question marks"],
)

print("week1 topics", len(TOPICS))
Path("/tmp/topics_partial.json").write_text(json.dumps({"count": len(TOPICS)}))
print("partial generator scaffold ok")
