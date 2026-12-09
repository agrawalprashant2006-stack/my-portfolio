export const personalInfo = {
  name: 'Prashant Agrawal',
  shortName: 'PA',
  profession:
    'B.Tech Computer Science Student | Aspiring Software Developer | Problem Solver',
  university: 'GLA University, Mathura, Uttar Pradesh',
  degree: 'Bachelor of Technology (B.Tech) in Computer Science',
  currentStatus: '2nd Year Student',
  expectedGraduation: '2029',
  firstYearCpi: '9.0',
  email: 'agrawalprashant2006@gmail.com',
  location: 'Mathura, Uttar Pradesh, India',
  resumeUrl: '/Prashant_Agrawal_Resume.pdf',
  photoUrl: '/images/myPhoto.jpg',
  heroDescription:
    'I love transforming ideas into real-world applications through programming, problem-solving, and continuous learning.',
  professionalIntro: [
    "Hi, I'm Prashant Agrawal, a Computer Science student passionate about software development, Data Structures and Algorithms, and building real-world applications.",
    'I enjoy solving challenging programming problems, exploring new technologies, and developing practical projects. I am continuously improving my technical skills and working towards becoming a skilled software engineer.',
  ],
  aboutParagraphs: [
    'I am Prashant Agrawal, a B.Tech Computer Science student at GLA University, Mathura.',
    'I have a strong interest in programming, Data Structures and Algorithms, problem-solving, and web development.',
    'I primarily work with Java for programming and DSA practice. Alongside problem-solving, I enjoy developing web applications using modern frontend and backend technologies.',
    'I believe in learning by building projects and consistently improving my technical abilities.',
    'My goal is to become a skilled software engineer and contribute to developing useful, scalable, and innovative software solutions.',
  ],
  typingRoles: [
    'Aspiring Software Developer',
    'Computer Science Student',
    'Java Programmer',
    'Problem Solver',
    'Full Stack Web Developer',
  ],
};

export const aboutHighlightCards = [
  {
    id: 'cpi',
    value: '9.0',
    label: 'First Year CPI',
    sublabel: 'Strong Academic Foundation',
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'problems',
    value: '200+',
    label: 'Coding Problems Solved',
    sublabel: 'Consistent LeetCode DSA Practice',
    accent: 'from-violet-500 to-purple-400',
  },
  {
    id: 'degree',
    value: '2nd Year',
    label: 'B.Tech CSE Student',
    sublabel: 'GLA University, Mathura',
    accent: 'from-indigo-500 to-blue-400',
  },
  {
    id: 'grad',
    value: '2029',
    label: 'Expected Graduation: 2029',
    sublabel: 'Bachelor of Technology (2025 – 2029)',
    accent: 'from-cyan-500 to-violet-400',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Problem Solving', href: '#problem-solving', id: 'problem-solving' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const socialProfiles = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@agrawalprashant2006-stack',
    url: 'https://github.com/agrawalprashant2006-stack',
    description:
      'Exploring development, building projects, and maintaining my coding repositories.',
    accent: 'from-slate-400 to-slate-200',
    glow: 'hover:shadow-[0_0_30px_rgba(148,163,184,0.2)] hover:border-slate-400/50',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Prashant Agrawal',
    url: 'https://www.linkedin.com/in/prashant-agrawal-b437553a1/',
    description:
      'Connecting with engineering professionals, recruiters, and sharing my learning journey.',
    accent: 'from-blue-500 to-sky-400',
    glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.28)] hover:border-blue-400/50',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'vcOHhUbeu4',
    url: 'https://leetcode.com/u/vcOHhUbeu4/',
    description:
      'Consistently practicing Data Structures and Algorithms and improving problem-solving skills through coding challenges.',
    accent: 'from-amber-400 to-orange-500',
    glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:border-amber-400/50',
  },
];

