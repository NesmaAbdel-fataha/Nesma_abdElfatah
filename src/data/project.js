import smartbiteImg from '../assets/food.png';
import accountingImg from '../assets/ad1.png';
import usersImg from '../assets/crud.png';
import eduhubImg from '../assets/eduh.png';
import donationImg from '../assets/donation.jfif';
import movieImg from '../assets/mv1.png';
import codementorImg from '../assets/codeM1.png';
import smartBiteAgentImg from '../assets/agent.png';
import smartBiteAssistantImg from '../assets/ai asstent.png';

import smartBiteNotificationsImg from '../assets/notif.png';
import smartBiteOrdersImg from '../assets/order.png';
import eduHubScreenshotImg from '../assets/eduhub.png';
import movieScreenshot1Img from '../assets/mov1.png';
import movieScreenshot2Img from '../assets/mov2.png';
import movieScreenshot3Img from '../assets/mov3.png';
import movieScreenshot4Img from '../assets/mov4.png';
import movieScreenshot5Img from '../assets/mov5.png';
import movieScreenshot6Img from '../assets/mov6.png';
import movieScreenshot7Img from '../assets/mov7.png';
import movieScreenshot8Img from '../assets/mov8.png';
import codeMentorScreenshot1Img from '../assets/mecd.png';
import codeMentorScreenshot2Img from '../assets/meced2.png';
import codeMentorScreenshot3Img from '../assets/meced3.png';
import codeMentorScreenshot4Img from '../assets/meced4.png';
import codeMentorScreenshot5Img from '../assets/meced5.png';
import codeMentorScreenshot6Img from '../assets/meced6.png';
import codeMentorScreenshot7Img from '../assets/meced7.png';
import codeMentorScreenshot8Img from '../assets/meced8.png';
import codeMentorScreenshot9Img from '../assets/meced9.png';
import codeMentorScreenshot10Img from '../assets/meced10.png';
import accountingScreenshot1Img from '../assets/2026-01-20 14 46 37vv.jpg';
import accountingScreenshot2Img from '../assets/ab.jpg';
import accountingScreenshot3Img from '../assets/mmmm.jpg';
import atharImg from '../assets/atharImg.png';
import atharHomeImg from '../assets/atharHomeImg.png';
import atharAboutImg from '../assets/atharAboutImg.png';
import atharProgramsImg from '../assets/atharProgramsImg.png';
import atharDonateImg from '../assets/atharDonateImg.png';
import atharContactImg from '../assets/atharContactImg.png';
import etaratImg from '../assets/etaratImg.png';
import etaratHeroImg from '../assets/etaratHeroImg.png';
import etaratFeaturesImg from '../assets/etaratFeaturesImg.png';
// 
import etaratHowItWorksImg from '../assets/etaratHowItWorksImg.png';
import etaratBenefitsImg from '../assets/etaratBenefitsImg.png';
import etaratCTAImg from '../assets/etaratCTAImg.png';
import askDocsImg from '../assets/askdocs.png';
import askDocsEvalImg from '../assets/askdocsEval.png';
import eduGradeImg from '../assets/edugrade.png';
import eduGradeSegmentationImg from '../assets/edugradeSegmentation.png';
import eduGradeEvalImg from '../assets/edugradeEval.png';
import eduGradeEvalArImg from '../assets/edugradeEvalAr.png';


 //   etaratImg,
  //  etaratHeroImg,
