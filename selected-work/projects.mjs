export const selectedWorkGridProps = {
  items: [
    {
      id: 'course-helper',
      title: 'Course Helper',
      summary: 'Turns course syllabi into structured schedules that students can add to their calendars.',
      highlight: 'Processes 1,000+ uploads daily, validating dates before calendar export.',
      stack: ['PostgreSQL', 'Redis', 'AWS', 'ETL'],
      image: '/media/projects/selected/course-helper-mark.svg',
      url: 'https://www.course-helper.com/',
      action: 'Visit site'
    },
    {
      id: 'noted',
      title: 'Noted',
      summary: 'Combines live audio and screen context into notes and cross-session Q&A.',
      highlight: 'The open-source workspace has earned 150+ GitHub stars and more than 15 forks.',
      stack: ['Node.js', 'WebSockets', 'Deepgram', 'Gemini'],
      url: 'https://github.com/Bingxi-Jiang/Noted'
    },
    {
      id: 'wayframe',
      title: 'Wayframe',
      summary: 'Builds browser-playable travel animations from driving routes and waypoints.',
      highlight: 'Animates along road geometry using distance-based interpolation.',
      stack: ['Next.js', 'TypeScript', 'Google Maps'],
      image: '/media/projects/selected/wayframe.webp',
      alt: 'Sample route from San Francisco’s Ferry Building to Ocean Beach via the Golden Gate Bridge',
      url: 'https://github.com/Bingxi-Jiang/Wayframe'
    },
    {
      id: 'leetlab',
      title: 'LeetLab',
      summary: 'An offline coding workspace with a local judge and an AI assistant.',
      highlight: 'Cross-validated 23,207 Python and C++ test cases across 100 problems.',
      stack: ['Python', 'C++', 'CodeMirror', 'Qwen2.5-Coder'],
      url: 'https://github.com/Bingxi-Jiang/LeetLab'
    },
    {
      id: 'x-agent',
      title: 'X Agent',
      summary: 'A local writing assistant that drafts replies for review and learns from edits.',
      highlight: 'Compares two model providers and saves voice revisions you can restore.',
      stack: ['Next.js', 'SQLite', 'OpenAI', 'Claude'],
      url: 'https://github.com/Bingxi-Jiang/x-agent'
    },
    {
      id: 'crutch',
      title: 'Smart Anti-Fall Crutch',
      summary: 'An assistive hardware prototype that monitors tilt and deploys support legs.',
      highlight: 'Integrated motion sensing, motor control, and GPS/GSM alerts.',
      stack: ['Arduino', 'MPU6050', 'GPS/GSM', 'CAD'],
      image: '/media/projects/selected/anti-fall-crutch-render.png',
      alt: 'Three-quarter CAD view of the crutch’s deployable support legs and brass lead screw',
      prototypePhoto: '/media/projects/selected/anti-fall-crutch-prototype.jpg',
      url: 'https://github.com/Bingxi-Jiang/Smart-Anti-Fall-Crunch'
    }
  ]
};
