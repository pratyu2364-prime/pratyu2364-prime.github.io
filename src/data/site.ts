export interface LinkEntry {
  label: string;
  url: string;
}

export const site = {
  name: 'Pratyush Upadhyay',
  tagline: 'My Portfolio',
  intro: 'Hi, I’m Pratyush. I like figuring out what happens when a system outgrows its original design. At Meesho, I moved the inventory service to a new Elasticsearch cluster and cut its monthly infrastructure cost nearly in half. These days I use AI agents to build, test, and review software faster, and I own what ships. Outside of tech, I read about neuroscience, philosophy, metaphysics, and astronomy. I play chess and competitive badminton, and race weekends usually revolve around F1.',
  education: { institute: 'IIIT Bangalore', degree: 'Integrated M.Tech, Computer Science', years: '2019–2024', cgpa: '3.42/4' },
  work: {
    company: 'Meesho',
    roles: [
      { title: 'Software Development Engineer — Backend', period: 'Jul 2024 – Aug 2026' },
      { title: 'SDE Intern', period: 'Jan 2024 – Jun 2024' },
    ],
    projects: [
  {
    "area": "Fulfilment and parcel tracking",
    "items": [
      {
        "title": "Flagging parcels for early weight measurement",
        "summary": "New products could ship before a reliable measured weight reached pricing. I built the backend flow that put a weight-check badge on selected Valmo shipping labels.",
        "detail": "A daily job published product flags. At shipment creation, the shipping service looked them up in batches. I carried the result through the order service into the PDF and persisted it for label reprints. If a lookup failed, the shipment could still proceed. The initial pilot covered one hub and about ten sellers."
      },
      {
        "title": "Retrieving parcel photos for disputes",
        "summary": "When an operations team needed proof of a parcel scan, it needed to retrieve the right image for that parcel. I built the request-driven path between the sorter and the image service.",
        "detail": "The worker matched incoming scans to image requests and sent selected images for upload. I added the retrieval API so downstream teams could fetch the proof. Selecting images on request limited the amount of scan imagery that needed to be retained."
      },
      {
        "title": "Moving carrier scan images off a retiring service",
        "summary": "I migrated the third-party carrier proof-image flow to a shared uploader. By May 2026, the new path handled all traffic for that flow.",
        "detail": "Retries could upload the same scan twice, and simultaneous scans could generate the same filename. I filtered duplicates at ingestion and added explicit filenames. Before cutover, we checked that web, Android and operations tools could still view and download the images."
      },
      {
        "title": "Measuring same-seller parcel consolidation",
        "summary": "I added tracking that distinguished orders consolidated at a packaging centre from orders grouped through other routes.",
        "detail": "I validated the new shipment status against eligible orders and investigated parcels held during rollout. This gave the consolidation team a way to measure its routing change. I also worked on separating pincode serviceability checks from the order-grouping path."
      }
    ]
  },
  {
    "area": "Inventory and warehouse operations",
    "items": [
      {
        "title": "Moving the inventory service to a new Elasticsearch cluster",
        "summary": "I migrated the inventory service away from a direct Elasticsearch connection. Monthly infrastructure cost fell from $5,087 to $2,600, roughly 49%.",
        "detail": "The first cutover surfaced problems under load. I reverted the change, corrected the configuration and reapplied it in stages. Once reads and writes went through the new search layer, I removed the old connection."
      },
      {
        "title": "Reports that suppliers could download again safely",
        "summary": "I built background generation for orders, returns and inventory reports. A supplier could retry a download while a large query was still running.",
        "detail": "Version checks kept overlapping jobs from publishing inconsistent results. A scheduled ingestion pipeline moved query results through Kafka into MongoDB for interactive reads. The warehouse tab recorded around 10,000 daily visits, and the reporting feature handled over 100 downloads a week."
      },
      {
        "title": "Removing a bottleneck in bulk order processing",
        "summary": "I lifted the 5,000-order processing limit that interrupted warehouse workflows for high-volume suppliers.",
        "detail": "I added instrumentation for parallel label processing and order-status edits, then fixed a reporting gap that hid errors from the operations dashboard. I also corrected a multi-identifier lookup that could omit the first requested suborder."
      },
      {
        "title": "Moving warehouse consumers from RabbitMQ to Kafka",
        "summary": "I migrated product creation, inventory updates and pricing events onto the shared Kafka messaging platform.",
        "detail": "I moved producers first, checked delivery and then switched consumers. Retry handling, dead-letter queues and common metrics gave operators a consistent way to find and recover failed messages."
      }
    ]
  },
  {
    "area": "Production reliability and developer tools",
    "items": [
      {
        "title": "Finding tests that passed without checking their assertions",
        "summary": "I built a validator after discovering that the service-test runner silently ignored unrecognised assertion keys. A green run could therefore hide a check that never executed.",
        "detail": "I published the validator and a CI setup plugin to the internal marketplace. In a separate warehouse-service effort, an automated test loop raised Sonar line coverage from 63.06% to 80.05% over nine iterations."
      },
      {
        "title": "Tracing a supplier counter that kept drifting",
        "summary": "I investigated a Redis counter that tracked in-flight label downloads per supplier. Some failed suborders never released their share of the count.",
        "detail": "I instrumented increments and decrements, then traced two independent defects. One path dropped duplicate suborders during grouping. Another calculated failures before it had the full set of requested identifiers. Both fixes merged."
      },
      {
        "title": "Keeping manifest downloads from starving order requests",
        "summary": "I isolated bursty manifest downloads in a dedicated thread pool so they could no longer consume the same worker capacity as lighter order operations.",
        "detail": "I added partition-level lag alerts for order acceptance and manifestation, and shard-level Redis alerts. Those signals exposed individual hot spots that looked healthy when averaged across the service."
      },
      {
        "title": "Reducing dependencies on the fulfilment monolith",
        "summary": "I moved order and timeline reads away from the legacy Supply API. Two high-volume callers could query the search-backed path directly.",
        "detail": "For timeline assembly, I helped move admin-panel reads behind a consolidated API using the canonical suborder number. A direct tracking path remained available for callers that only needed tracking data."
      }
    ]
  }
],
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