export const educationTimeline = [
  {
    id: 'btech',
    title: 'B.Tech – Computer Science and Engineering',
    institution: 'GLA University, Mathura',
    period: '2025 – 2029',
    metric: 'First Year CPI: 9.0',
    status: 'Currently Pursuing',
    isCurrent: true,
    details:
      'Building core engineering foundations across Data Structures, Algorithms, Object-Oriented Programming, Databases, Operating Systems, and Full-Stack Development.',
  },
  {
    id: 'class12',
    title: 'Class 12 (Senior Secondary)',
    institution: 'Pandit Deendayal Upadhyay Saraswati Vidya Mandir, Farah, Mathura',
    period: '2025',
    metric: 'Percentage: 72.4%',
    status: 'Completed',
    isCurrent: false,
    details: 'Completed higher secondary education with focus on Mathematics and Science.',
  },
  {
    id: 'class10',
    title: 'Class 10 (Secondary)',
    institution: 'Brij Dham Vidya Mandir, Sonkh, Mathura',
    period: '2023',
    metric: 'Percentage: 89.4%',
    status: 'Completed',
    isCurrent: false,
    details: 'Completed secondary education with strong academic performance.',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem solving & systems thinking',
    skills: [
      { name: 'Java', iconKey: 'java' },
      { name: 'C', iconKey: 'c' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend interfaces & full-stack server-side applications',
    skills: [
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'EJS', iconKey: 'ejs' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational & NoSQL data modeling and querying',
    skills: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Mongoose', iconKey: 'mongoose' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control & daily engineering environments',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'IntelliJ IDEA', iconKey: 'intellij' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'Computer Science Fundamentals',
    subtitle: 'Core CS principles driving scalable, efficient code',
    skills: [
      { name: 'Data Structures & Algorithms', iconKey: 'dsa' },
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
      { name: 'Problem Solving', iconKey: 'problemSolving' },
      { name: 'Database Management Systems', iconKey: 'dbms' },
      { name: 'Computer Networks', iconKey: 'networks' },
      { name: 'Operating Systems', iconKey: 'os' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Foundational cloud infrastructure & containerization concepts',
    skills: [
      { name: 'AWS Fundamentals', iconKey: 'aws' },
      { name: 'EC2', iconKey: 'ec2' },
      { name: 'S3', iconKey: 's3' },
      { name: 'IAM', iconKey: 'iam' },
      { name: 'Docker Fundamentals', iconKey: 'docker' },
      { name: 'Cloud Computing Concepts', iconKey: 'cloud' },
    ],
  },
];

export const problemSolvingData = {
  heading: 'Problem Solving & DSA Journey',
  problemsSolved: '200+',
  platform: 'LeetCode',
  primaryLanguage: 'Java',
  profileUrl: 'https://leetcode.com/u/vcOHhUbeu4/',
  highlights: [
    'Regular coding practice with focus on consistency and clean logic',
    'Focus on writing time- and space-optimized solutions',
    'Improving algorithmic thinking and logical reasoning',
  ],
  topics: [
    'Arrays',
    'Strings',
    'Linked Lists',
    'Recursion',
    'Sorting',
    'Searching',
    'Hashing',
    'Stack and Queue',
    'Trees',
    'Data Structures and Algorithms',
  ],
};

export const projectsData = [
  {
    id: 'wanderlust',
    title: 'WanderLust – Travel Listing Web Application',
    tag: 'Full-Stack Web App',
    description:
      'A full-stack travel listing web application where users can explore and manage travel destinations and property listings. Developed using modern web technologies with backend integration and database management.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'EJS',
      'Bootstrap',
    ],
    githubUrl: 'https://github.com/agrawalprashant2006-stack/MAJOR_PROJECT-WanderLust-',
    liveDemoUrl: null, // Replace with deployed URL once live
    screenshots: [
      {
        src: '/images/wanderlust-1.jpeg',
        caption: 'Landing Page & Category Exploration',
      },
      {
        src: '/images/wanderlust-2.jpeg',
        caption: 'Explore Stays Grid & Filtering',
      },
      {
        src: '/images/wanderlust-3.jpeg',
        caption: 'Host a New Stay Form & Live Preview',
      },
    ],
    previewType: 'screenshots',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    tag: 'Frontend & UI/UX',
    description:
      'A personal portfolio website showcasing my technical skills, education, projects, coding profiles, and development journey.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: null,
    liveDemoUrl: '#home',
    liveDemoLabel: 'Live Preview (Current Site)',
    previewType: 'portfolio-mockup',
  },
  {
    id: 'dsa-repo',
    title: 'DSA Practice Repository',
    tag: 'Java & Algorithms',
    description:
      'A collection of Data Structures and Algorithms implementations and programming practice problems using Java.',
    technologies: ['Java', 'Data Structures', 'Algorithms'],
    githubUrl: 'https://github.com/agrawalprashant2006-stack/Dsa',
    liveDemoUrl: null,
    previewType: 'code-mockup',
  },
];

export const achievementsData = [
  {
    id: 'aws-cloud-foundations',
    type: 'certification',
    badge: 'AWS Academy · 20 hrs',
    title: 'AWS Academy Graduate – Cloud Foundations',
    subtitle: 'Amazon Web Services · Issued Oct 21, 2026',
    description:
      'Earned the AWS Academy Cloud Foundations Training Badge upon completing 20 hours of foundational cloud computing, core AWS services, security, and architecture training.',
    isPlaceholder: false,
    certificateUrl: '/certificates/aws-cloud-foundations.pdf',
    certificateType: 'pdf',
    linkUrl: 'https://www.credly.com/go/8w2Cq5jh',
    linkLabel: 'Verify on Credly',
  },
  {
    id: 'nptel-ethics',
    type: 'certification',
    badge: 'NPTEL Elite · 87%',
    title: 'Ethics in Engineering Practice',
    subtitle: 'NPTEL · IIT Kharagpur (Aug–Oct 2026)',
    description:
      'Completed the 8-week NPTEL online certification course (funded by MoE, Govt. of India) with an Elite Silver-tier consolidated score of 87% (25/25 assignments, 61.5/75 exam).',
    isPlaceholder: false,
    certificateUrl: '/certificates/nptel-ethics-in-engineering-practice.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'docker-kubernetes',
    type: 'certification',
    badge: 'Certificate of Excellence',
    title: 'Introduction to Docker and Kubernetes',
    subtitle: 'thingQbator · Nasscom Foundation & Zikshaa',
    description:
      'Awarded Certificate of Excellence for completing the Introduction to Docker and Kubernetes course as part of the thingQbator program (Cisco CSR initiative).',
    isPlaceholder: false,
    certificateUrl: '/certificates/thingqbator-docker-kubernetes.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'gdg-openx',
    type: 'certification',
    badge: 'Participation',
    title: 'OpenX – Open Source Event',
    subtitle: 'Google Developer Groups On Campus · GLA University',
    description:
      'Certificate of Participation for actively participating in OpenX, an event by GDG On Campus GLA University focused on open source, collaboration, and tech community building.',
    isPlaceholder: false,
    certificateUrl: '/certificates/gdg-openx-participation.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'gemini-quizwar-2026',
    type: 'certification',
    badge: 'Participation · 2026',
    title: 'Gemini Quizwar 2026',
    subtitle: 'Devengers · Unstop (GLA University)',
    description:
      'Certificate of Participation for competing in Gemini Quizwar 2026 organised by Devengers on Unstop, representing GLA University (GLAU), Uttar Pradesh.',
    isPlaceholder: false,
    certificateUrl: '/certificates/gemini-quizwar-2026.jpg',
    certificateType: 'image',
  },
  {
    id: 'leetcode-200',
    type: 'achievement',
    badge: 'Problem Solving',
    title: '200+ LeetCode Problems Solved',
    subtitle: 'Primary Language: Java',
    description:
      'Consistently solving algorithmic challenges on LeetCode across core data structures to strengthen problem-solving speed and code efficiency.',
    isPlaceholder: false,
    linkUrl: 'https://leetcode.com/u/vcOHhUbeu4/',
    linkLabel: 'View LeetCode Profile',
  },
  {
    id: 'academic-cpi',
    type: 'academic',
    badge: 'Academic Excellence',
    title: 'First Year Academic Performance: 9.0 CPI',
    subtitle: 'GLA University, Mathura — B.Tech CSE',
    description:
      'Achieved a 9.0 CPI in the first year of B.Tech Computer Science and Engineering while actively building practical software projects and practicing DSA.',
    isPlaceholder: false,
  },
];
