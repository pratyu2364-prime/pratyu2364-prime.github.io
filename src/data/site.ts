export interface WorkHighlight {
  title: string;
  detail: string;
}

export interface LinkEntry {
  label: string;
  url: string;
}

export const site = {
  name: 'Pratyush Upadhyay',
  tagline: 'Backend engineer',
  intro: 'Hi, I’m Pratyush. I’ve scaled distributed systems, and I like owning a problem from the first design decision through to production. I use AI agents to help me build, test, and review changes so I can ship faster and still trust what goes out. Outside of tech, I read about neuroscience, philosophy, metaphysics, and astronomy. I also play chess and competitive badminton, and on race weekends I’m usually watching F1.',
  education: 'IIIT Bangalore — Integrated M.Tech, Computer Science (2019–2024)',
  work: {
    company: 'Meesho',
    roles: [
      { title: 'Software Development Engineer — Backend', period: 'Jul 2024 – Aug 2026' },
      { title: 'SDE Intern', period: 'Jan 2024 – Jun 2024' },
    ],
    highlights: [
      {
        title: 'Zero-downtime Elasticsearch migration',
        detail:
          'Moved supplier search to a self-hosted Elasticsearch cluster without downtime. Dual writes and Kafka replay kept the index in sync during the move. Monthly costs fell from $5,087 to $2,600.',
      },
      {
        title: 'Autonomous coverage agent',
        detail:
          'Built a coverage agent that runs CI checks in parallel and an auditor that caught a bug in how the platform validated tests. Teams across Meesho adopted the tooling.',
      },
      {
        title: 'Concurrency-safe report framework',
        detail:
          'Built a framework for generating reports in the background. Version checks and retry-safe jobs kept downloads reliable when requests overlapped.',
      },
      {
        title: 'Config-driven ingestion framework',
        detail:
          'Built a scheduled pipeline that turned Presto data into Kafka events and wrote them to MongoDB. Teams could add sources through configuration, and retries avoided duplicate records.',
      },
    ] satisfies WorkHighlight[],
  },
  skills: [
    { group: 'Languages', items: ['Golang', 'Java', 'C++'] },
    {
      group: 'Backend',
      items: ['REST APIs', 'Microservices', 'Event-Driven Systems', 'Concurrency', 'Async Processing'],
    },
    { group: 'Messaging', items: ['Apache Kafka'] },
    { group: 'Datastores', items: ['MySQL', 'MongoDB', 'Elasticsearch', 'Redis'] },
    {
      group: 'AI & Agentic',
      items: ['Claude Code Skills', 'MCP Servers', 'Agentic Workflows', 'Autonomous Test & Coverage Agents'],
    },
    {
      group: 'Systems & Reliability',
      items: ['Autoscaling', 'Production Debugging', 'Incident RCA', 'Performance Optimization'],
    },
  ],
  contact: {
    email: 'pratyush.upadhyay2013@gmail.com',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pratyush-upadhyay-56a032179/' },
      { label: 'GitHub', url: 'https://github.com/pratyu2364' },
      { label: 'GitHub Prime', url: 'https://github.com/pratyu2364-prime' },
      { label: 'LeetCode', url: 'https://leetcode.com/user0468p/' },
    ] satisfies LinkEntry[],
    resume: '/resume.pdf',
  },
};
