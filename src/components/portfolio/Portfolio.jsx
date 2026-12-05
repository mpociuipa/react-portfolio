
import React, { useState, useEffect } from "react";
import "./portfolio.css";
import Reveal from "../animations/Reveal";

// ==========================================================
// PROJECT IMAGES
// ==========================================================

const images = [
  "/assets/horse-ironing-board-app.jpg",
  "/assets/horse-ironing-board-app.jpg",
  "/assets/crimson-sky-firestorm-arena-app.png",
  "/assets/3d-race-game-windows.png",
  "/assets/3d-race-game-windows.png",
  "/assets/houses-construction-app.jpg",
  "/assets/house-construction-app.jpg",
  "/assets/javascript-python-course.png",
  "/assets/linux-training-windows.png",
  "/assets/crimson-sky-firestorm-arena-app.png",
  "/assets/health-manager-app.jpg",
  "/assets/health-manager-app.jpg",
];

const demos = [
  "https://manthispoc.gumroad.com/l/epptjq",
  "https://manthispoc.gumroad.com/l/lykjt",
  "https://manthispoc.gumroad.com/l/dinhw",
  "https://manthispoc.gumroad.com/l/svflr",
  "https://manthispoc.gumroad.com/l/onqml",
  "https://manthispoc.gumroad.com/l/bbhjs",
  "https://manthispoc.gumroad.com/l/zlfyu",
  "https://manthispoc.gumroad.com/l/yvpto",
  "https://manthispoc.gumroad.com/l/zkduwe",
  "https://manthispoc.gumroad.com/l/dpfeuy",
  "https://manthispoc.gumroad.com/l/dzvyb",
  "https://manthispoc.gumroad.com/l/hkluzq",
];

const github = Array(12).fill("https://github.com/mpociuipa");

// ==========================================================
// IMAGE SEO
// ==========================================================

const ALT_TEXT = [
  "Cheerful Horse Android educational game developed by Mantas Pociuipa",
  "Cheerful Horse Windows desktop game developed by Mantas Pociuipa",
  "Crimson Sky Firestorm Arena Windows action game",
  "3D Race Game for Windows developed using React and Three.js",
  "3D Race Game for Android developed using React and Three.js",
  "House Construction application for Lithuanian users",
  "House Construction desktop software for Windows",
  "JavaScript Python and Database learning platform",
  "Linux training course for Windows users",
  "Crimson Sky Firestorm Arena Android game",
  "Health Manager desktop application for Windows",
  "Health Manager mobile application for Android",
];

const IMAGE_TITLE = [
  "Cheerful Horse Android",
  "Cheerful Horse Windows",
  "Crimson Sky Firestorm Arena",
  "3D Race Game Windows",
  "3D Race Game Android",
  "House Construction App",
  "House Construction Windows",
  "Programming Learning Platform",
  "Linux Training",
  "Crimson Sky Firestorm Arena Android",
  "Health Manager Windows",
  "Health Manager Android",
];

// ==========================================================
// OPERATING SYSTEMS
// ==========================================================

const operatingSystems = [
  "Android",
  "Windows",
  "Windows",
  "Windows",
  "Android",
  "Windows",
  "Windows",
  "Windows",
  "Windows",
  "Android",
  "Windows",
  "Android",
];

// ==========================================================
// MULTILANGUAGE TRANSLATIONS
// 12 PROJECTS / 9 LANGUAGES
// ==========================================================

