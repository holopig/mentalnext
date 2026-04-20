export type Lang = 'en' | 'ru' | 'es' | 'fr'

/* ── Questions ──────────────────────────────────────────── */

export interface MBTIQuestion {
  id: number
  dimension: 'EI' | 'SN' | 'TF' | 'JP'
  /** 'pos' = first letter of dimension (E,S,T,J); 'neg' = second (I,N,F,P) */
  direction: 'pos' | 'neg'
  text: Record<Lang, string>
}

export const MBTI_QUESTIONS: MBTIQuestion[] = [
  {
    id: 1, dimension: 'EI', direction: 'pos',
    text: {
      en: 'I feel energized when spending time in a large group of people',
      ru: 'Я чувствую прилив энергии, когда провожу время в большой компании',
      es: 'Me siento lleno/a de energía cuando paso tiempo en un grupo grande de personas',
      fr: 'Je me sens énergisé(e) quand je passe du temps dans un grand groupe de personnes',
    },
  },
  {
    id: 2, dimension: 'EI', direction: 'neg',
    text: {
      en: 'After socializing, I need time alone to recharge',
      ru: 'После общения мне нужно время в одиночестве, чтобы восстановить силы',
      es: 'Después de socializar, necesito tiempo a solas para recargarme',
      fr: 'Après avoir socialisé, j\'ai besoin de temps seul(e) pour récupérer',
    },
  },
  {
    id: 3, dimension: 'SN', direction: 'pos',
    text: {
      en: 'I trust concrete facts and details more than abstract theories',
      ru: 'Я доверяю конкретным фактам и деталям больше, чем абстрактным теориям',
      es: 'Confío más en los hechos concretos y los detalles que en las teorías abstractas',
      fr: 'Je fais davantage confiance aux faits concrets et aux détails qu\'aux théories abstraites',
    },
  },
  {
    id: 4, dimension: 'SN', direction: 'neg',
    text: {
      en: 'I often think about future possibilities rather than focusing on the present',
      ru: 'Я чаще думаю о будущих возможностях, чем о том, что происходит сейчас',
      es: 'Frecuentemente pienso en posibilidades futuras en lugar de centrarme en el presente',
      fr: 'Je pense souvent aux possibilités futures plutôt que de me concentrer sur le présent',
    },
  },
  {
    id: 5, dimension: 'TF', direction: 'pos',
    text: {
      en: 'When making decisions, I rely on logic and objective analysis',
      ru: 'Принимая решения, я опираюсь на логику и объективный анализ',
      es: 'Al tomar decisiones, me apoyo en la lógica y el análisis objetivo',
      fr: 'Lorsque je prends des décisions, je m\'appuie sur la logique et l\'analyse objective',
    },
  },
  {
    id: 6, dimension: 'TF', direction: 'neg',
    text: {
      en: 'Maintaining harmony in relationships matters more to me than being right',
      ru: 'Сохранение гармонии в отношениях важнее для меня, чем быть правым',
      es: 'Mantener la armonía en las relaciones me importa más que tener razón',
      fr: 'Maintenir l\'harmonie dans les relations m\'importe plus qu\'avoir raison',
    },
  },
  {
    id: 7, dimension: 'JP', direction: 'pos',
    text: {
      en: 'I prefer to have a clear plan and follow it rather than improvise',
      ru: 'Я предпочитаю иметь чёткий план и следовать ему, а не импровизировать',
      es: 'Prefiero tener un plan claro y seguirlo en lugar de improvisar',
      fr: 'Je préfère avoir un plan clair et le suivre plutôt que d\'improviser',
    },
  },
  {
    id: 8, dimension: 'JP', direction: 'neg',
    text: {
      en: 'I enjoy keeping my options open and adapting as situations unfold',
      ru: 'Мне нравится не торопиться с выводами и адаптироваться по ходу событий',
      es: 'Disfruto dejando las opciones abiertas y adaptándome según evoluciona la situación',
      fr: 'J\'aime laisser mes options ouvertes et m\'adapter au fil des situations',
    },
  },
  {
    id: 9, dimension: 'EI', direction: 'pos',
    text: {
      en: 'I find it easy to approach and start conversations with new people',
      ru: 'Мне легко подойти и начать разговор с незнакомыми людьми',
      es: 'Me resulta fácil acercarme e iniciar conversaciones con nuevas personas',
      fr: 'Je trouve facile d\'aller vers les gens et de commencer des conversations',
    },
  },
  {
    id: 10, dimension: 'SN', direction: 'neg',
    text: {
      en: 'I trust my gut feelings and intuition more than detailed data',
      ru: 'Я доверяю своей интуиции больше, чем детальному анализу данных',
      es: 'Confío más en mi intuición que en los datos detallados',
      fr: 'Je fais davantage confiance à mon intuition qu\'aux données détaillées',
    },
  },
]

