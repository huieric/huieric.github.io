/**
 * Personal details — edit this file to make the site yours.
 * Every page reads from here, so this is the only file you need to touch
 * to update your name, bio, links, and projects.
 */
export const site = {
  name: 'Jinhui Zhu',
  tagline: 'Software Engineer at Tencent',
  bio: `Software engineer at Tencent, based in Shenzhen. I enjoy systems
programming — compilers, emulators, and operating systems — and lately
I've been building AI-assisted learning tools.`,
  location: 'Shenzhen, Guangdong, China',
  email: 'huieric2015@gmail.com',

  socials: [
    { label: 'GitHub', url: 'https://github.com/huieric' },
    { label: 'X / Twitter', url: 'https://x.com/huierichui' },
    // Add more links here, e.g.:
    // { label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
    // { label: 'Blog', url: 'https://yourblog.com' },
  ],

  skills: ['C++', 'C', 'Python', 'Java', 'JavaScript', 'Shell', 'Docker'],

  projects: [
    {
      title: 'toefl-miniapp',
      description:
        'TOEFL prep assistant — WeChat mini-program + web app covering reading, listening, speaking, and writing, with AI practice partner, adaptive study plans, and a mistake notebook.',
      url: 'https://github.com/huieric/toefl-miniapp',
      tags: ['JavaScript', 'WeChat Mini Program', 'AI'],
    },
    {
      title: 'ibga-docker',
      description: 'Interactive Brokers Gateway running in a headless Docker container.',
      url: 'https://github.com/huieric/ibga-docker',
      tags: ['Shell', 'Docker'],
    },
    {
      title: 'ics2018',
      description: 'x86 emulator built for the NJU Computer Systems Fundamentals course (PA).',
      url: 'https://github.com/huieric/ics2018',
      tags: ['C', 'Emulator', 'Systems'],
    },
    {
      title: 'HospitalRegistration',
      description: 'Hospital registration system — Java course project at HUST.',
      url: 'https://github.com/huieric/HospitalRegistration',
      tags: ['Java', 'GUI'],
    },
    {
      title: 'decaf-compiler',
      description: 'Compiler for the Decaf language, based on the Stanford CS143 lab.',
      url: 'https://github.com/huieric/decaf-compiler',
      tags: ['C++', 'Compiler'],
    },
    {
      title: 'OS-project',
      description: 'Linux system monitor and simulated file system — OS course design at HUST.',
      url: 'https://github.com/huieric/OS-project',
      tags: ['C', 'Linux', 'Operating Systems'],
    },
  ],
} as const;