const PORTFOLIO_T = {
  // ========================================================
  // ENGLISH
  // ========================================================

  en: {
    sub: "My Recent Work",
    title: "Portfolio",
    btn: "Buy",

    titles: [
      "Cheerful Horse on Android",
      "Cheerful Horse on Windows",
      "Crimson Sky Firestorm Arena on Windows",
      "3D Race Game on Windows",
      "3D Race Game on Android",
      "House Construction App for Lithuania",
      "House Construction Desktop Software",
      "JavaScript, Python & Database Course",
      "Linux Training for Windows Users",
      "Crimson Sky Firestorm Arena on Android",
      "Health Manager Desktop Application",
      "Health Manager Mobile Application",
    ],

    descriptions: [
      "Cheerful Horse is an educational Android game developed by Full Stack Developer Mantas Počiuipa. The application demonstrates responsive mobile development, optimized graphics, intuitive gameplay and modern JavaScript programming techniques.",

      "Cheerful Horse for Windows is a desktop version built for Microsoft Windows. The project demonstrates cross-platform software development, responsive user interface design, optimized performance and modern application architecture.",

      "Crimson Sky Firestorm Arena is a 3D action game for Windows featuring immersive gameplay, optimized graphics, interactive environments and smooth performance.",

      "3D Race Game for Windows demonstrates advanced React development, Three.js rendering, optimized physics simulation and desktop application deployment.",

      "3D Race Game for Android is a mobile racing experience optimized for smartphones and tablets. The application focuses on responsive controls, optimized rendering and smooth animations.",

      "House Construction App helps users plan and manage residential construction projects. The software provides practical tools for budgeting, planning, organization and project management.",

      "House Construction Desktop Software extends the construction planning system to Windows users by providing an optimized desktop interface and project management capabilities.",

      "The JavaScript, Python and Database Course is a programming education platform covering JavaScript, Python fundamentals, databases, programming logic and practical development skills.",

      "Linux Training for Windows Users introduces Linux operating systems, command-line tools, system administration concepts and practical cybersecurity fundamentals.",

      "Crimson Sky Firestorm Arena Android brings an action game experience to mobile devices. The project demonstrates mobile optimization, responsive gameplay and interactive graphics.",

      "Health Manager is a Windows desktop application designed to help users organize and manage health-related information. The project demonstrates software architecture and desktop application development.",

      "Health Manager is a mobile Android application designed to help users organize and manage health-related information. It demonstrates modern mobile architecture, intuitive user interface development and Android optimization.",
    ],

    categories: [
      "Game Application",
      "Software Application",
      "Video Game",
      "Game Application",
      "Mobile Application",
      "Software Application",
      "Desktop Application",
      "Programming Course",
      "Educational Application",
      "Mobile Game",
      "Health Application",
      "Mobile Health Application",
    ],
  },

  // ========================================================
  // LIETUVIŲ KALBA
  // ========================================================

  lt: {
    sub: "Mano naujausi darbai",
    title: "Portfelis",
    btn: "Pirkti",

    titles: [
      "Linksmas arklys Android",
      "Linksmas arklys Windows",
      "Crimson Sky Firestorm Arena Windows",
      "3D lenktynių žaidimas Windows",
      "3D lenktynių žaidimas Android",
      "Namų statybos programa Lietuvai",
      "Namų statybos programa Windows",
      "JavaScript, Python ir duomenų bazių kursas",
      "Linux mokymai Windows vartotojams",
      "Crimson Sky Firestorm Arena Android",
      "Sveikatos valdymo programa Windows",
      "Sveikatos valdymo programa Android",
    ],

    descriptions: [
      "Linksmas arklys yra edukacinis Android žaidimas, sukurtas Full Stack programuotojo Manto Počiuipos. Projektas demonstruoja mobiliųjų aplikacijų kūrimą, prisitaikantį dizainą, optimizuotą grafiką ir šiuolaikines JavaScript programavimo technologijas.",

      "Linksmas arklys Windows versija yra darbalaukio programa, sukurta Microsoft Windows sistemai. Projektas parodo programinės įrangos kūrimą, vartotojo sąsajos dizainą ir kelių platformų sprendimus.",

      "Crimson Sky Firestorm Arena yra 3D veiksmo žaidimas Windows sistemai. Projekte naudojama interaktyvi grafika, žaidimo mechanikos, įtraukiantis žaidimo procesas ir optimizuotas našumas.",

      "3D lenktynių žaidimas Windows platformai sukurtas naudojant modernias React ir Three.js technologijas. Projektas demonstruoja 3D grafiką, fizikos simuliaciją ir interaktyvių žaidimų kūrimą.",

      "3D lenktynių žaidimas Android įrenginiams pritaikytas mobilus projektas su optimizuotu valdymu, animacijomis, prisitaikančia vartotojo sąsaja ir sklandžiu veikimu.",

      "Namų statybos programa padeda planuoti ir valdyti gyvenamųjų namų statybos projektus. Programa suteikia įrankius biudžeto planavimui, darbų organizavimui ir projektų valdymui.",

      "Namų statybos Windows programa suteikia patogią darbalaukio aplinką statybos projektų planavimui, darbų organizavimui ir valdymui.",

      "JavaScript, Python ir duomenų bazių kursas skirtas programavimo mokymuisi. Naudotojai gali mokytis programavimo pagrindų, duomenų bazių, programavimo logikos ir praktinio programų kūrimo.",

      "Linux mokymai Windows vartotojams skirti supažindinti su Linux operacine sistema, terminalu, komandine eilute, sistemų administravimu ir pagrindiniais kibernetinio saugumo principais.",

      "Crimson Sky Firestorm Arena Android versija pritaikyta mobiliesiems įrenginiams. Projektas demonstruoja mobiliųjų žaidimų kūrimą, optimizavimą, interaktyvią grafiką ir sklandų žaidimo procesą.",

      "Sveikatos valdymo programa Windows sistemai padeda organizuoti ir valdyti su sveikata susijusią informaciją. Projektas demonstruoja darbalaukio programų architektūrą ir vartotojo sąsajos kūrimą.",

      "Sveikatos valdymo programa Android įrenginiams padeda organizuoti ir valdyti su sveikata susijusią informaciją. Projektas demonstruoja šiuolaikinę mobiliųjų programų architektūrą, patogią vartotojo sąsają ir optimizavimą Android įrenginiams.",
    ],

    categories: [
      "Žaidimas",
      "Programinė įranga",
      "3D žaidimas",
      "Žaidimas",
      "Mobilioji aplikacija",
      "Programinė įranga",
      "Windows programa",
      "Mokymosi platforma",
      "Edukacinė programa",
      "Android žaidimas",
      "Sveikatos programa",
      "Sveikatos mobilioji aplikacija",
    ],
  },

  // ========================================================
  // GERMAN
  // ========================================================

  de: {
    sub: "Meine neuesten Arbeiten",
    title: "Portfolio",
    btn: "Kaufen",

    titles: [
      "Fröhliches Pferd auf Android",
      "Fröhliches Pferd auf Windows",
      "Crimson Sky Firestorm Arena Windows",
      "3D-Rennspiel Windows",
      "3D-Rennspiel Android",
      "Hausbau-App für Litauen",
      "Hausbau-Software für Windows",
      "JavaScript-, Python- und Datenbankkurs",
      "Linux-Schulung für Windows-Benutzer",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows Anwendung",
      "Health Manager Mobile Anwendung",
    ],

    descriptions: [
      "Fröhliches Pferd ist ein pädagogisches Android-Spiel von Full-Stack-Entwickler Mantas Počiuipa. Das Projekt zeigt moderne mobile Entwicklung, responsive Benutzeroberflächen, optimierte Grafik und intuitive Spielmechanik.",

      "Fröhliches Pferd für Windows ist eine Desktop-Anwendung für Microsoft Windows. Das Projekt demonstriert moderne Softwareentwicklung, Benutzeroberflächendesign und plattformübergreifende Lösungen.",

      "Crimson Sky Firestorm Arena ist ein 3D-Actionspiel für Windows mit interaktiver Grafik, immersivem Gameplay und optimierter Leistung.",

      "Das 3D-Rennspiel für Windows wurde mit React und Three.js entwickelt und zeigt 3D-Rendering, Physiksimulation und interaktive Spieleentwicklung.",

      "Die Android-Version des 3D-Rennspiels bietet optimierte mobile Steuerung, Animationen und eine responsive Benutzeroberfläche.",

      "Die Hausbau-App hilft Benutzern bei der Planung und Verwaltung von Wohnbauprojekten, Budgets und Bauarbeiten.",

      "Die Windows-Version der Hausbau-Anwendung bietet eine optimierte Desktop-Umgebung für Projektplanung und Bauverwaltung.",

      "Der JavaScript-, Python- und Datenbankkurs ist eine Lernplattform für moderne Programmierung, Softwareentwicklung und Datenbankverwaltung.",

      "Die Linux-Schulung für Windows-Benutzer vermittelt Grundlagen von Linux, Terminal, Systemverwaltung und Cybersicherheit.",

      "Crimson Sky Firestorm Arena Android demonstriert mobile Spieleentwicklung mit optimierter Leistung und interaktiven Funktionen.",

      "Health Manager ist eine Windows-Anwendung zur Organisation und Verwaltung gesundheitsbezogener Informationen. Das Projekt zeigt moderne Desktop-Softwareentwicklung.",

      "Health Manager ist eine mobile Android-Anwendung zur Organisation und Verwaltung gesundheitsbezogener Informationen. Die Anwendung bietet eine intuitive Benutzeroberfläche, moderne mobile Architektur und eine für Android-Geräte optimierte Benutzererfahrung.",
    ],

    categories: [
      "Game Application",
      "Software Application",
      "Video Game",
      "Game Application",
      "Mobile Application",
      "Software Application",
      "Desktop Application",
      "Programming Course",
      "Educational Application",
      "Mobile Game",
      "Health Application",
      "Mobile Gesundheitsanwendung",
    ],
  },

  // ========================================================
  // FRENCH
  // ========================================================

  fr: {
    sub: "Mes travaux récents",
    title: "Portfolio",
    btn: "Acheter",

    titles: [
      "Cheval joyeux Android",
      "Cheval joyeux Windows",
      "Crimson Sky Firestorm Arena Windows",
      "Jeu de course 3D Windows",
      "Jeu de course 3D Android",
      "Application de construction maison",
      "Logiciel de construction Windows",
      "Cours JavaScript, Python et bases de données",
      "Formation Linux pour utilisateurs Windows",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows",
      "Application mobile Health Manager",
    ],

    descriptions: [
      "Cheval joyeux est un jeu éducatif Android développé par le développeur Full Stack Mantas Počiuipa. Le projet démontre le développement mobile moderne, les interfaces responsives et l'optimisation graphique.",

      "Cheval joyeux Windows est une application de bureau conçue pour Microsoft Windows. Elle démontre le développement logiciel moderne et les solutions multiplateformes.",

      "Crimson Sky Firestorm Arena est un jeu d'action 3D pour Windows avec des graphismes interactifs, un gameplay immersif et des performances optimisées.",

      "Le jeu de course 3D Windows utilise React et Three.js pour créer une expérience interactive avec rendu 3D et simulation physique.",

      "La version Android du jeu de course 3D est optimisée pour les appareils mobiles avec des commandes adaptées et des animations fluides.",

      "L'application de construction aide les utilisateurs à organiser et planifier leurs projets immobiliers, leurs budgets et leurs travaux.",

      "Le logiciel de construction Windows offre une expérience de bureau moderne pour la planification et la gestion des projets.",

      "Le cours JavaScript, Python et bases de données aide les utilisateurs à apprendre la programmation moderne et le développement logiciel.",

      "La formation Linux présente les bases du système Linux, du terminal, de l'administration système et de la cybersécurité.",

      "Crimson Sky Firestorm Arena Android démontre le développement de jeux mobiles avec des graphismes interactifs et des performances optimisées.",

      "Health Manager est une application Windows conçue pour organiser et gérer les informations relatives à la santé. Le projet démontre le développement de logiciels de bureau modernes.",

      "Health Manager est une application mobile Android conçue pour organiser et gérer les informations relatives à la santé. Le projet présente une architecture mobile moderne, une interface intuitive et une optimisation pour les appareils Android.",
    ],

    categories: [
      "Application de jeu",
      "Application logicielle",
      "Jeu vidéo",
      "Jeu 3D",
      "Application mobile",
      "Logiciel",
      "Application Windows",
      "Cours informatique",
      "Formation Linux",
      "Jeu Android",
      "Application santé",
      "Application mobile de santé",
    ],
  },

  // ========================================================
  // ITALIAN
  // ========================================================

  it: {
    sub: "I miei lavori recenti",
    title: "Portfolio",
    btn: "Acquista",

    titles: [
      "Cavallo allegro Android",
      "Cavallo allegro Windows",
      "Crimson Sky Firestorm Arena Windows",
      "Gioco di corse 3D Windows",
      "Gioco di corse 3D Android",
      "Applicazione costruzione casa",
      "Software costruzione Windows",
      "Corso JavaScript, Python e database",
      "Formazione Linux per utenti Windows",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows",
      "Health Manager Applicazione Mobile",
    ],

    descriptions: [
      "Cavallo allegro è un gioco educativo Android sviluppato dal Full Stack Developer Mantas Počiuipa. Il progetto dimostra sviluppo mobile moderno, interfacce responsive e ottimizzazione grafica.",

      "Cavallo allegro Windows è un'applicazione desktop per Microsoft Windows che mostra esperienza nello sviluppo software moderno e nelle soluzioni multipiattaforma.",

      "Crimson Sky Firestorm Arena è un gioco d'azione 3D per Windows con grafica interattiva, gameplay coinvolgente e prestazioni ottimizzate.",

      "Il gioco di corse 3D per Windows utilizza React e Three.js mostrando esperienza nello sviluppo 3D, simulazione fisica e applicazioni interattive.",

      "La versione Android del gioco di corse 3D è ottimizzata per dispositivi mobili con controlli responsive e animazioni fluide.",

      "L'applicazione per la costruzione di case aiuta gli utenti nella pianificazione e gestione dei progetti edilizi, dei budget e dei lavori.",

      "Il software Windows per costruzioni offre una soluzione desktop moderna per organizzare e gestire progetti edilizi.",

      "Il corso JavaScript, Python e database insegna programmazione moderna, sviluppo software e gestione dei dati.",

      "La formazione Linux per utenti Windows introduce Linux, terminale, amministrazione di sistema e sicurezza informatica.",

      "Crimson Sky Firestorm Arena Android dimostra lo sviluppo di giochi mobili multipiattaforma con prestazioni ottimizzate.",

      "Health Manager è un'applicazione Windows per organizzare e gestire le informazioni relative alla salute. Il progetto dimostra lo sviluppo di software desktop moderno.",

      "Health Manager è un'applicazione mobile Android progettata per organizzare e gestire le informazioni relative alla salute. Il progetto dimostra lo sviluppo di interfacce intuitive e un'architettura mobile moderna.",
    ],

    categories: [
      "Applicazione gioco",
      "Applicazione software",
      "Videogioco",
      "Gioco 3D",
      "Applicazione mobile",
      "Software",
      "Applicazione Windows",
      "Corso programmazione",
      "Formazione Linux",
      "Gioco Android",
      "Applicazione salute",
      "Applicazione sanitaria mobile",
    ],
  },

  // ========================================================
  // SPANISH
  // ========================================================

  es: {
    sub: "Mi trabajo reciente",
    title: "Portafolio",
    btn: "Comprar",

    titles: [
      "Caballo alegre Android",
      "Caballo alegre Windows",
      "Crimson Sky Firestorm Arena Windows",
      "Juego de carreras 3D Windows",
      "Juego de carreras 3D Android",
      "Aplicación de construcción de casas",
      "Software de construcción Windows",
      "Curso JavaScript, Python y bases de datos",
      "Formación Linux para usuarios Windows",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows",
      "Health Manager Aplicación Móvil",
    ],

    descriptions: [
      "Caballo alegre es un juego educativo Android desarrollado por el Full Stack Developer Mantas Počiuipa. Demuestra desarrollo móvil moderno, diseño responsive y optimización gráfica.",

      "Caballo alegre Windows es una aplicación de escritorio para Microsoft Windows que demuestra experiencia en desarrollo de software y aplicaciones multiplataforma.",

      "Crimson Sky Firestorm Arena es un videojuego 3D de acción para Windows con gráficos interactivos, jugabilidad envolvente y rendimiento optimizado.",

      "El juego de carreras 3D para Windows utiliza React y Three.js para crear una experiencia gráfica interactiva con simulación física.",

      "La versión Android del juego ofrece controles optimizados, animaciones suaves y compatibilidad con dispositivos móviles.",

      "La aplicación de construcción ayuda a planificar y gestionar proyectos de construcción residencial, presupuestos y trabajos.",

      "El software de construcción para Windows ofrece herramientas modernas de organización y gestión de proyectos.",

      "El curso de JavaScript, Python y bases de datos enseña programación moderna, desarrollo de software y gestión de datos.",

      "La formación Linux enseña los fundamentos del sistema Linux, terminal, administración de sistemas y seguridad informática.",

      "Crimson Sky Firestorm Arena Android demuestra desarrollo de juegos móviles multiplataforma con gráficos interactivos.",

      "Health Manager es una aplicación Windows para organizar y administrar información relacionada con la salud. El proyecto demuestra desarrollo de software de escritorio moderno.",

      "Health Manager es una aplicación móvil Android diseñada para organizar y administrar información relacionada con la salud. El proyecto demuestra arquitectura móvil moderna, interfaces intuitivas y optimización para Android.",
    ],

    categories: [
      "Aplicación de juego",
      "Software",
      "Videojuego",
      "Juego 3D",
      "Aplicación móvil",
      "Software Windows",
      "Aplicación de escritorio",
      "Curso de programación",
      "Educación Linux",
      "Juego Android",
      "Aplicación de salud",
      "Aplicación móvil de salud",
    ],
  },

  // ========================================================
  // UKRAINIAN
  // ========================================================

  uk: {
    sub: "Мої останні роботи",
    title: "Портфоліо",
    btn: "Купити",

    titles: [
      "Веселий кінь Android",
      "Веселий кінь Windows",
      "Crimson Sky Firestorm Arena Windows",
      "3D гоночна гра Windows",
      "3D гоночна гра Android",
      "Додаток будівництва будинку",
      "Програма будівництва Windows",
      "Курс JavaScript, Python та баз даних",
      "Навчання Linux для користувачів Windows",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows",
      "Health Manager Мобільний додаток",
    ],

    descriptions: [
      "Веселий кінь — це навчальна Android гра, створена Full Stack розробником Mantas Počiuipa. Проєкт демонструє сучасну мобільну розробку, адаптивний дизайн та оптимізацію графіки.",

      "Веселий кінь для Windows — це настільний додаток для Microsoft Windows, який демонструє розробку програмного забезпечення та кросплатформні рішення.",

      "Crimson Sky Firestorm Arena — це 3D екшн гра для Windows з інтерактивною графікою, захопливим ігровим процесом та оптимізованою продуктивністю.",

      "3D гоночна гра для Windows створена з використанням React та Three.js. Проєкт демонструє 3D графіку, фізичну симуляцію та інтерактивні технології.",

      "Android версія 3D гоночної гри оптимізована для мобільних пристроїв із плавним керуванням, анімаціями та адаптивним інтерфейсом.",

      "Додаток будівництва допомагає користувачам планувати та керувати будівельними проєктами, бюджетами та роботами.",

      "Windows програма будівництва створена для зручного планування, управління та організації будівельних процесів.",

      "Курс JavaScript, Python та баз даних допомагає вивчати сучасне програмування, розробку програмного забезпечення та роботу з даними.",

      "Навчання Linux для користувачів Windows знайомить із Linux системами, командним рядком, адмініструванням та основами кібербезпеки.",

      "Crimson Sky Firestorm Arena Android демонструє створення мобільних ігор із оптимізацією продуктивності та інтерактивною графікою.",

      "Health Manager — це Windows програма для організації та управління інформацією про здоров'я. Проєкт демонструє сучасну розробку настільного програмного забезпечення.",

      "Health Manager — це мобільний додаток для Android, призначений для організації та управління інформацією про здоров'я. Проєкт демонструє сучасну мобільну архітектуру, зручний інтерфейс та оптимізацію для Android пристроїв.",
    ],

    categories: [
      "Ігровий додаток",
      "Програмне забезпечення",
      "Відеогра",
      "3D гра",
      "Мобільний додаток",
      "Програма Windows",
      "Настільний додаток",
      "Курс програмування",
      "Навчальна програма",
      "Android гра",
      "Додаток для здоров'я",
      "Мобільний додаток для здоров'я",
    ],
  },

  // ========================================================
  // CHINESE
  // ========================================================

  zh: {
    sub: "我的近期作品",
    title: "作品集",
    btn: "购买",

    titles: [
      "快乐的马 Android",
      "快乐的马 Windows",
      "Crimson Sky Firestorm Arena Windows",
      "3D赛车游戏 Windows",
      "3D赛车游戏 Android",
      "住宅建设应用",
      "Windows住宅建设软件",
      "JavaScript、Python 和数据库课程",
      "Windows用户Linux培训",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows",
      "Health Manager 安卓移动应用",
    ],

    descriptions: [
      "快乐的马是一款由全栈开发人员 Mantas Počiuipa 开发的 Android 教育游戏，展示现代移动开发、响应式设计和图形优化技术。",

      "快乐的马 Windows版本是一款适用于 Microsoft Windows 的桌面应用，展示软件开发、用户界面设计和跨平台技术。",

      "Crimson Sky Firestorm Arena 是一款 Windows 3D动作游戏，具有互动图形、沉浸式游戏体验和优化性能。",

      "3D赛车游戏使用 React 和 Three.js 开发，展示3D渲染、物理模拟和互动游戏开发技术。",

      "Android赛车游戏针对移动设备进行了优化，提供流畅控制、动画和响应式用户体验。",

      "住宅建设应用帮助用户规划和管理住宅建设项目、预算和施工任务。",

      "Windows住宅建设软件提供桌面项目规划、组织和管理功能。",

      "JavaScript、Python和数据库课程帮助用户学习现代编程、软件开发和数据管理。",

      "Linux培训课程介绍Linux系统、终端、系统管理和基础网络安全知识。",

      "Crimson Sky Firestorm Arena Android展示移动游戏开发、互动图形和性能优化能力。",

      "Health Manager是一款Windows健康管理应用，帮助用户整理和管理健康相关信息，展示现代桌面软件开发技术。",

      "Health Manager是一款专为Android设备设计的健康管理移动应用，帮助用户整理和管理健康相关信息。该项目展示现代移动应用架构、直观的用户界面以及针对Android设备的性能优化。",
    ],

    categories: [
      "游戏应用",
      "软件应用",
      "电子游戏",
      "3D游戏",
      "移动应用",
      "Windows软件",
      "桌面应用",
      "编程课程",
      "教育应用",
      "Android游戏",
      "健康应用",
      "健康管理移动应用",
    ],
  },

  // ========================================================
  // RUSSIAN
  // ========================================================

  ru: {
    sub: "Мои последние работы",
    title: "Портфолио",
    btn: "Купить",

    titles: [
      "Весёлый конь Android",
      "Весёлый конь Windows",
      "Crimson Sky Firestorm Arena Windows",
      "3D гоночная игра Windows",
      "3D гоночная игра Android",
      "Приложение строительства дома",
      "Программа строительства Windows",
      "Курс JavaScript, Python и баз данных",
      "Linux обучение для пользователей Windows",
      "Crimson Sky Firestorm Arena Android",
      "Health Manager Windows",
      "Health Manager Мобильное приложение",
    ],

    descriptions: [
      "Весёлый конь — это образовательная Android игра, разработанная Full Stack разработчиком Mantas Počiuipa. Проект демонстрирует мобильную разработку, адаптивный дизайн и оптимизацию графики.",

      "Весёлый конь Windows — это настольное приложение для Microsoft Windows, демонстрирующее разработку программного обеспечения и кроссплатформенные технологии.",

      "Crimson Sky Firestorm Arena — это 3D экшен игра для Windows с интерактивной графикой, увлекательным игровым процессом и оптимизированной производительностью.",

      "3D гоночная игра для Windows создана с использованием React и Three.js и демонстрирует разработку 3D графики, физическую симуляцию и интерактивные приложения.",

      "Android версия 3D гоночной игры оптимизирована для мобильных устройств с плавным управлением, анимацией и адаптивным интерфейсом.",

      "Приложение строительства дома помогает пользователям планировать и управлять строительными проектами, бюджетами и строительными работами.",

      "Программа строительства Windows предоставляет удобные инструменты для планирования, организации и управления строительными проектами.",

      "Курс JavaScript, Python и баз данных предназначен для изучения современного программирования, разработки программного обеспечения и управления данными.",

      "Linux обучение для пользователей Windows знакомит с Linux системой, терминалом, системным администрированием и основами кибербезопасности.",

      "Crimson Sky Firestorm Arena Android демонстрирует разработку мобильных игр, интерактивную графику и оптимизацию производительности.",

      "Health Manager — это Windows приложение для организации и управления информацией о здоровье. Проект демонстрирует современную разработку настольного программного обеспечения.",

      "Health Manager — это мобильное приложение для Android, предназначенное для организации и управления информацией о здоровье. Проект демонстрирует современную мобильную архитектуру, удобный интерфейс и оптимизацию для устройств Android.",
    ],

    categories: [
      "Игровое приложение",
      "Программное обеспечение",
      "Видеоигра",
      "3D игра",
      "Мобильное приложение",
      "Windows программа",
      "Настольное приложение",
      "Курс программирования",
      "Образовательное приложение",
      "Android игра",
      "Приложение для здоровья",
      "Мобильное приложение для здоровья",
    ],
  },
};