/* ── Scoring ─────────────────────────────────────────────── */

export interface MBTIScores {
  E: number; I: number
  S: number; N: number
  T: number; F: number
  J: number; P: number
  [key: string]: number
}

/**
 * answers: array of 10 values, each 1–5
 * Returns percentage toward each pole and the 4-letter type
 */
export function scoreMBTI(answers: number[]): { type: string; scores: MBTIScores } {
  const a = answers.map(v => v || 3) // default neutral

  // E/I: Q1(E+), Q2(I+→reversed), Q9(E+)
  const eRaw = a[0] + (6 - a[1]) + a[8]      // range 3–15
  const ePct = Math.round(((eRaw - 3) / 12) * 100)

  // S/N: Q3(S+), Q4(N+→reversed), Q10(N+→reversed)
  const sRaw = a[2] + (6 - a[3]) + (6 - a[9]) // range 3–15
  const sPct = Math.round(((sRaw - 3) / 12) * 100)

  // T/F: Q5(T+), Q6(F+→reversed)
  const tRaw = a[4] + (6 - a[5])              // range 2–10
  const tPct = Math.round(((tRaw - 2) / 8) * 100)

  // J/P: Q7(J+), Q8(P+→reversed)
  const jRaw = a[6] + (6 - a[7])              // range 2–10
  const jPct = Math.round(((jRaw - 2) / 8) * 100)

  const type =
    (ePct >= 50 ? 'E' : 'I') +
    (sPct >= 50 ? 'S' : 'N') +
    (tPct >= 50 ? 'T' : 'F') +
    (jPct >= 50 ? 'J' : 'P')

  return {
    type,
    scores: {
      E: ePct,     I: 100 - ePct,
      S: sPct,     N: 100 - sPct,
      T: tPct,     F: 100 - tPct,
      J: jPct,     P: 100 - jPct,
    },
  }
}

/* ── Type descriptions ───────────────────────────────────── */

export interface MBTITypeInfo {
  name: Record<Lang, string>
  desc: Record<Lang, string>
}

