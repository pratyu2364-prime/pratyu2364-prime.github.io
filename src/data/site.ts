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
  tagline: 'My Portfolio',
  intro: 'Hi, I’m Pratyush. I like figuring out what happens when a system outgrows its original design. At Meesho, I moved the cataloguing service to a new Elasticsearch cluster without downtime and cut its monthly infrastructure cost nearly in half. These days I use AI agents to build, test, and review software faster, and I own what ships. Outside of tech, I read about neuroscience, philosophy, metaphysics, and astronomy. I play chess and competitive badminton, and race weekends usually revolve around F1.',
  education: { institute: 'IIIT Bangalore', degree: 'Integrated M.Tech, Computer Science', years: '2019–2024', cgpa: '3.42/4' },
  work: {
    company: 'Meesho',
    roles: [
      { title: 'Software Development Engineer — Backend', period: 'Jul 2024 – Aug 2026' },
      { title: 'SDE Intern', period: 'Jan 2024 – Jun 2024' },
    ],
    highlights: [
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
