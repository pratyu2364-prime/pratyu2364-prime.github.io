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
  tagline: 'Backend engineer at Meesho',
  intro: 'Hi, I’m Pratyush. I like figuring out complex problems, especially how to keep distributed systems running smoothly as they grow.',
  interests: 'Lately I’ve been exploring human behaviour, neuroscience, advanced maths and economics. Away from the keyboard, I play chess and competitive badminton, and I watch F1.',
  education: 'IIIT Bangalore — Integrated M.Tech, Computer Science (2019–2024)',
  work: {
    company: 'Meesho',
    roles: [
      { title: 'Software Development Engineer — Backend', period: 'Jul 2024 – Present' },
      { title: 'SDE Intern', period: 'Jan 2024 – Jun 2024' },
    ],
    highlights: [
      {
        title: 'Zero-downtime Elasticsearch migration',
        detail:
          'Led migration of supplier-search off managed Elastic.co to a self-hosted stack — dual-write, snapshot/restore + reindexing, Kafka offset replay. ~49% cost cut ($5,087 → $2,600/mo).',
      },
      {
        title: 'Autonomous coverage agent',
        detail:
          'Authored Claude Code skills and agentic tooling adopted org-wide, including an autonomous coverage agent (parallel sub-agents driving CI via MCP) and an assertion auditor that surfaced a platform-level test-validation bug.',
      },
      {
        title: 'Concurrency-safe report framework',
        detail:
          'Architected async report generation with version-based optimistic locking, idempotent job orchestration, and conflict-aware retries for reliable downloads under concurrent access.',
      },
      {
        title: 'Config-driven ingestion framework',
        detail:
          'Generic cron ingestion: Presto sources → normalized Kafka events → idempotent MongoDB upserts. New data sources onboard with minimal code.',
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