// etaratFeaturesImg,
// etaratHowItWorksImg,
// etaratBenefitsImg,
// etaratCTAImg
export const projects = [
  {
    title: 'SmartBite',
    image: smartbiteImg,
    gallery: [smartbiteImg, smartBiteAgentImg, smartBiteAssistantImg,  smartBiteNotificationsImg, smartBiteOrdersImg],
    category: 'Full Stack',
    slug: 'smartbite',
    featured: true,
    description:
      'A multilingual restaurant management and ordering platform with AI assistance, role-based access, payment flows, and admin operations designed for real business use.',
    overview: 'SmartBite is a restaurant ordering platform with an AI assistant. Diners browse restaurants and menus, ask the assistant what fits what they want in Arabic or English, and place an order; restaurants get their own dashboard for the menu and incoming orders, and buy order credits through the platform. The backend covers authentication, role-based access, payments, and the assistant answering from the menu data of the restaurant in front of the diner.',
    lessons: 'The payment path, not the AI, is the part that had to be right. Coming back from the payment page proves nothing, so an order only becomes paid when the Paymob webhook arrives with a valid HMAC signature, and the credit top-up runs inside a Mongo transaction with a flag so a repeated webhook cannot add the same credits twice. The assistant taught a smaller lesson: an Arabic question and an English one need the same retrieval, so language detection sits in front of the agent and every answer is grounded in the indexed menu of that restaurant rather than in what the model happens to know.',
    problem:
      'The product needed a strong operational backend for restaurant workflows while also delivering a polished customer experience across Arabic and English.',
    solution:
      'I helped build a full-stack system combining a secure backend, AI-driven support, and a responsive frontend experience for both end users and administrators.',
    features: ['AI assistant', 'Multilingual support', 'Secure auth', 'Admin dashboard', 'Order management', 'Payments'],
    responsibilities: ['Backend architecture', 'Authentication & authorization', 'AI integration', 'API design', 'Product collaboration'],
    challenges: ['Complex role-based access', 'Multilingual content flow', 'Reliable payment and order lifecycle handling'],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React', 'JWT', 'OpenAI', 'i18next', 'REST APIs'],
    stats: ['20+ APIs', 'AI Assistant', 'Localization', 'Responsive'],
    github: 'https://github.com/NesmaAbdel-fataha/smartbite-backend',
    link: 'https://smart-bite-rho.vercel.app/',
    architecture: 'A modular MERN architecture with REST endpoints, middleware-driven auth, and AI services integrated into the order workflow.',
    timeline: '3 months',
    teamSize: '3 developers',
    futureImprovements: 'Optimize database query caching, implement a Redis store for session management, and refine the AI model fine-tuning for restaurant-specific menus.'
  },
  {
    title: 'Ask Docs: Arabic Document Q&A',
    image: askDocsImg,
    gallery: [askDocsImg, askDocsEvalImg],
    category: 'Full Stack',
    slug: 'ask-docs',
    description: 'An Arabic-first app where a business uploads its own documents and staff ask questions in Egyptian Arabic; every answer comes back with the source file name and page number, or a clear not-found instead of a guess.',
    overview: 'Ask Docs is an Arabic-first question answering app for business documents. A company uploads its own files, and staff ask questions in Egyptian Arabic and get answers built only from those files, each one stamped with the source file name and page number. When the answer is not in the documents, the app says so instead of guessing.',
    problem: 'Client documents such as booking terms, product catalogues and contracts are long, and pulling one answer out of them takes time. A confident chatbot answer that cites nothing is worse than no answer for staff who have to act on it with a customer.',
    solution: 'I built a retrieval-augmented app that indexes the uploaded files, finds the passages that match the question, and answers only from them, showing the file name and page for every answer and refusing when the information is not in the documents.',
    features: [
      'Arabic-first RTL interface',
      'PDF, DOCX, TXT and MD uploads up to 15 MB',
      'Every answer shows the file name and page number',
      'Explicit not-found answer instead of guessing',
      'Chat page with suggested questions',
      'Evaluation report with a result per question',
      'Gemini answers with a local fallback',
      'Scanned files flagged as needing OCR'
    ],
    responsibilities: [
      'Full-stack architecture',
      'Document parsing and chunking',
      'Retrieval and answer grounding',
      'Arabic RTL interface',
      'Evaluation harness',
      'Deployment and database setup'
    ],
    challenges: [
      'Keeping answers grounded in the uploaded files only',
      'Arabic questions written in Egyptian dialect',
      'Page-accurate citations across PDF and DOCX',
      'Handling model rate limits with a working fallback'
    ],
    tech: ['Next.js', 'React', 'Node.js', 'Google Gemini', 'PostgreSQL', 'RAG', 'Vercel'],
    stats: ['100% eval accuracy', '45 eval questions', 'Page-level citations', 'Arabic RTL'],
    link: 'https://ask-docs-ar.vercel.app',
    architecture: 'A Next.js app whose server routes parse and chunk each upload, store the chunks with their page metadata in PostgreSQL, retrieve the closest passages for a question, and ask Gemini to answer from those passages only, so every answer can point back to its file and page.',
    lessons:
      'Most of the work turned out to sit around the model rather than inside it. The questions come in Egyptian Arabic while the documents are written in formal Arabic or English, so retrieval has to close that gap before the model sees anything, and the page number has to survive chunking, otherwise a correct answer is still unusable. Building the evaluation harness changed the rest: it scores refusal as its own category, so a clear not-found became a real, tested answer instead of an empty state, and because it counted the four answers served by the local fallback after the per-minute limit hit, the fallback had to be measured as strictly as the primary model.',
    timeline: '3 weeks',
    teamSize: '1 developer',
    futureImprovements: 'Add per-document access for teams, run scanned PDFs through OCR, cache answers for repeated questions, and give clients a read-only answer page they can open themselves.'
  },
  {
    title: 'EduGrade-AI: AI-Assisted Exam Grading',
    image: eduGradeImg,
    gallery: [eduGradeImg, eduGradeSegmentationImg, eduGradeEvalImg, eduGradeEvalArImg],
    category: 'Full Stack',
    slug: 'edugrade-ai',
    description:
      'An assessment workspace for teachers: upload a scanned exam sheet, the app reads the handwriting, matches every answer to the answer key, and proposes a mark the teacher reviews and approves.',
    overview:
      'EduGrade-AI is a grading workspace for school teachers. A teacher sets up a class and an assessment, writes the questions with their model answers and rubrics, then uploads each student\'s scanned answer sheet. The app reads the handwriting, splits it into one answer per question and proposes a mark for each one, while every score stays a proposal until the teacher approves or rejects it.',
    problem:
      'Marking a class set of handwritten papers takes hours, and the result is hard to use afterwards: marks end up in a notebook, and there is no quick way to see which learning outcome a class actually missed. A wrong mark is also hard to spot once it has been written down.',
    solution:
      'I built the whole grading workflow, not just the model call. Teachers author questions with model answers and rubrics, the app runs OCR on the scanned sheet, segments the text into per-question answers, and evaluates each answer against the rubric and its learning outcome. Every AI result arrives as a proposal the teacher approves or rejects, and the approved marks roll up into class-level learning outcome mastery.',
    features: [
      'Classes, students and assessments in one workspace',
      'OCR for Arabic handwriting on scanned answer sheets',
      'Answers segmented per question with page references',
      'AI grading against the teacher\'s model answer and rubric',
      'Teacher approves, rejects or re-runs every AI score',
      'Learning outcome mastery per class',
      'Excel import for student rosters',
      'Arabic and English interface with RTL and dark mode'
    ],
    responsibilities: [
      'Full-stack architecture (React client, Express API)',
      'Data model for classes, assessments, papers and evaluations',
      'OCR and LLM provider integration',
      'Teacher review and grade finalisation flow',
      'Arabic and English interface with RTL',
      'Deployment and file storage setup'
    ],
    challenges: [
      'Arabic-Indic numerals in the OCR output',
      'Splitting one OCR text into reliable per-question answers',
      'Keeping the teacher in control of every AI score',
      'Model rate limits and retries in the middle of grading'
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini', 'Supabase', 'Tailwind CSS', 'Vercel'],
    stats: ['Arabic + English', 'Handwriting OCR', 'Teacher-approved marks', 'Rubric-based grading'],
    github: 'https://github.com/NesmaAbdel-fataha/Edu-Grade-AI',
    link: 'https://edu-grade-ai-three.vercel.app',
    architecture:
      'A React client talks to an Express API that runs as a Vercel function. Classes, assessments, papers and evaluations live in MongoDB, answer-sheet images in Supabase Storage, and Gemini is called through provider wrappers for both OCR and grading, so either step can be retried or swapped without touching the workflow around it.',
    lessons:
      'The model output is never the product. OCR hands back one block of text with Arabic-Indic numerals in it, so segmentation had to become a step of its own, with page and text-range references a teacher can correct, rather than something I trusted the model to get right. And because a mark is a decision the teacher has to own, the AI only ever proposes: every score carries its confidence and feedback, and nothing reaches the grade until it is approved. That split also made rate limits survivable, since a throttled call can be retried per question instead of losing the whole paper.',
    timeline: '6 weeks',
    teamSize: '1 developer',
    futureImprovements: 'Add a student page so pupils can open their own marked paper, queue grading so a whole class can be processed in one run, show per-question analytics across a term, and add school-level accounts for a paid plan.'
  },
  {
    title: 'Accounting Company Website',
    image: accountingImg,
    gallery: [accountingImg, accountingScreenshot1Img, accountingScreenshot2Img, accountingScreenshot3Img],
    category: 'Frontend',
    slug: 'accounting-company',
    description:
      'A polished business website for an accounting firm that needed a professional online presence with clear service messaging and a modern visual language.',
    overview: 'Auditor is the website of an accounting firm. It presents the services, the team, the mission and the partner logos, and takes enquiries through a contact form; behind those pages there is an admin area where the firm signs in to see the enquiries that come through the site.',
    lessons: 'The admin side is where this one kept breaking, and each break taught something. Login state and route protection lived in the browser, so a refresh or a second tab could leave the dashboard unreachable, and the sign-in call still points at a local API address that only exists on my machine. If I rebuilt it, the session would live in one place, the guard would read it the same way every time, and the API address would come from configuration instead of being written into the page.',
    problem:
      'The client needed a credible digital presence that reflected professionalism and trust for potential customers.',
    solution:
      'I designed and implemented a structured website with refined content hierarchy, responsive layouts, and a clean business-first experience.',
    features: ['Service-focused UI', 'Responsive layout', 'Modern branding', 'Fast loading experience'],
    responsibilities: ['Frontend implementation', 'Content structure', 'Responsive design'],
    challenges: ['Balancing simplicity with professional tone'],
    tech: ['React', 'Node.js', 'MongoDB'],
    stats: ['Responsive', 'Business-ready UI', 'Modern UX'],
    github: 'https://github.com/NesmaAbdel-fataha/Auditor',
    link: 'https://auditor.eg/',
    architecture: 'A lightweight React frontend with server-side support and a straightforward content-driven structure.',
    timeline: '1 month',
    teamSize: '1 developer',
    futureImprovements: 'Integrate a Headless CMS (like Contentful or Sanity) so the accounting staff can write blog posts and update service details without redeploying code.'
  },
  {
    title: 'Users Management App',
    image: usersImg,
    gallery: [usersImg],
    category: 'Full Stack',
    slug: 'users-management',
    description:
      'A CRUD-based admin application for managing user records with a clear interface and a maintainable data flow.',
    overview: 'Users App is a small admin tool built on the Next.js App Router. You sign in with Google, then list, add, edit and delete user records, with the pages talking to server actions and route handlers rather than to a separate API.',
    lessons: 'Two things decided the shape of this project. Sign-in came after the CRUD was already working, which is why auth sits in its own module and every page asks it for a session instead of assuming one. And the records live in an in-memory array behind a single data module, so they reset whenever the server restarts: fine for learning the App Router server actions, and the reason the next step is a real database behind that same module rather than a rewrite of the pages.',
    problem:
      'The app needed to help admins manage records efficiently without sacrificing usability or clarity.',
    solution:
      'I built a focused dashboard experience around CRUD operations, data presentation, and smooth interactions.',
    features: ['Admin dashboard', 'CRUD flows', 'Responsive UI', 'Data management'],
    responsibilities: ['Frontend development', 'API consumption', 'UI polish'],
    challenges: ['Keeping the interface simple while supporting multiple user actions'],
    tech: ['Next.js', 'React', 'REST API', 'Responsive Design'],
    stats: ['CRUD', 'Admin-ready', 'Responsive'],
    github: 'https://github.com/NesmaAbdel-fataha/next-crud',
    link: 'https://next-crud-tau-seven.vercel.app/',
    architecture: 'A Next.js front end paired with API-driven data flows for efficient administration.',
    timeline: '2 weeks',
    teamSize: '1 developer',
    futureImprovements: 'Add role-based client-side routing, expand the audit logging system, and implement automated end-to-end testing using Playwright.'
  },
  {
    title: 'Educational Website',
    image: eduhubImg,
    gallery: [eduhubImg, eduHubScreenshotImg],
    category: 'Frontend',
    slug: 'eduhub',
    description:
      'An educational platform for presenting learning content in an accessible and modern format.',
    overview: 'Edu Hub is a front-end course catalogue built with React and Bootstrap. Courses are shown as cards with a subject, a duration and a sales count, followed by a reviews section, and the whole thing ships as a static site.',
    lessons: 'This one is a layout exercise, and it shows. The course list is an array inside a component, so adding a course is a code change and a redeploy, and the call-to-action buttons are still placeholders. What it did give me was practice in turning a design into reusable cards and sections; what a real version needs first is content that lives outside the components.',
    problem:
      'The platform needed to make educational content feel approachable and easy to navigate.',
    solution:
      'I focused on clean information architecture, readable layouts, and a calm visual experience for learners.',
    features: ['Accessible content', 'Modern layout', 'Readable UI', 'Responsive design'],
    responsibilities: ['UI implementation', 'Content organization', 'Responsive design'],
    challenges: ['Making static educational content feel engaging'],
    tech: ['React', 'Responsive Design'],
    stats: ['Accessible', 'Modern UI', 'Responsive'],
    github: 'https://github.com/NesmaAbdel-fataha/edu-hub',
    link: 'https://nesmaabdel-fataha.github.io/edu-hub/',
    architecture: 'A component-driven React experience designed for clear educational presentation.',
    timeline: '1 month',
    teamSize: '1 developer',
    futureImprovements: 'Introduce an interactive quiz engine, user bookmarks for learning modules, and support for video lesson playback with progress caching.'
  },
  {
    title: 'Donation Platform',
    image: donationImg,
    gallery: [donationImg],
    category: 'Backend',
    slug: 'donation-platform',
    description:
      'A full-stack donation platform that supports campaign creation, secure user flows, and streamlined contribution management.',
    overview: 'A donation platform API. Users register and sign in, browse campaigns, and create a donation against a campaign with an amount, a purpose and an optional message; a donation moves from pending to confirmed or refunded, and each step writes a notification for the donor. Admins manage the campaigns, and the API is built with Express, Mongoose and JWT.',
    lessons: 'This was a team build, and the merge was the real test: three of us pushed separate branches into the same small API. The design lesson was about trust. The donor used to come from the request body, and we moved it to the user in the token, so a donation is always recorded against the account that is signed in; donations also got a pending, confirmed, refunded lifecycle instead of a single write, because money should never be marked received because a client said so.',
    problem:
      'The platform needed trustworthy user journeys and backend logic to handle campaign creation responsibly.',
    solution:
      'I built the system around secure authentication, campaign handling, and a simple user experience that supports the donation workflow.',
    features: ['Campaign management', 'User auth', 'Secure flow', 'Responsive design'],
    responsibilities: ['Backend development', 'Auth implementation', 'Database design'],
    challenges: ['Designing a secure and dependable contribution flow'],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT Authentication', 'Responsive Design'],
    stats: ['Secure auth', 'Campaign flow', 'Responsive'],
    github: 'https://github.com/alimahmoud223/alitask',
    architecture: 'A server-oriented architecture using Express and MongoDB to manage campaigns and user interactions.',
    timeline: '2 months',
    teamSize: '2 developers',
    futureImprovements: 'Integrate a real payment gateway (like Stripe) in sandbox mode, and implement automated transactional email notifications for donor receipts.'
  },
  {
  title: 'Movie App',
  image: movieImg,
  gallery: [
    movieImg,
    movieScreenshot1Img,
    movieScreenshot2Img,
    movieScreenshot3Img,
    movieScreenshot4Img,
    movieScreenshot5Img,
    movieScreenshot6Img,
    movieScreenshot7Img,
    movieScreenshot8Img,
  ],
  category: 'Frontend',
  slug: 'movie-app',
  description:
    'A responsive movie discovery web application built with React that allows users to browse trending movies, explore detailed information, search for titles, and enjoy a seamless browsing experience through a clean and modern interface.',
  overview: 'A movie discovery app built with React and Redux Toolkit. It loads popular films and single-movie details from TMDB, switches language for both the interface and the API results, and keeps a favourites list behind a sign-in gate, all shipped as a static build.',
  lessons: 'The deployed build was the hard part. The same code had to run on GitHub Pages under a subpath and on Vercel at the root, which is why the Vite base path switches on the hosting environment and the router is a hash router: without that, a refresh on a nested page came back as a 404. The rest is about what a demo can honestly carry. Favourites live in Redux only and the sign-in is a token in local storage, so both reset, and the TMDB key sits in the bundle where only a read-only key belongs.',
  problem:
    'Users often struggle to discover movies efficiently across different platforms. The goal was to create a fast and intuitive application for exploring movie information in one place.',
  solution:
    'Built a responsive React application integrated with a movie database API, providing real-time movie browsing, search functionality, detailed movie pages, and an engaging user experience.',
  features: [
    'Browse Trending Movies',
    'Movie Details',
    'Search Movies',
    'Responsive Design',
    'Dynamic Routing',
    'Loading States',
    'Error Handling',
    'Modern UI'
  ],
  responsibilities: [
    'Frontend Development',
    'API Integration',
    'Responsive UI Design',
    'State Management',
    'Component Architecture',
    'Performance Optimization'
  ],
  challenges: [
    'Handling asynchronous API requests efficiently.',
    'Managing application state across multiple pages.',
    'Creating a responsive layout that works on all devices.'
  ],
  tech: [
    'React.js',
    'JavaScript',
    'React Router',
    'Axios',
    'CSS3',
    'REST API',
    'Responsive Design'
  ],
  stats: [
    'React',
    'REST API',
    'Responsive'
  ],
  github: 'https://github.com/NesmaAbdel-fataha/e-commerce',
  link: 'https://e-commerce-eight-xi-22.vercel.app/#/',
  architecture:
    'A component-based React architecture integrated with a RESTful Movie API using reusable components, client-side routing, and efficient state management.',
  timeline: '2 weeks',
  teamSize: '1 developer',
  futureImprovements:
    'Add user authentication, favorite movies, watchlist functionality, movie trailers, pagination, filtering by genres, dark mode, and offline caching for improved user experience.'
},

{
  title: 'Athar Charity Platform',

  image: atharImg,

  gallery: [
    atharImg,
    atharHomeImg,
    atharAboutImg,
    atharProgramsImg,
    atharDonateImg,
    atharContactImg
  ],

  category: 'Frontend',

  slug: 'athar-charity',

  description:
    'A modern charity platform designed to showcase humanitarian initiatives, encourage donations, and provide a seamless user experience for supporters and beneficiaries.',

  overview: 'Athar is an Arabic charity site, right-to-left from the HTML element down. It covers the foundation programmes, campaigns, success stories, volunteers and blog, and includes a donation page where a supporter picks an amount, a frequency and a payment method.',
  lessons: 'Two constraints shaped it. Arabic right-to-left is the default rather than a translation layer, so every section is laid out for RTL from the start instead of being mirrored afterwards. And the scroll animation only works because GSAP ScrollTrigger and Lenis are wired together, with Lenis driving the updates; running each on its own loop left the pinned sections drifting out of place. The donation form is still front-end only, which is why a payment gateway is the first item on its roadmap.',
  problem:
    'The organization needed a professional digital presence that clearly communicates its mission, builds trust with visitors, and makes it easy for users to explore programs and contribute.',

  solution:
    'I designed and developed a clean, responsive website with intuitive navigation, engaging visual sections, and a structured information hierarchy to improve accessibility and encourage user engagement.',

  features: [
    'Modern landing page',
    'Responsive design',
    'About organization section',
    'Programs & initiatives showcase',
    'Donation call-to-action',
    'Statistics section',
    'Contact section',
    'Smooth scrolling navigation',
    'Reusable React components',
    'Clean and accessible UI'
  ],

  responsibilities: [
    'UI/UX implementation',
    'Responsive frontend development',
    'Component architecture',
    'Layout design',
    'Performance optimization',
    'Content organization'
  ],

  challenges: [
    'Designing a trustworthy and engaging nonprofit website',
    'Balancing visual storytelling with accessibility',
    'Creating reusable components while maintaining a consistent design system'
  ],

  tech: [
    'React',
    'Vite',
    'Tailwind CSS',
    'JavaScript',
    'Responsive Design'
  ],

  stats: [
    'Fully Responsive',
    'Modern UI',
    'Fast Performance',
    'Reusable Components'
  ],

  github: 'https://github.com/NesmaAbdel-fataha/athar',

  link: 'https://athar-jade-seven.vercel.app/',

  architecture:
    'A component-based React application built with reusable UI sections, responsive layouts, and a scalable architecture that simplifies future feature expansion.',

  timeline: '1 week',

  teamSize: '1 developer',

  futureImprovements:
    'Integrate a secure online donation system, build an admin dashboard for managing campaigns and content, add multilingual support (Arabic & English), implement CMS integration, and enhance user engagement through volunteer registration and impact tracking.'
},

 {
  title: 'CodeMentor',
  image: codementorImg,
  gallery: [
    codementorImg,
    codeMentorScreenshot1Img,
    codeMentorScreenshot2Img,
    codeMentorScreenshot3Img,
    codeMentorScreenshot4Img,
    codeMentorScreenshot5Img,
    codeMentorScreenshot6Img,
    codeMentorScreenshot7Img,
    codeMentorScreenshot8Img,
    codeMentorScreenshot9Img,
    codeMentorScreenshot10Img,
  ],
  category: 'Frontend',
  slug: 'codementor',
  description:
    'A modern and responsive landing page designed for a programming mentorship platform. The website showcases mentoring services, learning paths, features, testimonials, and contact information with a clean and engaging user experience.',
  overview: 'CodeMentor is a landing page for a programming mentorship service, built with React and Material UI. It presents the mentoring offer, the developers available for live help, a freelance section, an about page and a contact page, in a light and a dark theme.',
  lessons: 'Material UI made the components cheap and the consistency expensive. Every colour has to come from one theme object with a light and a dark palette, because a single hard-coded grey breaks dark mode, so the theme became the place where the design lived. The page has no backend either: the contact form validates and shows a success message without sending anything, and the log-in and sign-up buttons are placeholders. That is the honest boundary of a landing page.',
  problem:
    'The goal was to build a professional landing page that clearly presents the platform, attracts potential learners, and provides an intuitive user experience across all devices.',
  solution:
    'Developed a fully responsive React application with Material UI, focusing on clean layouts, reusable components, smooth navigation, and modern UI/UX while maintaining excellent performance.',
  features: [
    'Responsive Design',
    'Modern Material UI Interface',
    'Interactive Hero Section',
    'About Section',
    'Services Section',
    'Mentors Showcase',
    'Testimonials',
    'FAQ Section',
    'Contact Page',
    'Smooth Navigation'
  ],
  responsibilities: [
    'UI/UX Design Implementation',
    'Frontend Development',
    'Responsive Layout Development',
    'Component Architecture',
    'Material UI Customization',
    'Performance Optimization'
  ],
  challenges: [
    'Creating a visually appealing layout while keeping the interface clean.',
    'Ensuring full responsiveness across different screen sizes.',
    'Maintaining reusable and scalable component architecture.'
  ],
  tech: [
    'React.js',
    'Material UI',
    'JavaScript',
    'React Router',
    'CSS',
    'Responsive Design'
  ],
  stats: [
    'Responsive',
    'Material UI',
    'React'
  ],
  github: 'https://github.com/NesmaAbdel-fataha/codementor', 
  link: 'https://codementor-mu.vercel.app/',
  architecture:
    'A component-based React architecture using Material UI for consistent design, React Router for navigation, and reusable UI components for scalability.',
  timeline: '1 week',
  teamSize: '1 developer',
  futureImprovements:
    'Integrate a backend for mentor booking, authentication, blog management, dashboard, multilingual support, dark mode, and CMS-powered content management.'
},
{
  title: 'Etarat Business Website',

  image: etaratImg,

  gallery: [
    etaratImg,
   etaratHeroImg,
etaratFeaturesImg,
etaratHowItWorksImg,
etaratBenefitsImg,
etaratCTAImg,
  ],

  category: 'Frontend',

  slug: 'etarat',

  description:
    'A modern corporate website designed to showcase business services, company expertise, and completed projects while providing a professional and engaging user experience.',

  overview: 'Etarat is a one-product Arabic landing page for a portable smart tire inflator sold direct. It explains the product, how it works, its features and its benefits, and drives to an order call to action at a fixed price with free shipping and cash on delivery.',
  lessons: 'A single-product page is mostly persuasion, and that changes the work: there is no app behind it, so the effort went into the order path, the copy and the structure rather than into features, and the SEO and Open Graph tags are written by hand in the HTML. The lesson I would carry forward is to keep the copy out of the components. Right now the text sits inside the JSX, so changing a price means a deploy.',
  problem:
    'The company needed a modern online presence that effectively presents its services, builds credibility, and makes it easy for potential clients to learn about the business and get in touch.',

  solution:
    'I developed a responsive and visually appealing website with a clean layout, reusable components, and intuitive navigation to improve user engagement and clearly communicate the company’s value.',

  features: [
    'Modern landing page',
    'Responsive design',
    'Company overview section',
    'Services showcase',
    'Projects portfolio',
    'Call-to-action sections',
    'Contact form',
    'Smooth scrolling navigation',
    'Reusable React components',
    'Professional UI'
  ],

  responsibilities: [
    'Frontend development',
    'UI implementation',
    'Responsive design',
    'Component architecture',
    'Performance optimization',
    'Content organization'
  ],

  challenges: [
    'Creating a professional business identity through UI',
    'Maintaining consistency across all sections',
    'Optimizing the layout for different screen sizes'
  ],

  tech: [
    'React',
    'Vite',
    'Tailwind CSS',
    'JavaScript',
    'Responsive Design'
  ],

  stats: [
    'Fully Responsive',
    'Modern Design',
    'Fast Performance',
    'Reusable Components'
  ],

  github: 'https://github.com/NesmaAbdel-fataha/etarat',

  link: 'https://etarat.vercel.app/',

  architecture:
    'A scalable component-based React application with reusable UI sections, responsive layouts, and a clean architecture for easy maintenance and future expansion.',

  timeline: '1 week',

  teamSize: '1 developer',

  futureImprovements:
    'Add a CMS for content management, integrate multilingual support, improve SEO, implement project filtering, and add advanced animations and performance enhancements.'
}
];
