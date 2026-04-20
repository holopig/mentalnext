import type { Lang } from './translations'

export type TagKlass = 'green' | 'blue' | 'orange' | 'red' | 'purple' | 'teal' | 'yellow'

export interface TestTag {
  label: Record<Lang, string>
  klass: TagKlass
}

export interface Test {
  id: string
  cat: 'personality' | 'career' | 'iq'
  title: Record<Lang, string>
  desc: Record<Lang, string>
  tags: TestTag[]
  time: Record<Lang, string>
  questions: number
  icon: 'mbti' | 'bigfive' | 'strengths' | 'disc' | 'iq' | 'eq'
}

export const TESTS: Test[] = [
  {
    id: 'mbti', cat: 'personality',
    title: { en: 'MBTI', ru: 'MBTI', es: 'MBTI', fr: 'MBTI' },
    desc: {
      en: 'A classic 16-type personality inventory. See how you take in information, make decisions and recharge your energy.',
      ru: 'Классический опросник 16 типов. Как ты воспринимаешь информацию, принимаешь решения и восстанавливаешь энергию.',
      es: 'Un clásico inventario de personalidad de 16 tipos. Descubre cómo absorbes información, tomas decisiones y recargas energía.',
      fr: 'Un inventaire classique de personnalité en 16 types. Voyez comment vous absorbez l\'information, prenez des décisions et rechargez votre énergie.',
    },
    tags: [
      { label: { en: '16 types', ru: '16 типов', es: '16 tipos', fr: '16 types' }, klass: 'blue' },
      { label: { en: 'Personality', ru: 'Личность', es: 'Personalidad', fr: 'Personnalité' }, klass: 'purple' },
    ],
    time: { en: '12 min', ru: '12 мин', es: '12 min', fr: '12 min' },
    questions: 72,
    icon: 'mbti',
  },
  {
    id: 'bigfive', cat: 'personality',
    title: { en: 'Big Five', ru: 'Big Five', es: 'Big Five', fr: 'Big Five' },
    desc: {
      en: 'Measure your personality across five well-studied dimensions — the most research-backed model in modern psychology.',
      ru: 'Измерение личности по пяти изученным измерениям — самая исследованная модель в современной психологии.',
      es: 'Mide tu personalidad en cinco dimensiones bien estudiadas — el modelo más respaldado por la investigación en psicología moderna.',
      fr: 'Mesurez votre personnalité selon cinq dimensions bien étudiées — le modèle le plus validé par la recherche en psychologie moderne.',
    },
    tags: [
      { label: { en: 'Traits', ru: 'Черты', es: 'Rasgos', fr: 'Traits' }, klass: 'green' },
      { label: { en: 'Personality', ru: 'Личность', es: 'Personalidad', fr: 'Personnalité' }, klass: 'purple' },
    ],
    time: { en: '15 min', ru: '15 мин', es: '15 min', fr: '15 min' },
    questions: 60,
    icon: 'bigfive',
  },
  {
    id: 'strengths', cat: 'career',
    title: { en: 'Strengths', ru: 'Сильные стороны', es: 'Fortalezas', fr: 'Points forts' },
    desc: {
      en: 'Rank your top talent themes and find work that plays to them. Great before a role change or annual review.',
      ru: 'Ранжируй свои топ-таланты и найди работу, где они раскроются. Подойдёт перед сменой роли или ревью.',
      es: 'Clasifica tus principales talentos y encuentra trabajo que los potencie. Ideal antes de un cambio de rol o una evaluación anual.',
      fr: 'Classez vos principaux talents et trouvez un travail qui les valorise. Idéal avant un changement de rôle ou une évaluation annuelle.',
    },
    tags: [
      { label: { en: 'Teamwork', ru: 'Команда', es: 'Trabajo en equipo', fr: 'Travail d\'équipe' }, klass: 'teal' },
      { label: { en: 'Career', ru: 'Карьера', es: 'Carrera', fr: 'Carrière' }, klass: 'orange' },
    ],
    time: { en: '10 min', ru: '10 мин', es: '10 min', fr: '10 min' },
    questions: 48,
    icon: 'strengths',
  },
  {
    id: 'disc', cat: 'career',
    title: { en: 'DISC', ru: 'DISC', es: 'DISC', fr: 'DISC' },
    desc: {
      en: 'Understand your behavioural style at work — Dominant, Influencing, Steady or Conscientious — and how to flex it.',
      ru: 'Поведенческий стиль на работе: Доминирование, Влияние, Стабильность, Добросовестность — и как его настраивать.',
      es: 'Comprende tu estilo de comportamiento en el trabajo — Dominante, Influyente, Estable o Concienzudo — y cómo adaptarlo.',
      fr: 'Comprenez votre style comportemental au travail — Dominant, Influent, Stable ou Consciencieux — et comment l\'adapter.',
    },
    tags: [
      { label: { en: 'Workplace', ru: 'Работа', es: 'Trabajo', fr: 'Travail' }, klass: 'blue' },
      { label: { en: 'Career', ru: 'Карьера', es: 'Carrera', fr: 'Carrière' }, klass: 'orange' },
    ],
    time: { en: '8 min', ru: '8 мин', es: '8 min', fr: '8 min' },
    questions: 32,
    icon: 'disc',
  },
  {
    id: 'iq', cat: 'iq',
    title: { en: 'Cognitive IQ', ru: 'IQ-тест', es: 'IQ Cognitivo', fr: 'QI Cognitif' },
    desc: {
      en: 'A progressive matrix test of non-verbal reasoning. Timed, adaptive, and comparable to standard norms.',
      ru: 'Тест невербального интеллекта на прогрессивных матрицах. Адаптивный, на время, сопоставим со стандартом.',
      es: 'Un test de matrices progresivas de razonamiento no verbal. Cronometrado, adaptativo y comparable con normas estándar.',
      fr: 'Un test de matrices progressives de raisonnement non verbal. Chronométré, adaptatif et comparable aux normes standard.',
    },
    tags: [
      { label: { en: 'Non-verbal', ru: 'Невербальный', es: 'No verbal', fr: 'Non verbal' }, klass: 'red' },
      { label: { en: 'IQ', ru: 'IQ', es: 'IQ', fr: 'QI' }, klass: 'yellow' },
    ],
    time: { en: '25 min', ru: '25 мин', es: '25 min', fr: '25 min' },
    questions: 40,
    icon: 'iq',
  },
  {
    id: 'eq', cat: 'personality',
    title: { en: 'Emotional IQ', ru: 'Эмоциональный IQ', es: 'IQ Emocional', fr: 'QI Émotionnel' },
    desc: {
      en: 'Assess how well you perceive, express and manage emotions — yours and the ones sitting across the table from you.',
      ru: 'Оценка того, как ты распознаёшь, выражаешь и управляешь эмоциями — своими и собеседника напротив.',
      es: 'Evalúa qué tan bien percibes, expresas y gestionas las emociones — las tuyas y las de quienes están frente a ti.',
      fr: 'Évaluez votre capacité à percevoir, exprimer et gérer les émotions — les vôtres et celles de vos interlocuteurs.',
    },
    tags: [
      { label: { en: 'EQ', ru: 'EQ', es: 'IE', fr: 'IE' }, klass: 'teal' },
      { label: { en: 'Personality', ru: 'Личность', es: 'Personalidad', fr: 'Personnalité' }, klass: 'purple' },
    ],
    time: { en: '14 min', ru: '14 мин', es: '14 min', fr: '14 min' },
    questions: 56,
    icon: 'eq',
  },
]

