export type Lang = 'en' | 'ru' | 'es' | 'fr'

export const translations = {
  /* ── NAV ── */
  home:       { en: 'Home',       ru: 'Главная',      es: 'Inicio',         fr: 'Accueil' },
  aboutUs:    { en: 'About Us',   ru: 'О нас',        es: 'Sobre nosotros', fr: 'À propos' },
  library:    { en: 'Library',    ru: 'Библиотека',   es: 'Biblioteca',     fr: 'Bibliothèque' },
  pricing:    { en: 'Pricing',    ru: 'Тарифы',       es: 'Precios',        fr: 'Tarifs' },
  contactUs:  { en: 'Contact us', ru: 'Контакты',     es: 'Contáctanos',    fr: 'Contactez-nous' },
  login:      { en: 'Login',      ru: 'Войти',        es: 'Iniciar sesión', fr: 'Connexion' },
  logout:     { en: 'Log out',    ru: 'Выйти',        es: 'Cerrar sesión',  fr: 'Déconnexion' },

  /* ── LOGIN PAGE ── */
  loginTitle:       { en: 'Welcome back',              ru: 'С возвращением',            es: 'Bienvenido de nuevo',        fr: 'Bon retour' },
  loginSub:         { en: 'Sign in to your Mentalabs account', ru: 'Войдите в аккаунт Mentalabs', es: 'Inicia sesión en tu cuenta de Mentalabs', fr: 'Connectez-vous à votre compte Mentalabs' },
  loginEmail:       { en: 'Email',                     ru: 'Email',                     es: 'Correo electrónico',         fr: 'E-mail' },
  loginPassword:    { en: 'Password',                  ru: 'Пароль',                    es: 'Contraseña',                 fr: 'Mot de passe' },
  loginSubmit:      { en: 'Sign in',                   ru: 'Войти',                     es: 'Iniciar sesión',             fr: 'Se connecter' },
  loginNoAccount:   { en: "Don't have an account?",    ru: 'Нет аккаунта?',             es: '¿No tienes cuenta?',         fr: 'Pas encore de compte ?' },
  loginSignUp:      { en: 'Sign up',                   ru: 'Зарегистрироваться',        es: 'Regístrate',                 fr: 'S\'inscrire' },
  loginForgot:      { en: 'Forgot password?',          ru: 'Забыли пароль?',            es: '¿Olvidaste tu contraseña?',  fr: 'Mot de passe oublié ?' },

  /* ── HERO ── */
  heroLine1: {
    en: 'The tests that reveal the',
    ru: 'Тесты, что раскрывают',
    es: 'Los tests que revelan el',
    fr: 'Les tests qui révèlent le',
  },
  heroAccent: {
    en: 'Real You',
    ru: 'настоящего тебя',
    es: 'Verdadero Tú',
    fr: 'Vrai Vous',
  },
  heroSub: {
    en: 'A carefully-curated library of personality, career and cognition tests — backed by research, designed to help you understand the patterns behind how you think, feel and work.',
    ru: 'Тщательно подобранная библиотека тестов личности, карьеры и мышления — на базе исследований. Поймите закономерности того, как вы думаете, чувствуете и работаете.',
    es: 'Una biblioteca cuidadosamente seleccionada de tests de personalidad, carrera y cognición — respaldada por la investigación, diseñada para ayudarte a entender los patrones de cómo piensas, sientes y trabajas.',
    fr: 'Une bibliothèque soigneusement sélectionnée de tests de personnalité, de carrière et de cognition — appuyée par la recherche, conçue pour vous aider à comprendre les schémas de votre façon de penser, ressentir et travailler.',
  },
  exploreTests: {
    en: 'Explore our tests →',
    ru: 'Смотреть тесты →',
    es: 'Explorar nuestros tests →',
    fr: 'Explorer nos tests →',
  },

  /* ── MOSAIC ── */
  mosaicTitle: {
    en: "You're a mosaic of traits — explore them all.",
    ru: 'Ты — мозаика черт. Исследуй их все.',
    es: 'Eres un mosaico de rasgos — explóralos todos.',
    fr: 'Vous êtes une mosaïque de traits — explorez-les tous.',
  },
  mosaicSub: {
    en: 'Our most commonly measured dimensions, traits and tendencies across the library.',
    ru: 'Самые популярные измерения, черты и склонности — со всей библиотеки.',
    es: 'Las dimensiones, rasgos y tendencias más medidas de toda la biblioteca.',
    fr: 'Les dimensions, traits et tendances les plus mesurés dans toute la bibliothèque.',
  },

  /* ── FIND OUT ── */
  findoutTitle: {
    en: 'Find out more about yourself in 3 easy steps',
    ru: 'Узнай о себе больше за 3 простых шага',
    es: 'Descubre más sobre ti en 3 sencillos pasos',
    fr: 'En savoir plus sur vous-même en 3 étapes simples',
  },
  step1Title: { en: 'Choose your test',    ru: 'Выбери тест',         es: 'Elige tu test',         fr: 'Choisissez votre test' },
  step1Desc: {
    en: 'Our curators feature a fresh shortlist that matches your current goals each week.',
    ru: 'Кураторы обновляют подборку под твои актуальные цели каждую неделю.',
    es: 'Nuestros curadores presentan una nueva selección que se adapta a tus objetivos actuales cada semana.',
    fr: 'Nos curateurs proposent une nouvelle sélection adaptée à vos objectifs actuels chaque semaine.',
  },
  step2Title: { en: 'Choose your steps',   ru: 'Выбери свои шаги',    es: 'Elige tus pasos',        fr: 'Choisissez vos étapes' },
  step2Desc: {
    en: 'Pick a deep dive or a quick pulse — each test maps to a concrete area of your life.',
    ru: 'Глубокое погружение или короткий чек — каждый тест привязан к конкретной сфере жизни.',
    es: 'Elige una inmersión profunda o un chequeo rápido — cada test se vincula a un área concreta de tu vida.',
    fr: 'Choisissez une plongée en profondeur ou un bilan rapide — chaque test correspond à un domaine concret de votre vie.',
  },
  step3Title: { en: 'Unpack your insights', ru: 'Раскрой инсайты',     es: 'Descubre tus insights',  fr: 'Explorez vos insights' },
  step3Desc: {
    en: 'Get a personalised report with visuals and a career-aware reading of your strengths.',
    ru: 'Персональный отчёт с графиками и разбор сильных сторон с прицелом на карьеру.',
    es: 'Obtén un informe personalizado con gráficos y una lectura de tus fortalezas orientada a la carrera.',
    fr: 'Obtenez un rapport personnalisé avec des visuels et une lecture de vos points forts axée sur votre carrière.',
  },
  callout1Title: {
    en: 'Gain a clearer view of yourself',
    ru: 'Смотри на себя яснее',
    es: 'Obtén una visión más clara de ti mismo',
    fr: 'Ayez une vision plus claire de vous-même',
  },
  callout1Desc: {
    en: 'Understand motivators, stressors and blind spots in plain language — not jargon.',
    ru: 'Пойми мотиваторы, стрессоры и слепые зоны — простым языком, без жаргона.',
    es: 'Comprende motivadores, estresores y puntos ciegos en un lenguaje sencillo, sin jerga.',
    fr: 'Comprenez les motivateurs, les facteurs de stress et les angles morts en langage clair, sans jargon.',
  },
  callout2Title: {
    en: 'Connect better with the world',
    ru: 'Связывайся с миром лучше',
    es: 'Conéctate mejor con el mundo',
    fr: 'Connectez-vous mieux avec le monde',
  },
  callout2Desc: {
    en: 'Learn how your type communicates, decides and collaborates with other types.',
    ru: 'Узнай, как твой тип общается, решает и работает с другими типами.',
    es: 'Aprende cómo tu tipo se comunica, decide y colabora con otros tipos.',
    fr: 'Apprenez comment votre type communique, décide et collabore avec les autres types.',
  },
  joinNow: {
    en: 'Join now →',
    ru: 'Начать сейчас →',
    es: 'Únete ahora →',
    fr: 'Rejoindre →',
  },

  /* ── FAQ ── */
  faqTitle: {
    en: 'Frequently asked questions',
    ru: 'Частые вопросы',
    es: 'Preguntas frecuentes',
    fr: 'Questions fréquentes',
  },

  /* ── FOOTER ── */
  privacyPolicy:  { en: 'Privacy Policy',    ru: 'Политика конфиденциальности', es: 'Política de privacidad',   fr: 'Politique de confidentialité' },
  termsConditions:{ en: 'Terms & Conditions', ru: 'Пользовательское соглашение', es: 'Términos y condiciones',   fr: 'Conditions générales' },
  copyright: {
    en: '© 2026 Mentalabs. All rights reserved.',
    ru: '© 2026 Mentalabs. Все права защищены.',
    es: '© 2026 Mentalabs. Todos los derechos reservados.',
    fr: '© 2026 Mentalabs. Tous droits réservés.',
  },
  disclaimer: {
    en: 'Mentalabs is not a medical service. For clinical concerns, please consult a licensed professional.',
    ru: 'Mentalabs — не медицинский сервис. При клинических вопросах обратитесь к специалисту.',
    es: 'Mentalabs no es un servicio médico. Para consultas clínicas, por favor consulte a un profesional con licencia.',
    fr: "Mentalabs n'est pas un service médical. Pour les préoccupations cliniques, veuillez consulter un professionnel agréé.",
  },

  /* ── TESTS: shared labels ── */
  tryNow:   { en: 'Try now →',  ru: 'Пройти →',  es: 'Probar →', fr: 'Essayer →' },
  kTaken:   { en: 'k taken',    ru: 'k прошли',   es: 'k hechos', fr: 'k faits' },

  /* ── PRICING PAGE ── */
  pricingTopPhone:   { en: '+1 (507) 853-1222', ru: '+1 (507) 853-1222', es: '+1 (507) 853-1222', fr: '+1 (507) 853-1222' },
  pricingTopContacts:{ en: 'Contacts', ru: 'Контакты', es: 'Contactos', fr: 'Contacts' },

  pricingHeroTitle: {
    en: 'Full Access. Unlimited Insights.',
    ru: 'Полный доступ. Безграничные инсайты.',
    es: 'Acceso total. Insights ilimitados.',
    fr: 'Accès complet. Insights illimités.',
  },
  pricingHeroSub: {
    en: 'Choose the plan that works for you and get full access to our entire library of personality, career, and social assessments.',
    ru: 'Выберите подходящий план и получите полный доступ ко всей библиотеке тестов личности, карьеры и социальных навыков.',
    es: 'Elige el plan que mejor se adapte a ti y obtén acceso completo a toda nuestra biblioteca de evaluaciones de personalidad, carrera y habilidades sociales.',
    fr: 'Choisissez le plan qui vous convient et obtenez un accès complet à toute notre bibliothèque d\'évaluations de personnalité, de carrière et sociales.',
  },

  plan7Title:    { en: '7-day Full Access',  ru: '7 дней полного доступа',  es: '7 días de acceso total',  fr: '7 jours d\'accès complet' },
  planLifeTitle: { en: 'Lifetime access',    ru: 'Пожизненный доступ',       es: 'Acceso de por vida',       fr: 'Accès à vie' },
  plan28Title:   { en: '28-day Full Access', ru: '28 дней полного доступа', es: '28 días de acceso total', fr: '28 jours d\'accès complet' },

  plan7Sub:    { en: 'then $39.95 every 4 weeks.', ru: 'затем $39.95 каждые 4 недели.', es: 'luego $39.95 cada 4 semanas.', fr: 'puis $39.95 toutes les 4 semaines.' },
  plan28Sub:   { en: 'then $39.95 every 4 weeks.', ru: 'затем $39.95 каждые 4 недели.', es: 'luego $39.95 cada 4 semanas.', fr: 'puis $39.95 toutes les 4 semaines.' },
  planLifeSub: { en: 'One-time payment. No renewals.', ru: 'Разовый платёж. Без продлений.', es: 'Pago único. Sin renovaciones.', fr: 'Paiement unique. Sans renouvellement.' },

  planFeat1: { en: 'Discover your unique profile',        ru: 'Раскройте свой уникальный профиль',    es: 'Descubre tu perfil único',              fr: 'Découvrez votre profil unique' },
  planFeat2: { en: 'Explore your strengths and growth areas', ru: 'Изучите сильные стороны и зоны роста', es: 'Explora tus fortalezas y áreas de crecimiento', fr: 'Explorez vos points forts et axes de croissance' },
  planFeat3: { en: 'Improve your connections with others', ru: 'Улучшите отношения с окружающими',      es: 'Mejora tus relaciones con los demás',    fr: 'Améliorez vos relations avec les autres' },
  planFeat4: { en: 'Retake any test once per month',      ru: 'Перепроходите любой тест раз в месяц',  es: 'Repite cualquier test una vez al mes',   fr: 'Repassez n\'importe quel test une fois par mois' },
  planFeat5: { en: 'Compare results over time',           ru: 'Сравнивайте результаты со временем',    es: 'Compara resultados a lo largo del tiempo', fr: 'Comparez les résultats dans le temps' },

  tryNowBtn: { en: 'Try now', ru: 'Попробовать', es: 'Probar ahora', fr: 'Essayer maintenant' },
  mostPopular: { en: 'Most popular', ru: 'Популярно', es: 'Más popular', fr: 'Le plus populaire' },

  whyTitle: {
    en: 'Why Choose Mentalabs?',
    ru: 'Почему Mentalabs?',
    es: '¿Por qué elegir Mentalabs?',
    fr: 'Pourquoi choisir Mentalabs ?',
  },
  why1Title: { en: 'Unlimited Exploration',  ru: 'Безлимитное исследование', es: 'Exploración ilimitada',  fr: 'Exploration illimitée' },
  why1Desc: {
    en: 'Unlike other sites that charge per test, one plan gives you total access to our entire collection of personality, career, and social assessments.',
    ru: 'В отличие от других сервисов, взимающих плату за каждый тест, один план открывает доступ ко всей коллекции тестов.',
    es: 'A diferencia de otros sitios que cobran por test, un plan te da acceso total a toda nuestra colección de evaluaciones.',
    fr: 'Contrairement à d\'autres sites qui facturent par test, un seul plan vous donne accès à toute notre collection d\'évaluations.',
  },
  why2Title: { en: 'Instant, Clear Results',   ru: 'Мгновенные, ясные результаты', es: 'Resultados claros al instante', fr: 'Résultats clairs et instantanés' },
  why2Desc: {
    en: 'No waiting and no confusing jargon. As soon as you finish a test, you get a clear, easy-to-read summary that helps you understand your patterns immediately.',
    ru: 'Никакого ожидания и непонятного жаргона. Сразу после теста — понятный отчёт, который помогает разобраться в своих паттернах.',
    es: 'Sin esperas ni jerga confusa. Nada más terminar un test, obtienes un resumen claro y fácil de leer que te ayuda a entender tus patrones de inmediato.',
    fr: 'Pas d\'attente ni de jargon confus. Dès que vous terminez un test, vous obtenez un résumé clair et facile à lire qui vous aide à comprendre vos schémas immédiatement.',
  },
  why3Title: { en: 'Privacy You Can Trust',    ru: 'Конфиденциальность, которой можно доверять', es: 'Privacidad en la que puedes confiar', fr: 'Une confidentialité de confiance' },
  why3Desc: {
    en: 'Your journey of self-discovery is personal. We keep your data secure and private, so you can explore your mindset with complete peace of mind.',
    ru: 'Ваш путь самопознания — личный. Мы надёжно храним ваши данные, чтобы вы могли исследовать себя с полным спокойствием.',
    es: 'Tu viaje de autodescubrimiento es personal. Mantenemos tus datos seguros y privados para que puedas explorar tu mentalidad con total tranquilidad.',
    fr: 'Votre parcours de découverte de soi est personnel. Nous gardons vos données sécurisées et privées pour que vous puissiez explorer votre état d\'esprit en toute sérénité.',
  },

  cancelSubscription: { en: 'Cancel Subscription', ru: 'Отменить подписку', es: 'Cancelar suscripción', fr: 'Annuler l\'abonnement' },
  faqLink:            { en: 'FAQ',                  ru: 'FAQ',               es: 'Preguntas',           fr: 'FAQ' },

  /* ── ABOUT US PAGE ── */
  aboutHeroTitle: {
    en: 'The science and humanity\nbehind Mentalabs',
    ru: 'Наука и человечность\nв основе Mentalabs',
    es: 'La ciencia y la humanidad\ndetrás de Mentalabs',
    fr: 'La science et l\'humanité\nderrière Mentalabs',
  },
  aboutHeroSub: {
    en: 'We believe self-knowledge is a superpower. Our team combines psychology research, thoughtful design and a deep respect for people\'s privacy to make that superpower accessible to everyone.',
    ru: 'Мы верим, что самопознание — это суперсила. Наша команда объединяет исследования психологии, продуманный дизайн и глубокое уважение к конфиденциальности, чтобы сделать эту суперсилу доступной каждому.',
    es: 'Creemos que el autoconocimiento es un superpoder. Nuestro equipo combina investigación en psicología, diseño reflexivo y un profundo respeto por la privacidad de las personas para que ese superpoder sea accesible para todos.',
    fr: 'Nous croyons que la connaissance de soi est un superpouvoir. Notre équipe combine recherche en psychologie, design réfléchi et un profond respect de la vie privée pour rendre ce superpouvoir accessible à tous.',
  },
  aboutMissionTitle: {
    en: 'Our Mission',
    ru: 'Наша миссия',
    es: 'Nuestra misión',
    fr: 'Notre mission',
  },
  aboutMissionText: {
    en: 'To give every person on Earth a research-backed mirror — one that shows not just who they are today, but who they could become. We build tools that are honest, kind and genuinely useful, never exploitative.',
    ru: 'Дать каждому человеку на Земле зеркало, основанное на исследованиях, — которое показывает не только то, кем он является сегодня, но и кем он может стать. Мы создаём инструменты честные, добрые и действительно полезные — никогда эксплуататорские.',
    es: 'Dar a cada persona en la Tierra un espejo respaldado por la investigación — uno que muestre no solo quiénes son hoy, sino quiénes podrían llegar a ser. Creamos herramientas honestas, amables y genuinamente útiles, nunca explotadoras.',
    fr: 'Offrir à chaque personne sur Terre un miroir soutenu par la recherche — qui montre non seulement qui elle est aujourd\'hui, mais qui elle pourrait devenir. Nous construisons des outils honnêtes, bienveillants et vraiment utiles, jamais exploiteurs.',
  },
  aboutValuesTitle: {
    en: 'What we stand for',
    ru: 'Наши ценности',
    es: 'En qué creemos',
    fr: 'Nos valeurs',
  },
  aboutVal1Title: { en: 'Science-backed', ru: 'Научный подход', es: 'Respaldado por la ciencia', fr: 'Fondé sur la science' },
  aboutVal1Desc: {
    en: 'Every test in our library is grounded in peer-reviewed research. We don\'t publish a test unless we\'re confident it measures something real.',
    ru: 'Каждый тест в нашей библиотеке основан на рецензируемых исследованиях. Мы не публикуем тест, если не уверены, что он измеряет что-то реальное.',
    es: 'Cada test de nuestra biblioteca está respaldado por investigación revisada por pares. No publicamos un test a menos que estemos seguros de que mide algo real.',
    fr: 'Chaque test de notre bibliothèque est fondé sur des recherches évaluées par des pairs. Nous ne publions pas un test si nous ne sommes pas convaincus qu\'il mesure quelque chose de réel.',
  },
  aboutVal2Title: { en: 'Human-centred', ru: 'Человекоцентричность', es: 'Centrado en las personas', fr: 'Centré sur l\'humain' },
  aboutVal2Desc: {
    en: 'Results are written for real people, not data scientists. Clear language, actionable insights, zero jargon — because self-discovery should feel good.',
    ru: 'Результаты написаны для обычных людей, а не учёных. Понятный язык, применимые выводы, никакого жаргона — потому что самопознание должно приносить радость.',
    es: 'Los resultados están escritos para personas reales, no para científicos de datos. Lenguaje claro, insights accionables, cero jerga — porque el autodescubrimiento debe ser placentero.',
    fr: 'Les résultats sont rédigés pour de vraies personnes, pas pour des data scientists. Langage clair, insights actionnables, zéro jargon — parce que la découverte de soi doit être agréable.',
  },
  aboutVal3Title: { en: 'Privacy-first', ru: 'Конфиденциальность прежде всего', es: 'Privacidad ante todo', fr: 'La confidentialité d\'abord' },
  aboutVal3Desc: {
    en: 'Your inner world is yours alone. We never sell personal data, never share results without consent, and keep everything encrypted at rest.',
    ru: 'Ваш внутренний мир принадлежит только вам. Мы никогда не продаём персональные данные, не передаём результаты без согласия и храним всё в зашифрованном виде.',
    es: 'Tu mundo interior es tuyo. Nunca vendemos datos personales, nunca compartimos resultados sin consentimiento y mantenemos todo cifrado en reposo.',
    fr: 'Votre monde intérieur vous appartient. Nous ne vendons jamais de données personnelles, ne partageons jamais les résultats sans consentement et gardons tout chiffré au repos.',
  },
  aboutTeamTitle: {
    en: 'Built by a small, passionate team',
    ru: 'Создано небольшой, увлечённой командой',
    es: 'Construido por un equipo pequeño y apasionado',
    fr: 'Construit par une petite équipe passionnée',
  },
  aboutTeamSub: {
    en: 'Mentalabs was founded in 2024 by a group of psychologists, engineers and designers who got tired of personality tests that were either pseudoscientific or locked behind paywalls. We\'re fully remote, spread across four continents, and united by one obsession: making psychological tools that actually work.',
    ru: 'Mentalabs основана в 2024 году группой психологов, инженеров и дизайнеров, которые устали от тестов личности, либо псевдонаучных, либо скрытых за платными стенами. Мы полностью удалённые, работаем на четырёх континентах и объединены одной идеей: создавать психологические инструменты, которые действительно работают.',
    es: 'Mentalabs fue fundada en 2024 por un grupo de psicólogos, ingenieros y diseñadores que estaban hartos de los tests de personalidad pseudocientíficos o bloqueados detrás de muros de pago. Somos totalmente remotos, distribuidos en cuatro continentes, y unidos por una obsesión: crear herramientas psicológicas que realmente funcionen.',
    fr: 'Mentalabs a été fondée en 2024 par un groupe de psychologues, d\'ingénieurs et de designers qui en avaient assez des tests de personnalité pseudoscientifiques ou verrouillés derrière des paywalls. Nous sommes entièrement à distance, répartis sur quatre continents, et unis par une obsession : créer des outils psychologiques qui fonctionnent vraiment.',
  },
  aboutCtaTitle: {
    en: 'Ready to meet yourself?',
    ru: 'Готовы познакомиться с собой?',
    es: '¿Listo para conocerte a ti mismo?',
    fr: 'Prêt à vous découvrir ?',
  },
  aboutCtaSub: {
    en: 'Start with a free MBTI test — no account needed.',
    ru: 'Начните с бесплатного теста MBTI — аккаунт не нужен.',
    es: 'Comienza con un test MBTI gratuito — sin necesidad de cuenta.',
    fr: 'Commencez par un test MBTI gratuit — sans compte requis.',
  },
  aboutCtaBtn: {
    en: 'Take a free test →',
    ru: 'Пройти бесплатный тест →',
    es: 'Hacer un test gratis →',
    fr: 'Faire un test gratuit →',
  },

  /* ── CONTACTS PAGE ── */
  contactHeroTitle: {
    en: 'We\'d love to hear\nfrom you',
    ru: 'Мы рады вас\nслышать',
    es: 'Nos encantaría\nsaber de ti',
    fr: 'Nous serions ravis\nde vous entendre',
  },
  contactHeroSub: {
    en: 'Whether you have a question, a suggestion, or just want to say hello — drop us a line and we\'ll get back to you within one business day.',
    ru: 'Будь то вопрос, предложение или просто приветствие — напишите нам, и мы ответим в течение одного рабочего дня.',
    es: 'Ya sea una pregunta, una sugerencia o simplemente quieres saludar — escríbenos y te responderemos en un día hábil.',
    fr: 'Que vous ayez une question, une suggestion ou que vous souhaitiez simplement dire bonjour — écrivez-nous et nous vous répondrons dans un délai d\'un jour ouvrable.',
  },
  contactFormTitle: {
    en: 'Send us a message',
    ru: 'Напишите нам',
    es: 'Envíanos un mensaje',
    fr: 'Envoyez-nous un message',
  },
  contactNameLabel:    { en: 'Your name',      ru: 'Ваше имя',         es: 'Tu nombre',         fr: 'Votre nom' },
  contactEmailLabel:   { en: 'Email address',  ru: 'Email',            es: 'Correo electrónico', fr: 'Adresse e-mail' },
  contactSubjectLabel: { en: 'Subject',        ru: 'Тема',             es: 'Asunto',            fr: 'Sujet' },
  contactMessageLabel: { en: 'Message',        ru: 'Сообщение',        es: 'Mensaje',           fr: 'Message' },
  contactSubmit:       { en: 'Send message',   ru: 'Отправить',        es: 'Enviar mensaje',    fr: 'Envoyer' },
  contactSentMsg: {
    en: 'Message sent! We\'ll be in touch soon.',
    ru: 'Сообщение отправлено! Мы скоро ответим.',
    es: '¡Mensaje enviado! Nos pondremos en contacto pronto.',
    fr: 'Message envoyé ! Nous vous contacterons bientôt.',
  },
  contactInfoTitle: {
    en: 'Contact information',
    ru: 'Контактная информация',
    es: 'Información de contacto',
    fr: 'Coordonnées',
  },
  contactEmailInfo: { en: 'hello@mentalabs.io', ru: 'hello@mentalabs.io', es: 'hello@mentalabs.io', fr: 'hello@mentalabs.io' },
  contactPhoneInfo: { en: '+1 (507) 853-1222', ru: '+1 (507) 853-1222', es: '+1 (507) 853-1222', fr: '+1 (507) 853-1222' },
  contactAddrInfo: {
    en: '340 Pine St, Suite 800\nSan Francisco, CA 94104',
    ru: '340 Pine St, Suite 800\nСан-Франциско, CA 94104',
    es: '340 Pine St, Suite 800\nSan Francisco, CA 94104',
    fr: '340 Pine St, Suite 800\nSan Francisco, CA 94104',
  },
  contactHoursTitle: { en: 'Working hours', ru: 'Часы работы', es: 'Horario de trabajo', fr: 'Heures de travail' },
  contactHoursInfo: {
    en: 'Mon – Fri, 9 am – 6 pm PST',
    ru: 'Пн – Пт, 9:00 – 18:00 PST',
    es: 'Lun – Vie, 9 am – 6 pm PST',
    fr: 'Lun – Ven, 9h – 18h PST',
  },
  contactFollowUs: { en: 'Follow us', ru: 'Мы в соцсетях', es: 'Síguenos', fr: 'Suivez-nous' },

  /* ── TWEAKS ── */
  tweaksTitle:       { en: 'Tweaks',       ru: 'Настройки', es: 'Ajustes',    fr: 'Réglages' },
  tweaksLivePreview: { en: 'live preview', ru: 'предпросмотр', es: 'vista previa', fr: 'aperçu' },
  colorScheme:       { en: 'Color scheme', ru: 'Цвет',      es: 'Color',      fr: 'Couleur' },
  cardStyle:         { en: 'Card style',   ru: 'Стиль карт', es: 'Estilo de tarjeta', fr: 'Style de carte' },
  soft:              { en: 'Soft',         ru: 'Мягкий',    es: 'Suave',      fr: 'Doux' },
  boldOutline:       { en: 'Bold outline', ru: 'Жирный',    es: 'Negrita',    fr: 'Épais' },
} as const

export type TKey = keyof typeof translations

export function t(key: TKey, lang: Lang): string {
  return translations[key][lang] as string
}
