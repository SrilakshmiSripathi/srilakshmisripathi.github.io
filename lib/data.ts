export interface CertificationLike {
  name: string;
  year: string;
  issuedBy?: string;
  issuedOn?: string;
  expiresOn?: string;
  verificationUrl?: string;
  verificationLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  credentialId?: string;
  hostedLink?: string;
  githubRepo?: string;
  githubRepoLabel?: string;
  description?: string;
  skills?: string[];
}

export const profile = {
  name: "Srilakshmi Sripathi",
  title: "Associate Research Engineer",
  tagline:
    "Associate Research Engineer at Indeed · Software Test Engineer at Ford · Graduate Research Assistant (Data Engineer) at Oakland University — now unifying the three into AI infrastructure & platform engineering.",
  location: "Indianapolis, IN",
  blog: "https://hashnode.com/@SrilakshmiSripathi",
  email: "hello@srilakshmi.dev",
  github: "https://github.com/SrilakshmiSripathi",
  website: "https://srilakshmi.dev",
  linkedin: "https://www.linkedin.com/in/srilakshmisripathi/",
};

export const summary = [
  "Indeed (Feb 2022 – Apr 2023) — Associate Research Engineer(Full Stack): React/TypeScript/GraphQL tooling · 100+ Jest tests · PagerDuty triage · AWS/Contentful production deployments.",
  "Ford Motor Company (Sep 2020 – Feb 2022) — Software Test Engineer: 500+ SYNC-module tests in 30 days · predictive log analytics (Hive/Power BI) for MTTD reduction.",
  "Oakland University (Feb 2019 – Sep 2020) — Graduate Research Assistant (Data Engineer) (Master's thesis): 1 TB XML → CSV batch ETL, ~400K Big Data/Concurrency Q&A · Senti4SD sentiment analysis · Kendall bivariant correlation · GCP BigQuery.",
];

export const provenSkills = [
  {
    group: "Software Engineering (production)",
    items: ["React", "TypeScript", "Node.js", "GraphQL", "Python", "SQL", "Jest", "CI/CD", "Git"],
  },
  {
    group: "Cloud & Deployment (production)",
    items: ["AWS (S3, Lambda, CloudWatch)", "Contentful CMS", "Deployment workflows"],
  },
  {
    group: "Data & Analysis (production)",
    items: ["Python / Jupyter", "Hadoop / Hive", "Power BI", "DataRobot", "GCP BigQuery"],
  },
  {
    group: "Reliability & QA (production)",
    items: ["PagerDuty triage", "Root-cause analysis", "CI/CD validation", "Testing & validation"],
  },
];

export const upskillingSkills = [
  {
    group: "AI Infrastructure (in progress)",
    items: ["PyTorch", "Distributed training", "NCCL", "GPU/HPC"],
    evidence: "In progress: PyTorch / distributed training on HelixScale",
  },
  {
    group: "Kubernetes / Platform (in progress)",
    items: ["Kubernetes (kubeadm, K3s)", "Helm", "GPU node scheduling", "Prometheus/Grafana", "Terraform / Ansible"],
    evidence: "CKA certification in progress",
  },
  {
    group: "Hybrid HPC / MLOps (in progress)",
    items: ["SLURM", "Apptainer", "NVIDIA OpenFold3 / BioNeMo", "Weaviate", "FastAPI"],
    evidence: "In progress: HelixScale hybrid HPC + cloud project (protein structure prediction)",
  },
];

