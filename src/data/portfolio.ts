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
    slug: 'smartstudy-ai-android',
    index: '01',
    title: 'SmartStudy AI — Android App',
    category: 'Education Technology · Android',
    status: 'In Development',
    shortDescription:
      'A native Android education application intended to help students organize and manage their academic work.',
    overview:
      'SmartStudy AI — Android App is a dedicated mobile implementation focused on bringing academic organization and study management to Android devices. It is developed and tracked separately from the SmartStudy AI Website.',
    problemStatement:
      'Students regularly balance multiple subjects, coursework notes, schedules, and revision tasks across separate notebooks and disconnected apps. Without a single structured mobile space to organize study work, keeping track of priorities becomes unnecessarily stressful.',
    goals: [
      'Provide a clear, distraction-free Android experience tailored for organizing academic work.',
      'Practice building structured, modern Android interfaces using Jetpack Compose.',
      'Support reliable local on-device storage with Room so study records remain accessible offline.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Structured study and subject organization flows tailored to Android users.',
      'Accessible mobile interface built with Kotlin and Jetpack Compose.',
      'Local data persistence backed by Room for dependable on-device access.',
    ],
    implementationNote:
      'This entry covers only the Android implementation of SmartStudy AI. Completed features are not claimed as publicly verified until source code or builds are published.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room'],
    technologiesLabel: 'Technologies Used',
    technologiesNote:
      'Verified technology context for the SmartStudy AI Android application only.',
    contribution:
      'Independently shaping the Android project concept, defining student-focused goals, and practicing native Android development using Kotlin, Jetpack Compose, and Room.',
    challengesAndLearning: [
      'Translating broad student study needs into a focused, realistic mobile scope that stays practical to build incrementally.',
      'Learning how declarative UI state in Jetpack Compose interacts cleanly with local persistence concepts in Room.',
      'Balancing ambitious education-technology ideas against honest, step-by-step development progress.',
    ],
    futureDirection: [
      'Document verified Android milestones as builds stabilize.',
      'Share the public GitHub repository once code is ready for review.',
      'Evaluate thoughtful study-assistance capabilities after core offline organization works reliably.',
    ],
    statusDescription:
      'Actively in development as a separate Android application using Kotlin, Jetpack Compose, and Room. Actual Android builds and visual captures will be shared once verified milestones are ready.',
    repositoryNote:
      'An individual repository link for the Android app will be added once published. You can view the owner profile on GitHub in the meantime.',
  },
  {
    slug: 'smartstudy-ai-website',
    index: '02',
    title: 'SmartStudy AI — Website',
    category: 'Education Technology · Web',
    status: 'In Development',
    shortDescription:
      'A separate web implementation for SmartStudy AI intended to bring student study support to web browsers.',
    overview:
      'SmartStudy AI — Website is a separate web-based implementation developed independently from the SmartStudy AI Android App. It maintains its own scope, roadmap, and development status rather than sharing the Android stack or claiming feature parity.',
    problemStatement:
      'Students often work across desktops, laptops, and shared devices where a browser-accessible study experience may be more convenient than a mobile-only application.',
    goals: [
      'Explore a dedicated, clean web presence and workflow for SmartStudy AI independent of the Android app.',
      'Keep the website scope practical, accessible, and honest about what is built versus planned.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Browser-accessible study support workflows scoped specifically for web use (detailed features still being defined).',
    ],
    implementationNote:
      'This entry covers only the SmartStudy AI website. It is intentionally separated from the Android app, with no assumed feature parity or shared technology stack claimed here.',
    technologies: [],
    technologiesLabel: 'Technologies Used',
    technologiesNote:
      'A confirmed web technology stack has not yet been published for this separate implementation.',
    contribution:
      'Defining the separate web direction for SmartStudy AI and planning how a browser experience should stay focused on student clarity.',
    challengesAndLearning: [
      'Keeping the web implementation clearly decoupled from Android-specific assumptions and roadmaps.',
      'Avoiding over-scoping early web functionality before validating what students genuinely need in a browser.',
    ],
    futureDirection: [
      'Confirm and document the web stack and initial feature scope once development milestones are validated.',
      'Publish genuine web builds and a dedicated repository link when available.',
    ],
    statusDescription:
      'In development as a separate web implementation distinct from the SmartStudy AI Android App. Verified details, technical stack, and visual previews will be added as work progresses.',
    repositoryNote:
      'A dedicated repository link for the website will be added once published on GitHub.',
  },
  {
    slug: 'mystudy-360',
    index: '03',
    title: 'MyStudy 360',
    category: 'Education Technology · Independent Project',
    status: 'In Development',
    shortDescription:
      'An independent student-focused education project being developed separately from SmartStudy AI.',
    overview:
      'MyStudy 360 is an entirely separate project with its own identity, purpose, and roadmap. It is not merged with SmartStudy AI (Android or Website) and does not share claimed features, code, or technology stacks with either project.',
    problemStatement:
      'Students continue to face fragmented study tools and varied academic workflows. MyStudy 360 is being explored as an independent concept focused on supporting student needs directly.',
    goals: [
      'Keep MyStudy 360 scoped clearly as its own independent education project.',
      'Define a realistic, verifiable feature roadmap grounded in practical student workflows.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Independent student-focused capabilities (specific feature list and roadmap are still being defined during development).',
    ],
    implementationNote:
      'MyStudy 360 is in development as a standalone project. No completed features, technology stack, completion dates, or user statistics are claimed until publicly verified.',
    technologies: [],
    technologiesLabel: 'Technologies Used',
    technologiesNote:
      'The technology stack for MyStudy 360 has not yet been confirmed or published.',
    contribution:
      'Initiating and managing MyStudy 360 as an independent project concept separate from other portfolio entries.',
    challengesAndLearning: [
      'Establishing clear boundaries between MyStudy 360 and unrelated education projects so each maintains an honest identity.',
      'Focusing on early concept clarity before committing to unverified tooling or feature claims.',
    ],
    futureDirection: [
      'Publish confirmed goals, verified feature scope, and technology choices once early development reaches a concrete milestone.',
      'Add a dedicated repository link and authentic project captures when available.',
    ],
    statusDescription:
      'In development as an independent project separate from SmartStudy AI. Core scope and implementation details are still taking shape, with verified updates to be added later.',
    repositoryNote:
      'No public repository link has been published for MyStudy 360 yet. Updates will be linked via GitHub once available.',
  },
  {
    slug: 'noticelens-ai',
    index: '04',
    title: 'NoticeLens AI',
    category: 'AI · Document Intelligence',
    status: 'Prototype / In Development',
    shortDescription:
      'An AI-assisted notice understanding concept designed to help students and parents understand school notices and identify important actions.',
    overview:
      'NoticeLens AI is an AI-assisted document intelligence concept exploring how school notices can be made easier to read and act on—helping both students and parents quickly recognize key information without missing important instructions.',
    problemStatement:
      'School notices are frequently distributed as dense documents, PDFs, or photographed pages written in formal administrative language. Students and parents—especially busy families or readers navigating unfamiliar languages—can easily overlook critical deadlines, required documents, or action steps.',
    goals: [
      'Make school notices clearer and faster to interpret for both students and parents.',
      'Explore reliable document understanding and text extraction concepts before committing to final implementation claims.',
      'Keep accessibility and multilingual comprehension central to the project direction.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Document understanding workflows structured around real-world school notice formats.',
      'OCR and text extraction from notice documents or images.',
      'Identification of important actions that students or parents need to take.',
      'Extraction of key deadlines and required-document checklists.',
    ],
    experimentalFeatures: [
      'Multilingual accessibility concepts to help families read and understand notices in preferred languages.',
      'AI-assisted summarization experiments evaluated carefully against accuracy and clarity.',
    ],
    implementationNote:
      'NoticeLens AI is in the prototype and development stage. None of the planned or experimental capabilities are claimed as completed or production-ready until working prototypes are publicly verified.',
    technologies: [],
    technologiesLabel: 'Technologies Used',
    technologiesNote:
      'A finalized production technology stack has not yet been confirmed or published. Current focus is on core concepts: document understanding, OCR and text extraction, and AI-assisted information extraction.',
    contribution:
      'Originating the problem framing, outlining the student-and-parent notice comprehension workflow, and studying how document intelligence concepts apply to everyday school communication.',
    challengesAndLearning: [
      'Understanding the gap between raw OCR text extraction and accurate, context-aware identification of real deadlines and obligations.',
      'Recognizing that automated notice interpretation requires careful verification so families are not misled by missed or misread details.',
      'Planning multilingual accessibility thoughtfully rather than treating translation as an afterthought.',
    ],
    futureDirection: [
      'Confirm and document the prototype stack once early technical experiments are complete.',
      'Build and share a demonstrable workflow tested on representative sample notices (without exposing private school records).',
      'Publish verified progress notes honestly as each capability moves beyond experimentation.',
    ],
    statusDescription:
      'Currently in the prototype and early development stage. Exploration focuses on document understanding, OCR concepts, action and deadline identification, and multilingual accessibility without claiming completed production features.',
    repositoryNote:
      'A direct repository URL is not yet public. Updates and future releases will be shared via GitHub.',
  },
  {
    slug: 'school-project-maker',
    index: '05',
    title: 'School Project Maker',
    category: 'Education · Student Productivity',
    status: 'In Development',
    shortDescription:
      'A student-focused project intended to help students create school projects.',
    overview:
      'School Project Maker is an early-stage education and student productivity project focused on helping students plan and create school projects more smoothly.',
    problemStatement:
      'Students often lose valuable study time trying to figure out how to organize, structure, and assemble school projects from scratch rather than spending their energy understanding the underlying topic.',
    goals: [
      'Support students with a practical, approachable workflow for creating school projects.',
      'Keep the project direction firmly rooted in real student needs rather than unnecessary complexity.',
    ],
    implementedFeatures: [],
    plannedFeatures: [
      'Student-focused project creation workflows (specific feature scope is still being defined during development).',
    ],
    implementationNote:
      'School Project Maker is in development. No completed features, user metrics, technology stack, or public repository details are claimed here beyond the confirmed purpose of the project.',
    technologies: [],
    technologiesLabel: 'Technologies Used',
    technologiesNote:
      'The technology stack has not yet been confirmed or published for this project.',
    contribution:
      'Initiating the project concept and defining its core student-productivity purpose during early development.',
    challengesAndLearning: [
      'Narrowing a broad student productivity goal into clear, manageable milestones before locking down tooling choices.',
      'Learning to document early-stage software honestly without overstating unbuilt capabilities.',
    ],
    futureDirection: [
      'Finalize and publish the initial feature scope and chosen technology stack once early prototyping validates the workflow.',
      'Share genuine progress updates and a repository link when working builds are ready.',
    ],
    statusDescription:
      'In early development with a focus on practical student project creation. Specific features, technical stack, and verified build captures will be documented once confirmed.',
    repositoryNote:
      'A repository link will be added here if and when the project source is made public on GitHub.',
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
    title: 'Building SmartStudy AI (Android & Website)',
    focus: 'Education Technology',
    summary:
      'Developing SmartStudy AI as separate Android (Kotlin, Jetpack Compose, Room) and web implementations to help students manage academic work.',
  },
  {
    index: '04',
    title: 'Developing MyStudy 360',
    focus: 'Independent Project',
    summary:
      'Working independently on MyStudy 360 as a distinct education project with its own scope and development path.',
  },
  {
    index: '05',
    title: 'Working on NoticeLens AI',
    focus: 'Document Intelligence',
    summary:
      'Exploring OCR, document processing, and AI-assisted information extraction to help students and parents read school notices clearly.',
  },
  {
    index: '06',
    title: 'Developing School Project Maker',
    focus: 'Student Productivity',
    summary:
      'Shaping a student-focused project aimed at helping learners create school projects.',
  },
  {
    index: '07',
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