// ==========================================================
// LANGUAGE STORAGE
// ==========================================================

const getLang = () => {
  try {
    const savedLang = localStorage.getItem("portfolioLang");

    return savedLang && PORTFOLIO_T[savedLang]
      ? savedLang
      : "en";
  } catch {
    return "en";
  }
};

// ==========================================================
// PORTFOLIO COMPONENT
// ==========================================================

const Portfolio = () => {
  const [lang, setLang] = useState(getLang);

  useEffect(() => {
    const handler = () => {
      setLang(getLang());
    };

    handler();

    window.addEventListener("langchange", handler);
    window.addEventListener("storage", handler);

    return () => {
      window.removeEventListener("langchange", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const t = PORTFOLIO_T[lang] || PORTFOLIO_T.en;

  // ========================================================
  // TRANSLATION ARRAY VALIDATION
  // ========================================================

  const expectedProjects = 12;

  const translationValid =
    t.titles.length === expectedProjects &&
    t.descriptions.length === expectedProjects &&
    t.categories.length === expectedProjects &&
    images.length === expectedProjects &&
    demos.length === expectedProjects &&
    github.length === expectedProjects &&
    ALT_TEXT.length === expectedProjects &&
    IMAGE_TITLE.length === expectedProjects &&
    operatingSystems.length === expectedProjects;

  if (!translationValid) {
    console.error("Portfolio translation arrays are not aligned!", {
      language: lang,
      titles: t.titles.length,
      descriptions: t.descriptions.length,
      categories: t.categories.length,
      images: images.length,
      demos: demos.length,
      github: github.length,
      altText: ALT_TEXT.length,
      imageTitle: IMAGE_TITLE.length,
      operatingSystems: operatingSystems.length,
    });
  }

  return (
    <section
      id="portfolio"
      aria-label="Portfolio projects"
    >
      <div className="section__header">

        <Reveal y={10}>
          <p className="section__eyebrow">
            {t.sub}
          </p>
        </Reveal>

        <Reveal y={12} delay={0.06}>
          <h2>{t.title}</h2>
        </Reveal>

      </div>

      <div className="container portfolio__container">

        {t.titles.map((title, i) => (

          <Reveal
            key={`${lang}-${i}`}
            y={14}
            delay={i * 0.06}
          >

            <article
              className="portfolio__item"
              itemScope
              itemType="https://schema.org/SoftwareApplication"
            >

              {/* SEO METADATA */}

              <meta
                itemProp="name"
                content={title}
              />

              <meta
                itemProp="applicationCategory"
                content={t.categories[i]}
              />

              <meta
                itemProp="operatingSystem"
                content={operatingSystems[i]}
              />

              {/* PROJECT IMAGE */}

              <div className="portfolio__item-image">

                <img
                  src={images[i]}
                  alt={ALT_TEXT[i]}
                  title={IMAGE_TITLE[i]}
                  loading="lazy"
                  decoding="async"
                  itemProp="image"
                />

              </div>

              {/* PROJECT TITLE */}

              <h3>{title}</h3>

              {/* PROJECT DESCRIPTION */}

              <p
                className="portfolio__description"
                itemProp="description"
              >
                {t.descriptions[i]}
              </p>

              {/* PROJECT BUTTONS */}

              <div className="portfolio__item-cta">

                <a
                  href={github[i]}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} GitHub repository`}
                >
                  GitHub
                </a>

                <a
                  href={demos[i]}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} purchase page`}
                >
                  {t.btn}
                </a>

              </div>

            </article>

          </Reveal>

        ))}

      </div>

    </section>
  );
};

export default Portfolio;