export const experience = [
  {
    role: "Associate Research Engineer(Full Stack)",
    company: "Indeed",
    url: "https://indeed.com",
    period: "Feb 2022 – Apr 2023",
    location: "Remote, US",
    highlights: [
      "Triaged PagerDuty production alerts; diagnosed a screen-reader (a11y) bug and coordinated with accessibility teams.",
      "Increased test coverage from nominal module checks to 100+ comprehensive Jest tests.",
      "Managed deployment workflows through Contentful CMS, AWS backend (S3/Lambda/CloudWatch), and production validation.",
      "Partnered with GraphQL/Contentful teams on A/B testing and multi-language data rendering.",
    ],
    stack: "React · TypeScript · GraphQL · Node.js · AWS · Contentful",
  },
  {
    role: "Software Test Engineer",
    company: "Ford Motor Company",
    url: "https://www.ford.com",
    period: "Sep 2020 – Feb 2022",
    location: "Remote, US",
    highlights: [
      "Wrote 500+ test-suite tests in 30 days covering the new SYNC module and software.",
      "Found a critical pre-launch FM/Maps audio glitch — reported with HEX file mapping; Apple confirmed a known issue in related events.",
      "Reduced MTTD via predictive log analytics (Python/Jupyter, Hive, Power BI) across the Hadoop cluster.",
    ],
    stack: "Python · Hadoop / Hive · Power BI · DataRobot · JIRA",
  },
  {
    role: "Graduate Research Assistant (Data Engineer)",
    company: "Oakland University · graduate research assistant",
    url: "https://www.oakland.edu/secs/",
    period: "",
    location: "Rochester, MI",
    highlights: [
      "Built a monolithic batch ETL pipeline processing 1 TB of raw StackOverflow XML, converting it to CSV and extracting ~400K Q&A (150K Big Data topics, 250K Concurrency topics) for the Master's thesis.",
      "Applied Senti4SD sentiment analysis and Kendall bivariant correlation — inverse relationship between popularity and negative sentiment — over the full corpus; analyzed results in GCP BigQuery.",
      "Created data-viz charts for IEEE papers; supported a live conference presentation.",
    ],
    stack: "Java · SQL · Senti4SD · IBM SPSS · GCP BigQuery",
  },
  {
    role: "Process Associate · AdWords",
    company: "Google",
    url: "https://ads.google.com/",
    period: "Jul 2014 – Nov 2014",
    location: "Hyderabad, India",
    highlights: [],
    stack: "",
  },
  {
    role: "Associate Data Quality Analyst | GIS",
    company: "TechM",
    url: "https://www.techmahindra.com/",
    period: "Jan 2013 – Jul 2014",
    location: "Hyderabad, India",
    highlights: [],
    stack: "",
  },
];

export interface Project {
  featured?: boolean;
  name: string;
  status: string;
  state?: "shipped" | "design";
  description: string;
  stack: string[];
  github: string;
}

export const projects: Project[] = [
  {
    featured: true,
    name: "HelixScale",
    state: "design",
    status: "Design / in progress · 2026",
    description:
      "Design-stage hybrid HPC + cloud platform architecture for computational-biology workloads — Kubernetes (kubeadm) + host-managed SLURM, Apptainer-packaged NVIDIA OpenFold3 NIM, Weaviate embeddings + metadata, FastAPI, Prometheus/Grafana observability. Not yet deployed; not production.",
    stack: ["Kubernetes", "SLURM", "Apptainer", "Terraform", "Ansible", "Helm", "NVIDIA NIMs", "Weaviate", "FastAPI", "Prometheus/Grafana"],
    github: "https://github.com/SrilakshmiSripathi/HelixScale",
  },
  {
    name: "Master Thesis: Sentiment vs. Difficulty & Popularity",
    state: "shipped",
    status: "2019 – 2020",
    description:
      "Monolithic batch ETL pipeline: two parallel streams — Big Data questions (bigdata-questions.xml → ProcessingQuestions → ~10K-row body-only CSVs → Senti4SD question batches) and Big Data accepted answers (bigdata-accepted-answers.xml → ProcessingAnswers → Senti4SD answer batches) — joined via Matchqsentiment / MatchaSentiment into questions.csv and answers.csv. Topic-level pooling (TopicSentimentPooling → topicsentiment.csv → TopicSentimentPerc → BigDataSentiPerc.csv) then SPSS Kendall-correlation analysis. ~400K questions/answers (150K Big Data · 250K Concurrency topics).",
    stack: ["Java", "SQL", "Senti4SD", "IBM SPSS", "GCP BigQuery"],
    github: "https://github.com/SrilakshmiSripathi/Master-Thesis-Sripathi",
  },
];