export interface FaqItem {
  q: Record<Lang, string>
  a: Record<Lang, string>
}

export const FAQ: FaqItem[] = [
  {
    q: { en: "What's Mentalabs?",          ru: 'Что такое Mentalabs?',                    es: '¿Qué es Mentalabs?',               fr: "Qu'est-ce que Mentalabs ?" },
    a: {
      en: 'A curated library of science-backed personality, career and cognition tests. Take them in any order — each comes with a plain-language report you actually want to read.',
      ru: 'Кураторская библиотека научно обоснованных тестов личности, карьеры и мышления. Проходи в любом порядке — к каждому отчёт простым языком, который приятно читать.',
      es: 'Una biblioteca seleccionada de tests de personalidad, carrera y cognición avalados por la ciencia. Hazlos en cualquier orden — cada uno incluye un informe en lenguaje sencillo que realmente querrás leer.',
      fr: 'Une bibliothèque sélectionnée de tests de personnalité, de carrière et de cognition validés par la science. Faites-les dans n\'importe quel ordre — chacun est accompagné d\'un rapport en langage clair que vous voudrez vraiment lire.',
    },
  },
  {
    q: { en: 'Is this a medical diagnosis?', ru: 'Это медицинский диагноз?',               es: '¿Es esto un diagnóstico médico?',  fr: 'Est-ce un diagnostic médical ?' },
    a: {
      en: 'No. Our tests are for self-understanding and development. For clinical concerns please consult a licensed professional.',
      ru: 'Нет. Тесты — для самопонимания и развития. При клинических вопросах обратитесь к специалисту.',
      es: 'No. Nuestros tests son para el autoconocimiento y el desarrollo personal. Para preocupaciones clínicas, consulta a un profesional con licencia.',
      fr: 'Non. Nos tests sont destinés à la connaissance de soi et au développement personnel. Pour des préoccupations cliniques, consultez un professionnel agréé.',
    },
  },
  {
    q: { en: 'Can the results be unreliable?', ru: 'Могут ли результаты быть ненадёжными?', es: '¿Pueden los resultados ser poco fiables?', fr: 'Les résultats peuvent-ils être peu fiables ?' },
    a: {
      en: 'Every instrument has a margin. We show confidence intervals with each score and encourage re-taking after a few weeks to see what moves.',
      ru: 'У любого инструмента есть погрешность. Мы показываем доверительные интервалы и советуем перепройти через пару недель.',
      es: 'Todo instrumento tiene un margen de error. Mostramos intervalos de confianza con cada puntuación y animamos a repetirlo tras unas semanas para ver qué cambia.',
      fr: 'Tout instrument a une marge d\'erreur. Nous affichons des intervalles de confiance avec chaque score et encourageons à refaire le test après quelques semaines pour voir ce qui évolue.',
    },
  },
  {
    q: { en: 'How much is a test?',       ru: 'Сколько стоит тест?',                    es: '¿Cuánto cuesta un test?',           fr: 'Combien coûte un test ?' },
    a: {
      en: 'Short pulses are free. Full reports are included in a €9/month subscription — cancel anytime.',
      ru: 'Короткие опросники — бесплатно. Полные отчёты — в подписке €9/мес. Отмена в любой момент.',
      es: 'Los tests cortos son gratuitos. Los informes completos están incluidos en una suscripción de €9/mes — cancela cuando quieras.',
      fr: 'Les tests courts sont gratuits. Les rapports complets sont inclus dans un abonnement à 9 €/mois — annulez à tout moment.',
    },
  },
  {
    q: { en: 'Can I retake a test?',      ru: 'Можно ли перепройти тест?',              es: '¿Puedo repetir un test?',           fr: 'Puis-je repasser un test ?' },
    a: {
      en: 'Yes. All subscribers can retake any test once per month and compare runs side-by-side in your dashboard.',
      ru: 'Да. По подписке можно проходить заново раз в месяц и сравнивать запуски в панели.',
      es: 'Sí. Todos los suscriptores pueden repetir cualquier test una vez al mes y comparar resultados en el panel.',
      fr: 'Oui. Tous les abonnés peuvent repasser n\'importe quel test une fois par mois et comparer les résultats côte à côte dans leur tableau de bord.',
    },
  },
  {
    q: { en: 'Can I cancel my subscription?', ru: 'Можно ли отменить подписку?',        es: '¿Puedo cancelar mi suscripción?',   fr: 'Puis-je annuler mon abonnement ?' },
    a: {
      en: 'Anytime, in two clicks. You keep access until the end of the billing period.',
      ru: 'В любой момент, в два клика. Доступ — до конца оплаченного периода.',
      es: 'En cualquier momento, en dos clics. Mantienes el acceso hasta el final del período de facturación.',
      fr: 'À tout moment, en deux clics. Vous conservez l\'accès jusqu\'à la fin de la période de facturation.',
    },
  },
  {
    q: { en: 'How did you get these tests?', ru: 'Откуда у вас эти тесты?',             es: '¿Cómo obtuvisteis estos tests?',    fr: 'Comment avez-vous obtenu ces tests ?' },
    a: {
      en: 'We work with published researchers and license the underlying instruments. Our team adapts them into modern, unhurried experiences.',
      ru: 'Работаем с исследователями и лицензируем инструменты. Команда адаптирует их в современный, неторопливый опыт.',
      es: 'Trabajamos con investigadores publicados y licenciamos los instrumentos subyacentes. Nuestro equipo los adapta en experiencias modernas y sin prisas.',
      fr: 'Nous travaillons avec des chercheurs publiés et licencions les instruments sous-jacents. Notre équipe les adapte en expériences modernes et sans précipitation.',
    },
  },
  {
    q: { en: 'Will my data stay private?', ru: 'Останутся ли мои данные приватными?',   es: '¿Mis datos permanecerán privados?', fr: 'Mes données resteront-elles privées ?' },
    a: {
      en: 'Your answers and results belong to you. We never sell data and you can export or delete your account at any time.',
      ru: 'Ответы и результаты принадлежат тебе. Мы не продаём данные, экспорт и удаление — в один клик.',
      es: 'Tus respuestas y resultados te pertenecen. Nunca vendemos datos y puedes exportar o eliminar tu cuenta en cualquier momento.',
      fr: 'Vos réponses et résultats vous appartiennent. Nous ne vendons jamais de données et vous pouvez exporter ou supprimer votre compte à tout moment.',
    },
  },
  {
    q: { en: 'Can I gift a subscription?', ru: 'Можно ли подарить подписку?',           es: '¿Puedo regalar una suscripción?',   fr: 'Puis-je offrir un abonnement ?' },
    a: {
      en: 'Yes — gift codes ship by email within minutes and never expire.',
      ru: 'Да — промокоды приходят на почту за минуты и не сгорают.',
      es: 'Sí — los códigos de regalo se envían por correo electrónico en minutos y nunca caducan.',
      fr: 'Oui — les codes cadeaux sont envoyés par e-mail en quelques minutes et n\'expirent jamais.',
    },
  },
]