export const MBTI_TYPES: Record<string, MBTITypeInfo> = {
  INTJ: {
    name: { en: 'The Architect', ru: 'Архитектор', es: 'El Arquitecto', fr: "L'Architecte" },
    desc: {
      en: 'Strategic and independent, you see the big picture while planning with precision. Your mind is always optimizing systems for efficiency, and you hold yourself to exceptionally high standards.',
      ru: 'Стратег и независимый мыслитель — вы видите общую картину и планируете с точностью. Ваш разум постоянно оптимизирует системы, и вы предъявляете к себе высочайшие требования.',
      es: 'Estratega e independiente, ves el panorama completo mientras planificas con precisión. Tu mente siempre optimiza sistemas en busca de eficiencia y te exiges estándares excepcionalmente altos.',
      fr: "Stratège et indépendant(e), vous voyez la grande image tout en planifiant avec précision. Votre esprit optimise constamment les systèmes et vous vous fixez des normes exceptionnellement élevées.",
    },
  },
  INTP: {
    name: { en: 'The Thinker', ru: 'Мыслитель', es: 'El Pensador', fr: 'Le Penseur' },
    desc: {
      en: 'Analytical and original, you explore ideas purely for the joy of understanding. Driven by curiosity and a need to find the underlying logic in everything, your mind is your most comfortable home.',
      ru: 'Аналитичный и оригинальный — вы исследуете идеи ради удовольствия от понимания. Вас движет любопытство и желание найти логику во всём. Ваш разум — ваш самый уютный дом.',
      es: 'Analítico/a y original, exploras las ideas por el simple placer de comprender. Impulsado/a por la curiosidad y la necesidad de encontrar la lógica subyacente en todo, tu mente es tu hogar más cómodo.',
      fr: "Analytique et original(e), vous explorez les idées pour le plaisir de comprendre. Animé(e) par la curiosité et le besoin de trouver la logique sous-jacente, votre esprit est votre demeure la plus confortable.",
    },
  },
  ENTJ: {
    name: { en: 'The Commander', ru: 'Командир', es: 'El Comandante', fr: 'Le Commandant' },
    desc: {
      en: "A natural-born leader with a commanding presence, you drive toward goals with intense focus. You're strategic, decisive, and expect the best from yourself and those around you.",
      ru: 'Прирождённый лидер с командным присутствием — вы движетесь к целям с большой сосредоточённостью. Вы стратегичны, решительны и ожидаете лучшего от себя и окружающих.',
      es: 'Líder nato/a con una presencia imponente, te mueves hacia tus metas con gran enfoque. Eres estratégico/a, decidido/a y exiges lo mejor de ti mismo/a y de quienes te rodean.',
      fr: "Leader né(e) avec une présence imposante, vous foncez vers vos objectifs avec une grande concentration. Vous êtes stratégique, décisif(ve) et exigez le meilleur de vous-même et de votre entourage.",
    },
  },
  ENTP: {
    name: { en: 'The Debater', ru: 'Полемист', es: 'El Polemista', fr: 'Le Polémiste' },
    desc: {
      en: "Quick-witted and inventive, you love intellectual sparring and challenging the status quo. You're energized by exploring new ideas and finding creative solutions where others see walls.",
      ru: 'Остроумный и изобретательный — вы любите интеллектуальные споры и ставить под сомнение статус-кво. Новые идеи и нестандартные решения заряжают вас энергией.',
      es: 'Ingenioso/a e inventivo/a, te encanta el debate intelectual y cuestionar el statu quo. Te energizan las nuevas ideas y encontrar soluciones creativas donde otros ven obstáculos.',
      fr: "Vif(ve) d'esprit et inventif(ve), vous adorez le débat intellectuel et remettre en question le statu quo. Les nouvelles idées et les solutions créatives vous dynamisent.",
    },
  },
  INFJ: {
    name: { en: 'The Advocate', ru: 'Защитник', es: 'El Defensor', fr: 'Le Défenseur' },
    desc: {
      en: 'Insightful and principled, you have a rare ability to understand people at a deep level. Driven by a vision of a better world, you work quietly but persistently to make it real.',
      ru: 'Проницательный и принципиальный — у вас редкая способность глубоко понимать людей. Ваше видение лучшего мира заставляет вас тихо, но настойчиво воплощать его в жизнь.',
      es: 'Perspicaz y con principios, tienes una rara habilidad para entender a las personas a un nivel profundo. Guiado/a por una visión de un mundo mejor, trabajas de forma tranquila pero persistente para hacerlo realidad.',
      fr: "Perspicace et intègre, vous avez une rare capacité à comprendre les gens en profondeur. Guidé(e) par une vision d'un monde meilleur, vous travaillez discrètement mais avec persistance pour le réaliser.",
    },
  },
  INFP: {
    name: { en: 'The Mediator', ru: 'Посредник', es: 'El Mediador', fr: 'Le Médiateur' },
    desc: {
      en: 'Thoughtful and compassionate, you live by your values and seek authentic connections. You have a rich inner world full of creativity and idealism, and you care deeply about the human experience.',
      ru: 'Задумчивый и сострадательный — вы живёте своими ценностями и ищете настоящие связи. У вас богатый внутренний мир, полный творчества и идеализма.',
      es: 'Reflexivo/a y compasivo/a, vives según tus valores y buscas conexiones auténticas. Tienes un rico mundo interior lleno de creatividad e idealismo, y te preocupas profundamente por la experiencia humana.',
      fr: "Réfléchi(e) et compatissant(e), vous vivez selon vos valeurs et cherchez des connexions authentiques. Vous avez un riche monde intérieur plein de créativité et d'idéalisme.",
    },
  },
  ENFJ: {
    name: { en: 'The Protagonist', ru: 'Тренер', es: 'El Protagonista', fr: 'Le Protagoniste' },
    desc: {
      en: 'Charismatic and empathetic, you inspire others to be their best selves. You thrive on helping people grow, and you see potential in everyone — then work tirelessly to nurture it.',
      ru: 'Харизматичный и эмпатичный — вы вдохновляете других становиться лучшей версией себя. Вы расцветаете, помогая людям расти, и видите потенциал в каждом.',
      es: 'Carismático/a y empático/a, inspiras a otros a ser su mejor versión. Prosperas ayudando a las personas a crecer y ves potencial en todos, trabajando sin descanso para cultivarlo.',
      fr: "Charismatique et empathique, vous inspirez les autres à être leur meilleure version. Vous vous épanouissez en aidant les gens à grandir et voyez du potentiel en chacun.",
    },
  },
  ENFP: {
    name: { en: 'The Campaigner', ru: 'Борец', es: 'El Activista', fr: 'Le Militant' },
    desc: {
      en: 'Enthusiastic and creative, you see life as full of exciting possibilities. Your warmth and genuine interest in everyone around you is magnetic, and your optimism is contagious.',
      ru: 'Энергичный и творческий — вы видите жизнь полной захватывающих возможностей. Ваша теплота и искренний интерес к людям притягивают, а оптимизм заразителен.',
      es: 'Entusiasta y creativo/a, ves la vida llena de posibilidades emocionantes. Tu calidez y genuino interés por los demás son magnéticos, y tu optimismo es contagioso.',
      fr: "Enthousiaste et créatif(ve), vous voyez la vie comme pleine de possibilités passionnantes. Votre chaleur et votre intérêt sincère pour les autres sont magnétiques, et votre optimisme est contagieux.",
    },
  },
  ISTJ: {
    name: { en: 'The Logistician', ru: 'Логист', es: 'El Logístico', fr: 'Le Logisticien' },
    desc: {
      en: 'Responsible and detail-oriented, you bring structure and reliability to everything you do. You follow through on commitments and are known for your integrity and practical approach.',
      ru: 'Ответственный и внимательный к деталям — вы привносите структуру и надёжность во всё. Вы выполняете обязательства и известны своей честностью и практическим подходом.',
      es: 'Responsable y orientado/a a los detalles, aportas estructura y fiabilidad a todo lo que haces. Cumples tus compromisos y eres conocido/a por tu integridad y enfoque práctico.',
      fr: "Responsable et attentif(ve) aux détails, vous apportez structure et fiabilité à tout ce que vous faites. Vous honorez vos engagements et êtes reconnu(e) pour votre intégrité.",
    },
  },
  ISFJ: {
    name: { en: 'The Defender', ru: 'Хранитель', es: 'El Guardián', fr: 'Le Gardien' },
    desc: {
      en: 'Warm and devoted, you protect and support those you care about with quiet dedication. You notice what others need before they ask, and loyalty is one of your greatest strengths.',
      ru: 'Тёплый и преданный — вы тихо защищаете и поддерживаете тех, кто вам дорог. Вы замечаете потребности других раньше, чем они сами, а верность — одна из ваших сильных сторон.',
      es: 'Cálido/a y dedicado/a, proteges y apoyas a quienes te importan con discreta dedicación. Notas lo que otros necesitan antes de que lo pidan, y la lealtad es una de tus mayores fortalezas.',
      fr: "Chaleureux(se) et dévoué(e), vous protégez et soutenez ceux qui vous sont chers avec une discrète dévotion. Vous remarquez les besoins des autres avant qu'ils ne les expriment.",
    },
  },
  ESTJ: {
    name: { en: 'The Executive', ru: 'Менеджер', es: 'El Ejecutivo', fr: "L'Exécutif" },
    desc: {
      en: 'Organized and decisive, you create order from chaos with natural authority. You set high standards and follow through, making you a pillar of reliability in any team or community.',
      ru: 'Организованный и решительный — вы создаёте порядок из хаоса с природным авторитетом. Вы устанавливаете высокие стандарты и выполняете их, что делает вас опорой в любой команде.',
      es: 'Organizado/a y decisivo/a, creas orden a partir del caos con autoridad natural. Estableces altos estándares y los cumples, convirtiéndote en un pilar de fiabilidad en cualquier equipo.',
      fr: "Organisé(e) et décisif(ve), vous créez de l'ordre à partir du chaos avec une autorité naturelle. Vous établissez des normes élevées et les respectez, devenant un pilier de fiabilité.",
    },
  },
  ESFJ: {
    name: { en: 'The Consul', ru: 'Консул', es: 'El Cónsul', fr: 'Le Consul' },
    desc: {
      en: "Caring and sociable, you're deeply invested in people's well-being and happiness. You work hard to maintain harmony and ensure everyone feels included and valued.",
      ru: 'Заботливый и общительный — вы глубоко вкладываетесь в благополучие людей. Вы стараетесь поддерживать гармонию и делать всех причастными и ценимыми.',
      es: 'Cariñoso/a y sociable, te involucras profundamente en el bienestar y la felicidad de los demás. Trabajas duro para mantener la armonía y asegurarte de que todos se sientan incluidos.',
      fr: "Attentionné(e) et sociable, vous vous investissez profondément dans le bien-être des autres. Vous travaillez dur pour maintenir l'harmonie et vous assurer que chacun se sente inclus.",
    },
  },
  ISTP: {
    name: { en: 'The Virtuoso', ru: 'Виртуоз', es: 'El Virtuoso', fr: 'Le Virtuose' },
    desc: {
      en: 'Practical and observant, you are a master of hands-on problem solving. You work best when left to figure things out your own way, and you stay calm and efficient under pressure.',
      ru: 'Практичный и наблюдательный — вы мастер практического решения задач. Вы работаете лучше всего, когда можете разобраться сами, и остаётесь хладнокровны под давлением.',
      es: 'Práctico/a y observador/a, eres un maestro/a en la resolución práctica de problemas. Trabajas mejor cuando puedes resolverlos a tu manera y te mantienes tranquilo/a bajo presión.',
      fr: "Pratique et observateur(rice), vous êtes un(e) maître dans la résolution de problèmes concrets. Vous travaillez mieux lorsqu'on vous laisse trouver vos propres solutions et restez calme sous pression.",
    },
  },
  ISFP: {
    name: { en: 'The Adventurer', ru: 'Искатель', es: 'El Aventurero', fr: "L'Aventurier" },
    desc: {
      en: 'Gentle and artistic, you live fully in the present moment. Guided by personal values and a deep appreciation for beauty, you express yourself through actions rather than words.',
      ru: 'Мягкий и художественный — вы живёте полностью настоящим моментом. Вас ведут личные ценности и глубокое чувство красоты, а выражаете себя через действия, а не слова.',
      es: 'Gentil y artístico/a, vives plenamente en el momento presente. Guiado/a por valores personales y una profunda apreciación por la belleza, te expresas a través de acciones más que de palabras.',
      fr: "Doux(ce) et artistique, vous vivez pleinement dans le moment présent. Guidé(e) par vos valeurs personnelles et une profonde appréciation de la beauté, vous vous exprimez par les actes plutôt que par les mots.",
    },
  },
  ESTP: {
    name: { en: 'The Entrepreneur', ru: 'Делец', es: 'El Emprendedor', fr: "L'Entrepreneur" },
    desc: {
      en: 'Bold and pragmatic, you dive headfirst into action and live in the moment. Energetic and perceptive, you are exceptionally good at reading people and navigating fast-changing situations.',
      ru: 'Смелый и прагматичный — вы с головой бросаетесь в действие и живёте настоящим. Энергичный и проницательный, вы великолепно читаете людей и ситуации.',
      es: 'Audaz y pragmático/a, te lanzas de cabeza a la acción y vives el momento. Enérgico/a y perspicaz, eres excepcionalmente bueno/a leyendo a las personas y navegando situaciones cambiantes.',
      fr: "Audacieux(se) et pragmatique, vous vous lancez tête baissée dans l'action et vivez dans l'instant. Énergique et perspicace, vous lisez exceptionnellement bien les gens et les situations.",
    },
  },
  ESFP: {
    name: { en: 'The Entertainer', ru: 'Развлекатель', es: 'El Animador', fr: "L'Animateur" },
    desc: {
      en: 'Spontaneous and enthusiastic, you light up every room you enter. You love people, excitement, and making every moment memorable — your warmth and energy bring joy to those around you.',
      ru: 'Спонтанный и энтузиаст — вы освещаете любое пространство. Вы любите людей, веселье и незабываемые моменты. Ваша теплота и энергия приносят радость окружающим.',
      es: 'Espontáneo/a y entusiasta, iluminas cada lugar al que entras. Amas a las personas, la emoción y hacer cada momento memorable: tu calidez y energía traen alegría a quienes te rodean.',
      fr: "Spontané(e) et enthousiaste, vous illuminez chaque pièce où vous entrez. Vous aimez les gens, l'excitation et rendre chaque moment mémorable — votre chaleur et votre énergie apportent de la joie.",
    },
  },
}