export const certifications: CertificationLike[] = [
  {
    name: "NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO) — NVIDIA",
    year: "April 2026",
    issuedBy: "NVIDIA",
    issuedOn: "April 1, 2026",
    expiresOn: "April 1, 2028",
    credentialId: "3d0d86d7-3cf0-4b11-95f9-fd67b8967f9b",
    verificationUrl: "https://www.credly.com/badges/3d0d86d7-3cf0-4b11-95f9-fd67b8967f9b",
    verificationLabel: "Verify on Credly ↗",
    secondaryUrl: "https://credential.nvidia.com/664857a4-37b3-467a-a1a5-59b2c43bbc43#acc.R8J6AfX0",
    secondaryLabel: "NVIDIA Credential ↗",
    description:
      "Validated foundational expertise in designing, deploying, and operating GPU-accelerated AI data center infrastructure, high-speed interconnects, and containerized workload orchestration.",
    skills: [
      "GPU Architecture (DGX / HGX)",
      "InfiniBand & NVLink",
      "Kubernetes & Slurm",
      "DCGM & MIG",
      "NVIDIA AI Enterprise",
    ],
  },
  {
    name: "CKA (Certified Kubernetes Administrator)",
    year: "In progress",
  }
];

export const trainings: CertificationLike[] = [
  {
    name: "Unlocking HPC Performance with AMD Tools & GPUs — CC-FR (NCC France) · AMD · CASTIEL-3 / EuroCC",
    year: "Nov 2026",
    issuedBy: "CC-FR (NCC France) · AMD · CASTIEL-3 / EuroCC",
    issuedOn: "November 4 – 6, 2026",
    githubRepo: "https://github.com/amd/HPCTrainingDock",
    githubRepoLabel: "Course Repo & Challenges ↗",
    hostedLink: "https://drive.google.com/file/d/15f6K8dYejPSs2BcrSE0gi31Vt6OtOgiP/view",
    secondaryUrl: "https://cc-fr.eu/%C3%A9v%C3%A8nement/unlocking-hpc-performance-with-amd-tools-gpus-2/",
    secondaryLabel: "Program Overview ↗",
    description:
      "Completed November 2026. Training dates: November 4–6, 2026 (1pm–5pm each day CET, attended early in EST). Three-day hands-on HPC training focused on porting, optimizing, and profiling scientific workloads on AMD GPU and CPU architectures. Practiced HIP programming, OpenMP GPU offloading, GPU-aware MPI, performance portability frameworks, and trace-based kernel profiling across ROCm environments.",
    skills: [
      "AMD ROCm & HIP",
      "OpenMP GPU Offloading",
      "GPU-Aware MPI",
      "Performance Profiling & Trace Analysis",
      "Performance Portability",
    ],
  },
  {
    name: "Inclusive Open Source Community Orientation (LFC102) — The Linux Foundation",
    year: "Aug 2026",
    issuedBy: "The Linux Foundation",
    issuedOn: "August 21, 2026",
    expiresOn: "Does not expire",
    credentialId: "40af6b37-265a-44d8-9bc0-91970e42b855",
    description:
      "Learned practical strategies for fostering welcoming open source communities, improving contributor onboarding, and implementing inclusive project governance and communication practices.",
    skills: [
      "Open Source Collaboration",
      "Community Governance",
      "Contributor Onboarding",
      "Inclusive Communication",
    ],
    verificationUrl: "https://www.credly.com/badges/40af6b37-265a-44d8-9bc0-91970e42b855",
    verificationLabel: "Verify on Credly ↗",
  },
  {
    name: "Virtual Hands-On HPC Crash Course (HPC / AI / Quantum) — Oak Ridge Leadership Computing Facility (OLCF)",
    year: "July 2026",
    issuedBy: "Oak Ridge Leadership Computing Facility (OLCF)",
    issuedOn: "July 2026",
    secondaryUrl: "https://www.olcf.ornl.gov/calendar/summer-2026-virtual-hands-on-hpc-crash-course/",
    secondaryLabel: "Program Overview ↗",
    description:
      "Completed hands-on programming, GPU acceleration, machine learning, and quantum computing challenges on OLCF's Odo training cluster — built on the Frontier supercomputer architecture (AMD EPYC CPUs and MI250X GPUs). Attended May–June 2026; completed July 2026.",
    skills: [
      "HPC & Slurm",
      "Parallel & GPU Programming",
      "PyTorch & Quantum ML",
      "Linux / SSH",
    ],
    githubRepo: "https://github.com/SrilakshmiSripathi/hands-on-with-odo",
    hostedLink: "https://credsverse.com/credentials/5d5a3a04-fa06-49e6-b841-4396df75ec75?preview=1",
  },
  {
    name: "Qiskit Global Summer School 2026 — Quantum Excellence",
    year: "July 2026",
    issuedBy: "IBM Quantum",
    issuedOn: "July 2026",
    description:
      "Completed an intensive two-week quantum computing program featuring lectures by IBM researchers and hands-on programming labs covering quantum circuits, hardware noise, hybrid quantum-HPC workflows, and quantum algorithms for simulation and optimization.",
    skills: [
      "Qiskit & Python",
      "Quantum Circuits",
      "Hybrid Quantum-HPC",
      "Quantum Simulation & Optimization",
      "Error Mitigation",
    ],
    secondaryUrl: "https://www.ibm.com/quantum/blog/qiskit-summer-school-2026",
    secondaryLabel: "Program Overview ↗",
    githubRepo: "https://github.com/qiskit-community/qgss-2026",
    githubRepoLabel: "Course Repo & Challenges ↗",
    verificationUrl: "https://www.credly.com/badges/c1ddd697-871f-402a-a8e1-2167011f1b5d",
    verificationLabel: "Verify on Credly ↗",
    credentialId: "c1ddd697-871f-402a-a8e1-2167011f1b5d",
  }
];



