export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  gpa?: string;
  courses: string[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  highlights?: string[];
}

export interface Publication {
  title: string;
  author: string;
  venue: string;
  year: string;
  doi?: string;
}

export interface Leadership {
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface Profile {
  name: string;
  title: string;
  summary: string[];
  about: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  education: Education[];
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    databases: string[];
    testing: string[];
    dataScience: string[];
    cloudDevOps: string[];
  };
  experience: Experience[];
  projects: Project[];
  publication: Publication;
  leadership: Leadership[];
}

export const profile: Profile = {
  name: "Tharun Reddy Challabotla",
  title: "MS-CS'27@ Texas A&M | Ex-JPMorgan Chase & Co. |SWE - Java, Spring Boot, React, AWS, Kafka | 2+ yrs | CPT-eligible | Actively Looking for Summer 2026 internships",
  summary: [
    "Experienced software engineer with expertise in large-scale backend microservices at JPMorgan Chase.",
    "Strong full-stack and systems background with proficiency in Java, Spring Boot, React, AWS, and Kafka.",
    "Passionate about building reliable, scalable systems and developer tools that make a real impact."
  ],
  about: "I'm a Master's student in Computer Science at Texas A&M University, with a strong focus on software engineering and backend systems. Before grad school, I spent over two years as a Software Engineer at JPMorgan Chase, where I built Spring Boot services that processed 50,000+ emails a day, handled 1M+ access off-boarding events, and cut batch processing time from four hours to one through a custom load-distribution framework.\n\nI enjoy hackathons, collaborating on projects, and learning from other builders in the tech community. I'm always happy to connect and talk about software engineering, scalable systems, or potential job opportunities—feel free to reach out!",
  email: "tharunchallabotla@gmail.com",
  phone: "+1 979-574-9344",
  linkedin: "https://www.linkedin.com/in/tharun-reddy-challabotla-3184051b5/",
  github: "https://github.com/rc-tharun",
  education: [
    {
      institution: "Texas A&M University",
      location: "College Station, Texas, USA",
      degree: "Master of Science in Computer Science",
      period: "Aug 2025 – May 2027",
      courses: ["Machine Learning", "Analysis of Algorithms", "Information Storage & Retrieval"]
    },
    {
      institution: "Chaitanya Bharathi Institute of Technology",
      location: "Hyderabad, India",
      degree: "Bachelor of Engineering – Computer Science and Engineering",
      period: "Aug 2019 – May 2023",
      gpa: "9.00/10",
      courses: ["Data Structures", "Web Technologies", "Software Engineering", "Object Oriented Programming"]
    }
  ],
  skills: {
    languages: ["Java", "C", "Python", "JavaScript", "Go", "Ruby"],
    frontend: ["React", "Angular", "HTML", "CSS", "Bootstrap", "TypeScript"],
    backend: ["REST APIs", "Spring Boot", "Flask", "Node.js", "Express", "Django", "Swagger", "Postman", "System Design"],
    databases: ["MySQL", "NoSQL", "MongoDB", "Firebase", "Postgres"],
    testing: ["Unit Testing", "JUnits", "Selenium", "Jest", "Performance", "BlazeMeter", "JMeter"],
    dataScience: ["OpenCV", "NumPy", "TensorFlow", "Jupyter Notebook"],
    cloudDevOps: ["AWS", "Terraform", "Docker", "Kafka", "Jenkins", "Jules", "Splunk", "CI/CD", "Dynatrace", "Bitbucket", "Git"]
  },
  experience: [
    {
      title: "Software Engineer",
      company: "JPMorgan Chase & Co.",
      location: "Hyderabad, India",
      period: "Aug 2023 – Jul 2025",
      highlights: [
        "Designed a Spring Boot microservice processing 50k+ emails per day, improving compliance and security of user access.",
        "Engineered a user off-boarding microservice handling 1M+ accesses daily, achieving 10× performance over a legacy system.",
        "Built a Kafka-based load-distribution framework improving resource utilization and reducing processing time by 75% for large-scale workloads.",
        "Deployed an HTTP auditing system using join points to intercept requests/responses, achieving 100% traceability and cutting manual auditing workload by 70%.",
        "Integrated an internal assistant SDK (Django + CockroachDB) with a downstream app to enable periodic desktop notifications."
      ]
    },
    {
      title: "Software Engineer Intern",
      company: "JPMorgan Chase & Co.",
      location: "Hyderabad, India",
      period: "Feb 2023 – Jun 2023",
      highlights: [
        "Built a React + Kafka + Spring Boot web application to automate auditing workflows, saving 600+ work hours per quarter.",
        "Co-ordinated migration of on-prem databases to AWS EC2, resulting in a 20% reduction in infrastructure costs.",
        "Developed RESTful APIs with CRUD operations for an internal Access Management portal and implemented JUnit tests for high code coverage."
      ]
    }
  ],
  projects: [
    {
      name: "SeekerScholar – Hybrid Academic Paper Search Engine",
      description: "Built a domain-specific search engine over ~169k arXiv CS papers using hybrid BM25 + BERT embeddings + PageRank to deliver fast, interpretable rankings and document-upload–based recommendations.",
      tech: ["Python", "FastAPI", "SentenceTransformers", "all-MiniLM-L6-v2", "FAISS", "NetworkX", "NumPy", "PyTorch", "React", "TypeScript", "Vite", "Docker", "PyPDF", "python-docx"],
      highlights: [
        "Designed a two-stage, low-latency retrieval pipeline with precomputed embeddings/PageRank and in-memory caching to return top-k results in <200 ms on CPU-only infrastructure."
      ]
    },
    {
      name: "QueryHub – Full-Stack Q&A Web Application (MERN)",
      description: "Built a full-stack Q&A web application with a responsive UI, enabling users to post questions and answers in real-time through an intuitive interface.",
      tech: ["JavaScript", "MongoDB", "Express", "React", "Node.js", "CSS3", "Bootstrap 5", "Axios"],
      highlights: [
        "Implemented real-time state management using React hooks so users can post and answer questions live."
      ]
    },
    {
      name: "Sorting Visualizer – Algorithm Visualization Tool",
      description: "Built an interactive web-based sorting algorithm visualizer with customizable array-size and speed controls to demonstrate algorithm behavior through real-time animations.",
      tech: ["JavaScript", "Bootstrap", "CSS", "HTML", "sorting algorithms", "DOM"],
      highlights: [
        "Used real-time DOM updates to create smooth animations and clearly show algorithm behavior."
      ]
    }
  ],
  publication: {
    title: "Weapon Detection in Surveillance Videos using YOLOV8 and PELSF-DCNN",
    author: "Ch. Tharun Reddy",
    venue: "4th International Conference on Design and Manufacturing Aspects for Sustainable Energy, E3S Web Conf., Volume 391",
    year: "2023",
    doi: "https://doi.org/10.1051/e3sconf/202339101071"
  },
  leadership: [
    {
      role: "Good Works Volunteer",
      organization: "JPMorgan Chase & Co.",
      location: "Hyderabad",
      highlights: [
        "Hosted Code for Good and SEPathon, managing logistics and participant support.",
        "Led Good Works projects including a school renovation."
      ]
    },
    {
      role: "Coordinator",
      organization: "Ramanujan Maths Club (CBIT)",
      location: "Hyderabad",
      highlights: [
        "Led two Sudhee fest events with 500+ participants, coordinating end-to-end logistics and on-site operations."
      ]
    }
  ]
};

