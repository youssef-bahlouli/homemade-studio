import { Content, list, note, pair, section, steps, text } from './types';

/** For free apps, downloaded from this site. */
const installFree = section(
  'install',
  'Install',
  steps(
    'Open the project page and download the Android file.',
    'Open the file. If Android asks, allow installs from your browser or file manager.',
    'Tap Install, then open the app.',
  ),
  note('The app is free. Download it only from this site.'),
);

/** For apps sold with a license. */
const install = section(
  'install',
  'Install',
  steps(
    'After you buy the app, download the Android file you receive.',
    'Open the file. If Android asks, allow installs from your browser or file manager.',
    'Tap Install, then open the app.',
  ),
  note('You need a paid license to use the app. Ask for one on the project page.'),
);

const content: Content = {
  tagline: 'Homemade point of view',
  meta: 'Homemade Studio is an independent development team. Apps for money, notes, planning, Qur’an and hadith, and truck accounts, and custom software for clients.',
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  language: 'Language',
  mainNav: 'Main',
  docsNav: 'Docs',
  backToSite: 'Back to the site',
  docsBrand: 'Docs',
  nav: {
    projects: 'Projects',
    downloads: 'Downloads',
    docs: 'Docs',
    team: 'Team',
    work: 'Work with us',
  },
  docGroups: { start: 'Start', projects: 'Projects' },
  pricing: {
    free: 'Free',
    subscription: 'Subscription',
    license: 'Paid license',
    tba: 'Pricing to be announced',
  },
  connection: { offline: 'Works offline', online: 'Needs internet', both: 'Offline and online' },
  names: {},
  comma: ', ',
  megabytes: 'MB',
  home: {
    title: 'We build software people use every day',
    lead: 'Homemade Studio is an independent development team. We make our own apps for money, notes, planning, Qur’an and hadith, and truck accounts, and we build custom software for you.',
    seeProjects: 'See the projects',
    workWithUs: 'Work with us',
    howTitle: 'How we work',
    how: [
      pair(
        'Written first',
        'Every project starts from a clear specification, so everyone knows what will be delivered.',
      ),
      pair(
        'Offline when possible',
        'Most of our apps do their main job without a connection or an account.',
      ),
      pair(
        'Two directions',
        'Our apps are designed in English and Arabic, left to right and right to left.',
      ),
      pair(
        'One design language',
        'Our mobile apps share a design system, so each new one starts from proven parts.',
      ),
    ],
    askTitle: 'Have a project?',
    ask: 'Tell us what you want built, who it is for and what it must do. We take on paid projects with a clear written brief.',
    prepare: 'Prepare your brief',
  },
  projects: {
    title: 'Projects',
    lead: 'Everything we make. Open a project to see what it does, what it costs and where it runs.',
    filterLabel: 'Filter projects',
    all: 'All',
    offline: 'Works offline',
    count: 'Projects shown:',
  },
  project: {
    askLicense: 'Ask for a license',
    licenseSubject: 'License:',
    download: 'Download',
    soon: 'Download coming soon',
    guide: 'Read the guide',
    about: 'About',
    gallery: 'Screenshots',
    glance: 'At a glance',
    price: 'Price',
    connection: 'Connection',
    runsOn: 'Runs on',
    languages: 'Languages',
    version: 'Version',
    does: 'What it does',
    freeNote: 'The app is free. Improvements and custom versions are paid.',
    paidNote: 'You need a paid license to use the app. Contact us for the price.',
    custom: {
      title: 'Want it made for you?',
      text: 'If you want an improvement, a new feature or a version customized for you or your business, we do that too. It is paid work: send us a brief and we agree on the price before we start.',
      action: 'Ask for a custom version',
    },
  },
  downloads: {
    title: 'Downloads',
    lead: 'Download our free apps here. For the others, ask for a license and we send you the file. New to installing files on Android?',
    steps: 'Read the steps',
    soon: 'Coming soon.',
  },
  team: {
    title: 'A small team with one technical lead',
    lead: 'Homemade Studio is a team of developers who design, build and look after their own products. The same people who agree on your specification do the work.',
    leadTitle: 'Lead',
    leadText:
      'Leads the studio and is responsible for its technical work: turning requirements into specifications, choosing how each product is built, and making sure what is delivered matches what was agreed.',
    membersTitle: 'Team',
    doTitle: 'What we do',
    do: [
      pair('Mobile apps', 'Apps designed for the phone first, including the ones in our catalog.'),
      pair('Web apps', 'Sites and tools that run in the browser, with nothing to install.'),
      pair('Desktop apps', 'Software for the computers your team already uses.'),
      pair(
        'Specifications',
        'A written description of what will be built, agreed before the work starts.',
      ),
    ],
    valueTitle: 'What we value',
    value:
      'Results, clear words and respect for time, yours and ours. We say what we will deliver, we write it down, and we ask the same of the people we work with.',
  },
  docs: {
    search: 'Search',
    searchLabel: 'Search the docs',
    results: 'Results',
    none: 'No guide matches',
    onThisPage: 'On this page',
    more: 'More guides',
    previous: 'Previous:',
    next: 'Next:',
  },
  notFound: {
    title: 'This page does not exist',
    lead: 'The address may have changed, or it may have a typo.',
  },
  work: {
    title: 'Bring us a clear project, and we will build it',
    lead: 'We build mobile, web and desktop software for clients. Good work starts with a written brief, so please read how we work before you send yours.',
    rulesTitle: 'Before you write',
    rules: [
      pair('We take on paid projects.', 'Your brief needs a budget, even an approximate one.'),
      pair(
        'We start from a written description.',
        'Work begins once the scope is clear and agreed.',
      ),
      pair(
        'Advice is part of the work.',
        'We give detailed technical guidance once there is an agreement, not before.',
      ),
      pair(
        'You know your project best.',
        'We cannot guess what you have in mind, so tell us the details of your project.',
      ),
      pair(
        'Description not clear yet?',
        'We can hold working sessions with you to understand your project and write its description. Each session is paid, and we agree on its price beforehand.',
      ),
      pair(
        'All our work is paid.',
        'That includes consulting and planning your project, as well as development and changes. Each is priced by the amount of work it takes. Most of our own apps are sold with a license, and improvements or custom versions of any app are priced separately.',
      ),
    ],
    detailTitle: 'Your project’s details',
    weakTitle: 'Not enough to start',
    weak: '“I want an app for my restaurant, like the famous ones. How much?”',
    goodTitle: 'Clear enough to answer',
    good: '“An Android app for the 6 waiters in my restaurant. A waiter picks a table, adds dishes and sends the order to a screen in the kitchen. The cook marks it ready. The manager sees the day’s total. It must work when the internet is down. Arabic and French.”',
    notice: pair(
      'A clear brief protects us both',
      'We build what the agreed description says. If something is missing from it, or you later want it done another way, that is a new request with its own price and time. A few more minutes on your brief now is how you get the product you have in mind, with no surprises for either of us.',
    ),
    briefTitle: 'Your brief',
    required: 'Every field is required.',
    name: 'Your name or company',
    nameError: 'Enter your name or company.',
    email: 'Your email',
    emailError: 'Enter an email address we can reply to.',
    platforms: 'Where must it run?',
    platformsError: 'Choose at least one.',
    long: {
      goal: {
        label: 'What is the goal, and who is it for?',
        hint: 'The problem it solves, and the people who will use it.',
      },
      useCases: {
        label: 'What must each person be able to do?',
        hint: 'Go user by user, step by step. For example: a waiter picks a table, adds dishes, then sends the order.',
      },
      requirements: {
        label: 'What are the business requirements?',
        hint: 'Rules, payments, languages, offline use, existing systems, and anything it must never do.',
      },
      role: {
        label: 'What exactly do you want us to deliver?',
        hint: 'For example: the whole product, one part of it, or work on something that already exists.',
      },
    },
    longEmpty: 'Describe this in a few sentences.',
    longShort: 'Add a little more detail. Characters still needed: {n}.',
    budget: 'Budget and currency',
    budgetHint: 'Amount or range',
    budgetError: 'Enter an amount or range in numbers, with its currency.',
    deadline: 'When do you need it?',
    deadlineError: 'Choose a date from today on.',
    agree:
      'This is a paid project, and I understand that changes to the agreed description are priced separately.',
    agreeError: 'Confirm this to continue.',
    whatsapp: 'Send on WhatsApp',
    openEmail: 'Open the brief in my email',
    copy: 'Copy the brief',
    noteWhatsapp: 'WhatsApp or your email app opens with the brief already written.',
    noteEmail: 'Your email app opens with the brief already written and addressed to us.',
    noteSend: 'Nothing is sent until you press send there.',
    invalid: 'Some answers are missing or too short. They are marked above.',
    whatsappOpened: 'WhatsApp should open in a new tab with your brief. Press send there.',
    emailOpened: 'Your email app should open now.',
    emailOpenedCopied:
      'Your email app should open now. If it does not, the brief is copied, so you can paste it into an email.',
    paste:
      'Your brief is copied. When your email app opens, paste it into the message and press send.',
    pasteBody: 'Paste your brief here.',
    tooLong:
      'Your brief is too long to open in email, and this browser blocked copying. Please shorten it and try again.',
    copied: 'Copied. Paste it into an email to us:',
    copyBlocked: 'This browser blocked copying. Use another button instead.',
    subject: 'Project brief from {name}',
    from: 'From',
    runsOn: 'Runs on',
    neededBy: 'Needed by',
  },
  projectText: {
    flousi: {
      tagline: 'Know where your money is, and where it goes.',
      description:
        'Flousi shows how much money you really have. It brings your balance, expenses, income and bills together, and takes away what you have already set aside.',
      about: [
        'It follows your own month: count from the day your salary arrives, or choose any period. Log a coffee in seconds, group the costs of a trip, and note whether money was spent on you or on someone else.',
        'Your data stays on your phone. The app has no account and does not use the internet, and it makes a backup every day.',
      ],
      connectionNote: 'No account and no connection needed.',
      shots: [
        'Your balance, and what is really available',
        'Spending against your budget, day by day',
        'Purchases, bills and reserved money together',
        'A budget for each event or project',
        'Spending from one salary to the next',
      ],
      features: [
        pair('Your real balance', 'See what you have, what is reserved and what you can spend.'),
        pair('Quick expenses', 'Reuse earlier entries and ready-made ones, and undo a mistake.'),
        pair('Income by type', 'Keep salary, freelance work and other income apart.'),
        pair('Bills in parts', 'Record each payment and see what is still due.'),
        pair('To Buy', 'Plan purchases, then turn them into expenses when you pay.'),
        pair('Calculator', 'Budget an event or a project without touching your balance.'),
        pair('Charts and insights', 'See where the month went and compare it with your budget.'),
        pair('Search and PDF report', 'Find any expense, and export a report of your month.'),
      ],
    },
    notes: {
      tagline: 'A notebook with room for everything.',
      description:
        'Notes++ is one place for notes, plans and a diary. A page can hold text, to-do lists, photos, files and voice recordings.',
      about: [
        'Start with a quick note and sort it later. Pages go inside other pages as deep as you need, and tags, favorites and search bring them back.',
        'Everything is stored on your own device, in a folder you can move, and you can export it whenever you want.',
      ],
      connectionNote: 'Only the optional audio transcription needs one download, the first time.',
      shots: [
        'Favorites, tags and recent pages on one screen',
        'A page with text, lists and to-dos',
        'Pick a block to add to the page',
      ],
      features: [
        pair('Pages inside pages', 'Organize a subject the way you think about it.'),
        pair('Rich blocks', 'Headings, to-dos, toggles, quotes, callouts, code and images.'),
        pair('Quick notes', 'Write an idea down now; it waits for you in the Inbox.'),
        pair('Voice to text', 'Record in a page and turn speech into text on your device.'),
        pair('Files in place', 'Attach documents to a page and open them from there.'),
        pair('Locked archive', 'Hide private pages behind a password inside the app.'),
        pair('Tags and search', 'Find a page by its words, its tag or your favorites.'),
        pair('Export', 'Take your pages with you as text files or a ZIP.'),
      ],
    },
    check: {
      tagline: 'Your day and your week, in order.',
      description:
        'Check puts your tasks, goals and projects into one plan, and shows your day as a timeline next to prayer times.',
      about: [
        'Type a task the way you would say it, with a day and a time, and Check sets it up. Break big work into sub-tasks, repeat what comes back, and link each task to the goal it serves.',
        'Reminders arrive even when the app is closed. A morning summary shows the day ahead, and a weekly one shows how far you got.',
      ],
      connectionNote: 'Tasks work offline. Prayer times are refreshed online.',
      shots: [
        'The day ahead, with goals and prayer times',
        'Tasks and prayers on one timeline',
        'The week, with your progress',
        'A project and how far it has come',
      ],
      features: [
        pair('Today', 'Timed tasks, prayers and overdue items on one timeline.'),
        pair('Week', 'Follow the week by day, as a schedule or as a log.'),
        pair('Quick add', 'Type “tomorrow 14:30 daily” and the task is ready.'),
        pair('Goals', 'Set a target, say why it matters, and watch progress.'),
        pair('Projects', 'Keep features, issues and tasks of a project together.'),
        pair(
          'Sub-tasks and repeats',
          'Three levels of sub-tasks, repeated on the days you choose.',
        ),
        pair('Prayer times', 'For your city, with a notification before or at each prayer.'),
        pair('Backups and export', 'A daily backup, and your tasks as a file when you need them.'),
      ],
    },
    tabayyano: {
      tagline: 'Search the sources, and see the source.',
      description:
        'Tabayyano searches the Qur’an and hadith in Arabic or English, and shows where every text comes from.',
      about: [
        'Each result carries its reference, and its grade with the scholar who gave it when the source provides one. Open a verse to read its translation and tafsir, or a hadith to read it in both languages.',
        'It is made for people who want to check before they share. It cites the sources; it never issues a ruling.',
      ],
      connectionNote: 'Downloaded hadith books work offline. Qur’an search needs internet.',
      shots: [
        'Search in Arabic or English',
        'A hadith with its reference and both languages',
        'Books to download and use offline',
      ],
      features: [
        pair('One search', 'Verses and hadith appear together, each with its reference.'),
        pair('Grades', 'See the grade and the scholar who gave it, when available.'),
        pair('Offline books', 'Download any of nine hadith books, then search it anywhere.'),
        pair('Arabic-aware', 'Diacritics and letter variants never hide a result.'),
        pair('Verse details', 'Translation, tafsir and background on the surah.'),
        pair('Verified hadith by topic', 'Browse by subject when you have no exact words.'),
        pair('Favorites and history', 'Return to a verse, a hadith or an earlier search.'),
        pair('Investigations', 'Gather texts into a study, sort them into groups and export it.'),
      ],
    },
    tranzit: {
      tagline: 'What your truck earns, per month and per kilometer.',
      description:
        'Tranzit tells a truck owner whether the month made money. Record what comes in, what goes out and each trip, and see the real profit in Moroccan dirhams.',
      about: [
        'It is built for one owner and one truck, and for use on the road: large buttons, few steps, and suggestions from what you entered before.',
        'Every trip shows what it earned and what it cost, so you know which routes and which clients are worth it. Your figures stay on your phone.',
      ],
      connectionNote: 'No account and no connection needed.',
      shots: [
        'Profit for the month and per kilometer',
        'Every payment and expense, by day',
        'What each trip earned and cost',
      ],
      features: [
        pair('The month at a glance', 'Money in, money out, and a clear profit or loss.'),
        pair('Per kilometer', 'Cost, income and profit for every kilometer driven.'),
        pair('Entries', 'Payments and expenses by day, with invoice references.'),
        pair('Trips', 'See what each haul earned and what it cost.'),
        pair('Clients', 'See who pays the most and who brings the most profit.'),
        pair('Payment terms', 'Note when a client should pay, and see what is overdue.'),
        pair('Categories', 'Know how much goes to fuel, tolls, repairs or the driver.'),
        pair('Backup', 'Back up inside the app and restore the latest copy.'),
      ],
    },
    kotlib: {
      tagline: 'The design system behind our own apps.',
      description:
        'Kotlib is the design system our own apps are built on. Teams using Flutter get ready-made screens, controls and themes that already work together.',
      about: [
        'Choose your colors and shapes once, and every screen follows, in light and dark, in English and Arabic. The parts go from single buttons to complete settings pages, so a new app starts with its look already done.',
        'It comes with a live gallery to try each part and a guide for buyers. Five of our apps use it every day.',
      ],
      priceNote: 'Contact us for a license.',
      connectionNote: 'Becomes part of your own app.',
      shots: [
        'Colors, type and spacing in one place',
        'The same screen in another brand color',
        'Dialogs, sheets and pickers',
        'The built-in emoji picker',
      ],
      features: [
        pair('40+ components', 'Cards, lists, sheets, dialogs, an emoji picker and more.'),
        pair('Your brand', 'Set your colors and shapes once and every screen follows.'),
        pair('Light and dark', 'Both themes are designed together.'),
        pair('Right to left', 'Arabic layouts are built in.'),
        pair('Forms and choices', 'Fields, pickers and multi-select, ready to use.'),
        pair('Ready pages', 'Settings pages and an animated opening screen.'),
        pair('Live gallery', 'Try every component before you use it.'),
        pair('Proven', 'Five of our own apps are built on it.'),
      ],
    },
  },
  docText: {
    intro: {
      title: 'Intro',
      intro:
        'Guides for everything we make: how to install it, how to start, and what to do when something goes wrong.',
      sections: [
        section(
          'find-your-way',
          'Find your way',
          list(
            'Choose a project in the menu to read its guide.',
            'Search looks through the text of every guide.',
            'Each project page lists its price, its devices and whether it works offline.',
          ),
        ),
        section(
          'offline',
          'What “works offline” means',
          text(
            'An offline app does its main job without a connection. When one feature does need internet, the project page says which.',
          ),
        ),
        section(
          'help',
          'Get help',
          text(
            'Write to us at the email address below. Tell us the app, its version, your device and what happened.',
          ),
        ),
      ],
    },
    'install-android': {
      title: 'Install on Android',
      intro: 'Our Android apps are installed from a file: download it here if the app is free, or use the one you receive with your license.',
      sections: [
        section(
          'steps',
          'Steps',
          steps(
            'On your phone, download the app file: from Downloads if it is free, or from the message we sent you if you bought a license.',
            'When the download ends, open the file.',
            'If Android blocks it, open the settings it offers and allow installs from that app, then go back.',
            'Tap Install.',
          ),
        ),
        section(
          'update',
          'Update an app',
          text(
            'Download the newer file and install it over the old one. Your data stays in place.',
          ),
          note('Do not uninstall first: removing an app can also remove the data it keeps.'),
        ),
        section(
          'problems',
          'If it does not install',
          list(
            '“App not installed” often means an older copy came from a different source. Back up your data before removing that copy.',
            'Check that your phone has enough free space.',
            'The files are for 64-bit phones, which covers most phones of recent years. They do not run on older 32-bit phones.',
            'If the download was interrupted, delete the file and download it again.',
          ),
        ),
      ],
    },
    flousi: {
      title: 'Flousi',
      intro: 'Follow your balance, expenses, income and bills.',
      sections: [
        install,
        section(
          'first-steps',
          'First steps',
          steps(
            'On Overview, add your salary or current balance.',
            'Tap Expense to record what you spend. Only the price is required.',
            'Open Planned to add bills and the things you want to buy.',
            'Open Charts to see how the month is going.',
          ),
        ),
        section(
          'balance',
          'Balance, reserved and available',
          text(
            'Current balance is everything you have. Reserved money is what you set aside. Available is what is left to spend.',
          ),
        ),
        section(
          'calculator',
          'Calculator',
          text(
            'Use a calculation to plan something separately, such as a party or a renovation. It never changes your balance.',
          ),
        ),
      ],
    },
    notes: {
      title: 'Notes++',
      intro: 'Write pages, nest them and find them again.',
      sections: [
        install,
        section(
          'first-steps',
          'First steps',
          steps(
            'Type in Quick note to save a thought to your Inbox.',
            'Tap New page to start a full page.',
            'Type / on an empty line to insert any block.',
            'Add a tag or a star to find the page quickly.',
          ),
        ),
        section(
          'audio',
          'Audio notes',
          text(
            'Record or import audio in a page, then turn it into text. The first time, the app downloads what it needs, about 75 MB. After that it works on your device.',
          ),
        ),
        section(
          'archive',
          'Locked archive',
          text(
            'Archived pages sit behind a password and lock again after a minute in the background.',
          ),
          note('Choose a password you will remember.'),
        ),
      ],
    },
    check: {
      title: 'Check',
      intro: 'Plan your day and your week, and get reminded in time.',
      sections: [
        install,
        section(
          'first-steps',
          'First steps',
          steps(
            'Tap + and type a task, for example “tomorrow 14:30 call the bank”.',
            'Open Today to see it on the timeline.',
            'Open Week to plan ahead.',
            'Allow notifications so reminders can reach you.',
          ),
        ),
        section(
          'prayer-times',
          'Prayer times',
          text(
            'Set your city in More, under prayer times. Times are saved on the phone and refreshed when you are online.',
          ),
        ),
        section(
          'repeat',
          'Repeat a task',
          text(
            'Repeat daily, on weekdays, weekly, monthly or on chosen days, and set when it ends.',
          ),
        ),
      ],
    },
    tabayyano: {
      title: 'Tabayyano',
      intro: 'Search the Qur’an and hadith, with the source of every result.',
      sections: [
        installFree,
        section(
          'first-steps',
          'First steps',
          steps(
            'Open Browse and download a hadith book.',
            'Open Search and type a word in Arabic or English.',
            'Tap a result to read it with its reference and grade.',
          ),
          text('The app starts in Arabic. You can switch to English in Settings.'),
        ),
        section(
          'offline',
          'What works offline',
          text(
            'Books you have downloaded can be searched offline. Qur’an search and hadith by topic need internet.',
          ),
        ),
        section(
          'grades',
          'About grades',
          text(
            'Grades come from the original source and name the scholar who gave them. The app never grades a hadith itself, and it does not replace a scholar.',
          ),
        ),
      ],
    },
    tranzit: {
      title: 'Tranzit',
      intro: 'Track what one truck earns and costs.',
      sections: [
        install,
        section(
          'first-steps',
          'First steps',
          steps(
            'In Entries, add a payment you received or an expense.',
            'In Trips, add the date, the route and the kilometers.',
            'Open Month to see profit, and the figures per kilometer.',
          ),
        ),
        section(
          'questions',
          'Common questions',
          list(
            'Per-kilometer figures show “—” until the month has a trip.',
            'If Month looks empty, check the selected month at the top.',
            'Deleted an entry by mistake? Tap Undo within five seconds.',
          ),
        ),
        section(
          'backup',
          'Your data',
          text(
            'The ledger stays on your phone. Use Back up now in More to save a copy, and Restore to return to the latest one.',
          ),
          note('Uninstalling Tranzit removes the ledger and its backups from the phone.'),
        ),
      ],
    },
    kotlib: {
      title: 'Kotlib',
      intro: 'A design system for teams that build apps with Flutter.',
      sections: [
        section(
          'included',
          'What you get',
          list(
            'The component library, with its full source',
            'A gallery app that shows every component',
            'A getting-started guide',
            'Light and dark themes, in English and Arabic',
          ),
        ),
        section(
          'get-started',
          'Get started',
          steps(
            'Contact us for a license.',
            'Add the kit to your app as described in its guide.',
            'Set your brand colors and shapes.',
            'Open the gallery and pick the components you need.',
          ),
        ),
      ],
    },
  },
};

export default content;
