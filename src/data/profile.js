import softwareDevelopmentCertificateImg from '../assets/certificate1.PNG';
import frontendWebDevelopmentCertificateImg from '../assets/certificate2.PNG';

export const profileData = {
  hero: {
    downloadCvUrl: {
      direct:
        'https://drive.google.com/uc?export=download&id=1W-8Cyl1tfMWJILNI7zWBFSpTd_g7myvD',
      view:
        'https://drive.google.com/file/d/1W-8Cyl1tfMWJILNI7zWBFSpTd_g7myvD/view?usp=drive_link',
    },
    coreStack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI APIs', 'REST APIs'],
  },

  about: {
    intro:
      'I am a MERN stack developer with a strong foundation in frontend architecture, backend systems, and AI-enabled product experiences. My work sits at the intersection of clean UX, scalable engineering, and practical problem solving.',
    story:
      'I combine a background in educational technology with hands-on product development to build interfaces and services that feel polished, reliable, and measurable. I enjoy turning complex requirements into intuitive digital experiences.',
    badges: ['Bachelor of Education – Educational Technology', 'ITI Graduate', 'MERN Stack Developer', 'AI Product Builder'],
    highlights: [
      {
        title: 'Education',
        body: 'Bachelor of Education – Educational Technology',
      },
      {
        title: 'Training',
        body: 'ITI Graduate with a strong software engineering foundation',
      },
      {
        title: 'Focus',
        body: 'Frontend, backend, and AI-integrated product development',
      },
      {
        title: 'Approach',
        body: 'Designing systems that are maintainable, secure, and user-centric',
      },
    ],
  },

  skills: {
    categories: [
      {
        name: 'Frontend',
        items: [
          { name: 'React', proficiency: 'Advanced' },
          { name: 'JavaScript', proficiency: 'Advanced' },
          { name: 'TypeScript', proficiency: 'Intermediate' },
          { name: 'Redux', proficiency: 'Intermediate' },
          { name: 'Tailwind CSS', proficiency: 'Advanced' },
          { name: 'Bootstrap', proficiency: 'Intermediate' },
          { name: 'HTML', proficiency: 'Advanced' },
          { name: 'CSS', proficiency: 'Advanced' },
        ],
      },
      {
        name: 'Backend',
        items: [
          { name: 'Node.js', proficiency: 'Advanced' },
          { name: 'Express.js', proficiency: 'Advanced' },
          { name: 'MongoDB', proficiency: 'Advanced' },
          { name: 'Mongoose', proficiency: 'Advanced' },
          { name: 'REST APIs', proficiency: 'Advanced' },
          { name: 'JWT', proficiency: 'Advanced' },
          { name: 'Authentication', proficiency: 'Advanced' },
        ],
      },
      {
        name: 'AI & Tools',
        items: [
          { name: 'OpenAI API', proficiency: 'Advanced' },
          { name: 'AI Agents', proficiency: 'Intermediate' },
          { name: 'RAG', proficiency: 'Intermediate' },
          { name: 'Localization', proficiency: 'Advanced' },
          { name: 'Git', proficiency: 'Advanced' },
          { name: 'GitHub', proficiency: 'Advanced' },
          { name: 'Postman', proficiency: 'Advanced' },
          { name: 'Vercel', proficiency: 'Advanced' },
          { name: 'Render', proficiency: 'Intermediate' },
          { name: 'Figma', proficiency: 'Intermediate' },
        ],
      },
    ],
  },

  experience: {
    items: [
      {
        title: 'Education',
        period: '2019 – 2022',
        description: 'Bachelor of Education – Educational Technology, building a strong user-centered approach to technology and learning.',
      },
      {
        title: 'ITI Graduate',
        period: '2025 – 2026',
        description: 'Completed intensive training in modern web development, full-stack workflows, and product-level implementation.',
      },
      {
        title: 'MERN Stack Developer',
        period: '2024 – Present',
        description: 'Developing full-stack applications with a focus on scalable architecture, authentication, AI features, and polished UI.',
      },
      {
        title: 'Current Learning',
        period: 'Ongoing',
        description: 'Deepening my knowledge in advanced AI product development, modern deployment patterns, and engineering collaboration.',
      },
    ],
  },

  certificates: [
    {
      title: ' Full-stack web & Generative AI Develpment using Mearn Track',
      issuer: 'Information Technology Institute',
      date: 'May 30, 2026',
      // image: softwareDevelopmentCertificateImg,
      alt: 'Full-stack web & Generative AI Develpment using Mearn Track certificate from the Information Technology Institute, awarded to Nesma Abd Elfatah Amer Abdelmajeed in May 2026',
    },
     {
      title: 'Software Development Fundamentals Track',
      issuer: 'Information Technology Institute',
      date: 'March 27, 2025',
      image: softwareDevelopmentCertificateImg,
      alt: 'Software Development Fundamentals Track certificate from the Information Technology Institute, awarded to Nesma Abd Elfatah Amer Abdelmajeed in March 2025',
    },
    {
      title: 'Front-end Web Development Diploma',
      issuer: 'Software Engineering Future (SEF)',
      date: 'October 1, 2024',
      image: frontendWebDevelopmentCertificateImg,
      alt: 'Front-end Web Development Diploma certificate from Software Engineering Future, awarded to Nesma Abd Elfatah Amer Abdelmajeed in October 2024',
    },
  ],

  services: [
    { title: 'Frontend Development', description: 'Responsive, accessible interfaces with React and modern design systems.' },
    { title: 'Backend Development', description: 'Secure APIs, authentication flows, and scalable server-side architecture.' },
    { title: 'REST API Development', description: 'Clean, documented interfaces for web and mobile products.' },
    { title: 'AI Integration', description: 'Practical AI features such as assistants, recommendations, and smart workflows.' },
    { title: 'Responsive Web Design', description: 'Polished experiences that work beautifully across devices.' },
  ],

  contact: {
    email: 'nesma1amer@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nesma-abd-elftah-933a092a5/',
    github: 'https://github.com/NesmaAbdel-fataha',
  },
};