export const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Oakland University, Rochester, MI",
    period: "",
    detail:
      "Thesis: “On the Relation of Sentiment with Difficulty and Popularity in Stack Overflow” — 1 TB raw XML → CSV batch ETL; Senti4SD sentiment analysis; Kendall bivariant correlation with popularity and difficulty.",
  },
  {
    degree: "Bachelor of Technology in Information Technology",
    school: "JNTU, India",
    period: "",
    detail: "",
  },
];

export const publications = [
  {
    title: "Interests, Difficulties, Sentiments, and Tool Usages of Concurrency Developers: A Large-Scale Study on Stack Overflow",
    venue: "arXiv:2109.03138 (cs.SE)",
    authors: "Mehdi Bagherzadeh, Syed Ahmed, Srilakshmi Sripathi, Raffi Khatchadourian",
    year: "2021",
    url: "https://arxiv.org/pdf/2109.03138v2",
    urlLabel: "PDF ↗",
  },
  {
    title: "Going Big: A Large-Scale Study on What Big Data Developers Ask",
    venue: "AcademicWorks (CUNY)",
    authors: "",
    year: "",
    url: "https://academicworks.cuny.edu/cgi/viewcontent.cgi?article=1615&context=hc_pubs",
    urlLabel: "View Publication Acknowledgment ↗",
  },
];

export const proofStats = [
  { label: "100+", caption: "Jest tests (Indeed)" },
  { label: "500+", caption: "Sync-module audio tests (Ford)" },
  { label: "1 TB", caption: "Batch ETL → ~400K Q&A (Oakland)" },
];

export const openSource: { name: string; year: string; description: string; github: string }[] = [
  {
    name: "Job Seeker Analytics — JustAJobApp",
    year: "2024",
    description:
      "4 merged pull requests enhancing the React UI — streamlined user dashboards and improved data relevance for job seekers.",
    github: "https://github.com/JustAJobApp/jobseeker-analytics",
  },
];