/* ── UI strings ──────────────────────────────────────────── */

export const MBTI_UI = {
  testTitle:  { en: 'Discover Your Real', ru: 'Узнай настоящего', es: 'Descubre Tu Verdadero', fr: 'Découvrez Votre Vrai' },
  testAccent: { en: 'MBTI Type',          ru: 'тип MBTI',         es: 'Tipo MBTI',             fr: 'Type MBTI' },
  check1: {
    en: 'Answer simple, intuitive statements',
    ru: 'Отвечайте на простые, интуитивные утверждения',
    es: 'Responde a afirmaciones simples e intuitivas',
    fr: 'Répondez à des affirmations simples et intuitives',
  },
  check2: {
    en: 'Select the option that best describes you',
    ru: 'Выбирайте вариант, который лучше всего вас описывает',
    es: 'Selecciona la opción que mejor te describe',
    fr: 'Sélectionnez l\'option qui vous décrit le mieux',
  },
  check3: {
    en: 'Take your time — there are no wrong answers',
    ru: 'Не торопитесь — здесь нет неправильных ответов',
    es: 'Tómate tu tiempo — no hay respuestas incorrectas',
    fr: 'Prenez votre temps — il n\'y a pas de mauvaises réponses',
  },
  startBtn:   { en: 'Start MBTI Test',   ru: 'Начать тест MBTI', es: 'Iniciar Test MBTI',      fr: 'Commencer le Test MBTI' },
  taking:     { en: 'people are taking the test right now', ru: 'человек сейчас проходят тест', es: 'personas están haciendo el test ahora', fr: 'personnes font le test maintenant' },
  question:   { en: 'Does this match your personality?', ru: 'Это соответствует вашей личности?', es: '¿Coincide con tu personalidad?', fr: 'Cela correspond-il à votre personnalité ?' },
  strongDisagree: { en: 'Strongly disagree', ru: 'Совсем нет', es: 'Muy en desacuerdo', fr: 'Pas du tout d\'accord' },
  strongAgree:    { en: 'Strongly agree',    ru: 'Полностью да',  es: 'Muy de acuerdo',   fr: 'Tout à fait d\'accord' },
  ofLabel:    { en: 'of', ru: 'из', es: 'de', fr: 'sur' },
  // Registration wall
  regTitle:  { en: 'Your results are ready!', ru: 'Ваши результаты готовы!', es: '¡Tus resultados están listos!', fr: 'Vos résultats sont prêts !' },
  regSub:    { en: 'Create a free account to see your MBTI type and save your results.', ru: 'Создайте бесплатный аккаунт, чтобы увидеть свой тип MBTI и сохранить результаты.', es: 'Crea una cuenta gratuita para ver tu tipo MBTI y guardar tus resultados.', fr: 'Créez un compte gratuit pour voir votre type MBTI et sauvegarder vos résultats.' },
  nameLabel: { en: 'Your name', ru: 'Ваше имя', es: 'Tu nombre', fr: 'Votre prénom' },
  emailLabel:{ en: 'Email',     ru: 'Email',     es: 'Correo electrónico', fr: 'E-mail' },
  passLabel: { en: 'Password',  ru: 'Пароль',    es: 'Contraseña',         fr: 'Mot de passe' },
  createBtn: { en: 'Create account & see results', ru: 'Создать аккаунт и увидеть результаты', es: 'Crear cuenta y ver resultados', fr: 'Créer un compte et voir les résultats' },
  alreadyHave: { en: 'Already have an account?', ru: 'Уже есть аккаунт?', es: '¿Ya tienes una cuenta?', fr: 'Vous avez déjà un compte ?' },
  signInLink:  { en: 'Sign in', ru: 'Войти', es: 'Iniciar sesión', fr: 'Se connecter' },
  // Logged-in shortcut
  saveBtn:   { en: 'Save & see my results', ru: 'Сохранить и посмотреть результаты', es: 'Guardar y ver mis resultados', fr: 'Sauvegarder et voir mes résultats' },
  // Result
  yourType:  { en: 'Your MBTI Type', ru: 'Ваш тип MBTI', es: 'Tu Tipo MBTI', fr: 'Votre Type MBTI' },
  savedMsg:  { en: 'Result saved to your profile', ru: 'Результат сохранён в вашем профиле', es: 'Resultado guardado en tu perfil', fr: 'Résultat sauvegardé dans votre profil' },
  retakeBtn: { en: 'Retake test', ru: 'Пройти снова', es: 'Repetir test', fr: 'Repasser le test' },
  homeBtn:   { en: '← Back to tests', ru: '← Назад к тестам', es: '← Volver a los tests', fr: '← Retour aux tests' },
} as const
