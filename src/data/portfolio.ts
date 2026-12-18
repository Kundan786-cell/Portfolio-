import {
  CertificationItem,
  JourneyStep,
  NavItem,
  ProjectCaseStudy,
  SkillCategory,
  SkillStage,
  SocialLink,
} from '../types/portfolio';

export const PROFILE = {
  brandName: 'KUNDAN KUMAR',
  name: 'Kundan Kumar',
  title: 'Aspiring Developer',
  location: 'India',
  email: 'kundankumarofficial20@gmail.com',
  githubProfileUrl: 'https://github.com/Kundan786-cell',
  heroHeadline: 'Building ideas into digital experiences.',
  heroIntro:
    "I'm Kundan Kumar — an aspiring developer exploring AI, software development and technology.",
  shortIntro:
    "I'm Kundan Kumar, an aspiring developer interested in Artificial Intelligence, Software Development, Programming and Cybersecurity. I enjoy exploring technology and building practical digital projects.",
  youtubeChannelName: 'The Indian Kundan',
  education: {
    level: 'Class 12',
    stream: 'Physics, Chemistry, Mathematics and Computer Science (PCM + CS)',
    summary:
      'Building a strong analytical and computing foundation through mathematics, physics, chemistry, and computer science coursework.',
  },
  careerInterests: [
    'Software Development',
    'Artificial Intelligence',
    'Technology',
    'Programming',
    'Cybersecurity and Ethical Hacking',
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    description:
      'Languages and foundational problem-solving practiced through academics and active Android project work.',
    skills: [
      {
        name: 'Kotlin',
        stage: SkillStage.UsedInProjects,
        context: 'Primary language used in the SmartStudy AI Android application.',
      },
      {
        name: 'Computer Science Fundamentals',
        stage: SkillStage.ConfidentlyPracticed,
        context: 'Core logic, structured thinking, and problem-solving through Class 12 PCM + CS.',
      },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    description: 'User interface construction for mobile applications and ongoing exploration.',
    skills: [
      {
        name: 'Jetpack Compose',
        stage: SkillStage.UsedInProjects,
        context: 'Declarative Android UI toolkit used while building SmartStudy AI.',
      },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend Development',
    description: 'Server-side architecture, APIs, and distributed systems.',
    skills: [],
    emptyNote:
      'No verified backend technologies are listed yet. Exploring foundational concepts as future projects require them.',
  },
  {
    id: 'ai-technology',
    index: '04',
    title: 'AI and Technology',
    description:
      'Applied exploration of intelligent systems focused on practical student and document workflows.',
    skills: [
      {
        name: 'AI-related development',
        stage: SkillStage.CurrentlyLearning,
        context: 'Exploring how AI can assist practical education and everyday workflows.',
      },
      {
        name: 'Document processing concepts',
        stage: SkillStage.CurrentlyLearning,
        context: 'Studied for structuring school notices in NoticeLens AI.',
      },
      {
        name: 'OCR concepts',
        stage: SkillStage.CurrentlyLearning,
        context: 'Understanding text extraction from notice documents for NoticeLens AI.',
      },
      {
        name: 'AI-assisted information extraction',
        stage: SkillStage.CurrentlyLearning,
        context: 'Conceptually identifying actions, deadlines, and requirements from notices.',
      },
    ],
  },
  {
    id: 'databases',
    index: '05',
    title: 'Databases',
    description: 'Local structured data storage for mobile applications.',
    skills: [
      {
        name: 'Room',
        stage: SkillStage.UsedInProjects,
        context: 'Android local persistence library used in SmartStudy AI.',
      },
    ],
  },
  {
    id: 'developer-tools',
    index: '06',
    title: 'Developer Tools',
    description: 'Workflow tools, version control, and build environments.',
    skills: [],
    emptyNote:
      'Verified tool listings will be added as workflows are documented publicly. Active profile hosted on GitHub.',
  },
  {
    id: 'cybersecurity',
    index: '07',
    title: 'Cybersecurity Learning',
    description:
      'Long-term learning interest focused on responsible, ethical, and defensive computing concepts.',
    skills: [
      {
        name: 'Cybersecurity & ethical hacking interest',
        stage: SkillStage.CurrentlyLearning,
        context: 'Exploring core security awareness and ethical principles as a future career path.',
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'smartstudy-ai',
    index: '01',
    title: 'SmartStudy AI',
    category: 'Education Technology',
    status: 'In Development',
    shortDescription:
      'An Android education application designed to help students organize and manage their studies.',
    overview:
      'SmartStudy AI is an Android education application being built to give students a structured, practical space for organizing and managing their academic studies.',
    problemStatement:
      'Students regularly juggle multiple subjects, schedules, and study materials across disconnected notebooks and apps, making consistent study organization difficult.',
    goals: [
      'Provide a clear, student-focused Android experience for organizing studies.',
      'Build a clean interface using modern declarative Android UI practices.',
      'Support reliable on-device storage so study information remains accessible locally.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Student study organization workflows designed for Android.',
      'Clean study-management interface built with Kotlin and Jetpack Compose.',
      'On-device data persistence structured with Room.',
    ],
    implementationNote:
      'SmartStudy AI is actively in development using Kotlin, Jetpack Compose, and Room. No individual feature is claimed as completed or publicly verified until source code or builds are published.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room'],
    contribution:
      'Independently conceiving, designing, and developing SmartStudy AI as a personal learning and practical software project.',
    screenshotNote:
      'Authentic device screenshots will be published here once milestone builds are ready. No mock or fabricated screenshots are shown.',
    repositoryNote:
      'An individual repository link will be added once the source repository is published. You can view the owner profile on GitHub in the meantime.',
  },
  {
    slug: 'noticelens-ai',
    index: '02',
    title: 'NoticeLens AI',
    category: 'Artificial Intelligence / Document Intelligence',
    status: 'Prototype / In Development',
    shortDescription:
      'An AI-based project designed to help students and parents understand school notices and identify important actions, deadlines and requirements.',
    overview:
      'NoticeLens AI is an AI-based prototype and development project focused on helping students and parents read through school notices more clearly and spot essential actions, deadlines, and requirements.',
    problemStatement:
      'School notices often contain dense paragraphs of administrative language where key dates, submission requirements, or action items can easily be overlooked by busy students and parents.',
    goals: [
      'Explore document processing workflows suited for typical school notices.',
      'Investigate OCR concepts to extract readable text from notice documents.',
      'Study AI-assisted information extraction to surface deadlines, actions, and requirements.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Document processing flow for reading typical school notices.',
      'OCR-based text extraction from notice documents.',
      'AI-assisted extraction highlighting important actions, deadlines, and requirements.',
    ],
    implementationNote:
      'This project is in the prototype and development stage. No production functionality is claimed as complete until verified prototype builds are published.',
    technologies: [
      'Document Processing',
      'OCR',
      'AI-assisted Information Extraction',
    ],
    technologiesNote:
      'These represent the confirmed technical concepts explored in this project rather than a finalized production stack.',
    contribution:
      'Leading concept exploration, problem framing, and early prototype development focused on making educational communication clearer.',
    screenshotNote:
      'Real prototype captures will be added when the interface and document workflow reach a demonstrable milestone.',
    repositoryNote:
      'A direct repository URL is not yet public. Updates and future releases will be shared via GitHub.',
  },
  {
    slug: 'school-project-maker',
    index: '03',
    title: 'School Project Maker',
    category: 'Education Technology',
    status: 'In Development',
    shortDescription:
      'A student-focused tool being developed to help students create school projects.',
    overview:
      'School Project Maker is a student-focused tool currently in development with the aim of helping students create school projects more effectively.',
    problemStatement:
      'Students often spend significant time figuring out how to structure and assemble school projects from scratch instead of focusing on understanding the subject matter.',
    goals: [
      'Create a straightforward, student-friendly tool dedicated to school project creation.',
      'Keep the experience practical and grounded in real student needs.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Student-focused guidance and creation workflows (detailed features still to be confirmed).',
    ],
    implementationNote:
      'School Project Maker is in development. Detailed features, implemented milestones, and technical stack have not yet been published.',
    technologies: [],
    technologiesNote:
      'The final technology stack has not yet been confirmed or published for this project.',
    contribution:
      'Initiating the project concept and guiding early development around practical student requirements.',
    screenshotNote:
      'Screenshots will be uploaded once genuine working screens are available.',
    repositoryNote:
      'Repository link will be added here if and when the project source is made public on GitHub.',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    index: '01',
    title: 'Learning Programming',
    focus: 'Foundations',
    summary:
      'Starting with core computing principles and programming fundamentals through Class 12 Computer Science and self-directed practice.',
  },
  {
    index: '02',
    title: 'Exploring Artificial Intelligence',
    focus: 'Exploration',
    summary:
      'Studying how AI concepts can solve everyday educational and informational problems in thoughtful, practical ways.',
  },
  {
    index: '03',
    title: 'Building SmartStudy AI',
    focus: 'Android Development',
    summary:
      'Putting Kotlin, Jetpack Compose, and Room into practice by building an Android app to help students organize and manage their studies.',
  },
  {
    index: '04',
    title: 'Working on NoticeLens AI',
    focus: 'Document Intelligence',
    summary:
      'Exploring OCR, document processing, and AI-assisted information extraction to help students and parents read school notices clearly.',
  },
  {
    index: '05',
    title: 'Developing School Project Maker',
    focus: 'Education Tools',
    summary:
      'Shaping a student-focused tool aimed at helping learners create school projects.',
  },
  {
    index: '06',
    title: 'Future Interest in Cybersecurity',
    focus: 'Long-Term Direction',
    summary:
      'Looking ahead to learning cybersecurity and ethical hacking responsibly to build safer, more trustworthy digital software.',
  },
];

export const CYBERSECURITY_PILLARS = [
  {
    index: '01',
    title: 'Learning Mindset',
    description:
      'Approaching cybersecurity and ethical hacking as a long-term discipline rooted in curiosity, fundamentals, and continuous study.',
  },
  {
    index: '02',
    title: 'Ethical & Legal Responsibility',
    description:
      'Respecting permission, privacy, and applicable laws at all times — learning exclusively through authorized, constructive, and educational environments.',
  },
  {
    index: '03',
    title: 'Building Safer Software',
    description:
      'Aiming to combine software development with security awareness so future projects protect user trust from the ground up.',
  },
];

// No verified certifications or achievements have been supplied yet.
export const CERTIFICATIONS: CertificationItem[] = [];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Kundan786-cell',
    url: 'https://github.com/Kundan786-cell',
    description: 'Profile for code repositories and future project releases.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'kundan-kumar-tech',
    url: 'https://www.linkedin.com/in/kundan-kumar-tech',
    description: 'Professional networking and learning updates.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'The Indian Kundan',
    url: 'https://youtube.com/@theindiankundan5565',
    description: 'YouTube channel creating content as The Indian Kundan.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@kunarnz786',
    url: 'https://www.instagram.com/kunarnz786/',
    description: 'Personal updates and creative technology posts.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Kundan Kumar',
    url: 'https://www.facebook.com/share/1CXmpU3yp2/',
    description: 'Social profile for connecting and community updates.',
  },
];
