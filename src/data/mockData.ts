export type Alumni = {
  id: string;
  name: string;
  photo: string;
  gradYear: number;
  department: string;
  role: string;
  company: string;
  location: string;
  industry: string;
  skills: string[];
  about: string;
  education: { degree: string; school: string; years: string }[];
  timeline: { year: string; role: string; company: string; detail: string }[];
  mentor: boolean;
  expertise: string[];
  experience: string;
  email: string;
  linkedin: string;
};

export const departments = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Business Administration",
  "Biotechnology",
];

export const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Consulting",
  "Manufacturing",
  "Education",
];

export const expertiseAreas = [
  "Software Development",
  "Data Science",
  "AI/ML",
  "Finance",
  "Marketing",
  "Entrepreneurship",
];

const photo = (n: number) => `https://i.pravatar.cc/320?img=${n}`;

export const alumni: Alumni[] = [
  {
    id: "aarav-mehta",
    name: "Aarav Mehta",
    photo: photo(12),
    gradYear: 2016,
    department: "Computer Science",
    role: "Senior Software Engineer",
    company: "Google",
    location: "Bengaluru, India",
    industry: "Technology",
    skills: ["Distributed Systems", "Go", "Kubernetes", "System Design"],
    about:
      "Backend engineer with a decade of experience building large-scale infrastructure. Passionate about mentoring students breaking into systems engineering.",
    education: [
      {
        degree: "B.Tech, Computer Science",
        school: "Sunrise Institute of Technology",
        years: "2012 - 2016",
      },
      { degree: "M.S., Distributed Computing", school: "IISc Bengaluru", years: "2016 - 2018" },
    ],
    timeline: [
      {
        year: "2022 - Present",
        role: "Senior Software Engineer",
        company: "Google",
        detail: "Leads a 6-person platform reliability pod.",
      },
      {
        year: "2018 - 2022",
        role: "Software Engineer",
        company: "Flipkart",
        detail: "Scaled order services to 2M req/min.",
      },
      {
        year: "2016 - 2018",
        role: "Research Assistant",
        company: "IISc",
        detail: "Consensus protocols research.",
      },
    ],
    mentor: true,
    expertise: ["Software Development", "AI/ML"],
    experience: "10 years",
    email: "aarav.mehta@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    photo: photo(45),
    gradYear: 2014,
    department: "Business Administration",
    role: "Director of Product Marketing",
    company: "HubSpot",
    location: "Dublin, Ireland",
    industry: "Technology",
    skills: ["Go-to-Market", "Brand Strategy", "Analytics", "Storytelling"],
    about:
      "Marketing leader who grew two SaaS products from launch to eight figures in ARR. Loves helping students craft their personal brand.",
    education: [
      { degree: "BBA, Marketing", school: "Sunrise Institute of Technology", years: "2010 - 2014" },
    ],
    timeline: [
      {
        year: "2021 - Present",
        role: "Director, Product Marketing",
        company: "HubSpot",
        detail: "Owns EMEA GTM.",
      },
      {
        year: "2017 - 2021",
        role: "Marketing Manager",
        company: "Zoho",
        detail: "Built the SMB campaign engine.",
      },
    ],
    mentor: true,
    expertise: ["Marketing", "Entrepreneurship"],
    experience: "12 years",
    email: "priya.nair@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "rohan-desai",
    name: "Rohan Desai",
    photo: photo(33),
    gradYear: 2018,
    department: "Computer Science",
    role: "Machine Learning Engineer",
    company: "OpenAI",
    location: "San Francisco, USA",
    industry: "Technology",
    skills: ["PyTorch", "LLMs", "MLOps", "Python"],
    about: "Works on model evaluation tooling. Previously built recommendation systems for retail.",
    education: [
      {
        degree: "B.Tech, Computer Science",
        school: "Sunrise Institute of Technology",
        years: "2014 - 2018",
      },
    ],
    timeline: [
      {
        year: "2023 - Present",
        role: "ML Engineer",
        company: "OpenAI",
        detail: "Evaluation infrastructure.",
      },
      {
        year: "2019 - 2023",
        role: "Data Scientist",
        company: "Amazon",
        detail: "Personalization models.",
      },
    ],
    mentor: true,
    expertise: ["AI/ML", "Data Science"],
    experience: "8 years",
    email: "rohan.desai@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "sara-khan",
    name: "Sara Khan",
    photo: photo(47),
    gradYear: 2012,
    department: "Electronics",
    role: "Hardware Architect",
    company: "Qualcomm",
    location: "Hyderabad, India",
    industry: "Technology",
    skills: ["VLSI", "RTL Design", "Verilog", "Low-power SoC"],
    about: "Chip architect focused on low-power mobile SoCs, with 6 patents filed.",
    education: [
      {
        degree: "B.Tech, Electronics",
        school: "Sunrise Institute of Technology",
        years: "2008 - 2012",
      },
    ],
    timeline: [
      {
        year: "2020 - Present",
        role: "Hardware Architect",
        company: "Qualcomm",
        detail: "Leads power architecture.",
      },
      {
        year: "2012 - 2020",
        role: "Design Engineer",
        company: "Intel",
        detail: "Mobile SoC design.",
      },
    ],
    mentor: false,
    expertise: ["Software Development"],
    experience: "14 years",
    email: "sara.khan@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "vikram-rao",
    name: "Vikram Rao",
    photo: photo(52),
    gradYear: 2010,
    department: "Business Administration",
    role: "Vice President, Investments",
    company: "Goldman Sachs",
    location: "London, UK",
    industry: "Finance",
    skills: ["Valuation", "M&A", "Risk Modelling", "Excel"],
    about: "Investment professional covering technology deals across EMEA.",
    education: [
      { degree: "BBA, Finance", school: "Sunrise Institute of Technology", years: "2006 - 2010" },
    ],
    timeline: [
      {
        year: "2019 - Present",
        role: "VP, Investments",
        company: "Goldman Sachs",
        detail: "Tech coverage, EMEA.",
      },
      {
        year: "2013 - 2019",
        role: "Associate",
        company: "Morgan Stanley",
        detail: "M&A execution.",
      },
    ],
    mentor: true,
    expertise: ["Finance"],
    experience: "16 years",
    email: "vikram.rao@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "ananya-sharma",
    name: "Ananya Sharma",
    photo: photo(31),
    gradYear: 2019,
    department: "Biotechnology",
    role: "Clinical Data Scientist",
    company: "Novartis",
    location: "Basel, Switzerland",
    industry: "Healthcare",
    skills: ["R", "Biostatistics", "Clinical Trials", "SQL"],
    about: "Turns messy trial data into decisions that reach patients faster.",
    education: [
      {
        degree: "B.Tech, Biotechnology",
        school: "Sunrise Institute of Technology",
        years: "2015 - 2019",
      },
    ],
    timeline: [
      {
        year: "2022 - Present",
        role: "Clinical Data Scientist",
        company: "Novartis",
        detail: "Phase III oncology trials.",
      },
      {
        year: "2019 - 2022",
        role: "Research Analyst",
        company: "Biocon",
        detail: "Bioinformatics pipelines.",
      },
    ],
    mentor: true,
    expertise: ["Data Science"],
    experience: "7 years",
    email: "ananya.sharma@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "daniel-oliveira",
    name: "Daniel Oliveira",
    photo: photo(15),
    gradYear: 2015,
    department: "Mechanical",
    role: "Manufacturing Lead",
    company: "Tesla",
    location: "Berlin, Germany",
    industry: "Manufacturing",
    skills: ["Lean Manufacturing", "Robotics", "CAD", "Six Sigma"],
    about: "Runs a body-shop automation line and coaches new engineers on the floor.",
    education: [
      {
        degree: "B.Tech, Mechanical",
        school: "Sunrise Institute of Technology",
        years: "2011 - 2015",
      },
    ],
    timeline: [
      {
        year: "2021 - Present",
        role: "Manufacturing Lead",
        company: "Tesla",
        detail: "Gigafactory Berlin.",
      },
      {
        year: "2015 - 2021",
        role: "Process Engineer",
        company: "Bosch",
        detail: "Assembly optimisation.",
      },
    ],
    mentor: false,
    expertise: ["Entrepreneurship"],
    experience: "11 years",
    email: "daniel.oliveira@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "meera-iyer",
    name: "Meera Iyer",
    photo: photo(26),
    gradYear: 2017,
    department: "Computer Science",
    role: "Founder & CEO",
    company: "Tessellate Labs",
    location: "Pune, India",
    industry: "Technology",
    skills: ["Product", "Fundraising", "Hiring", "Growth"],
    about:
      "Bootstrapped a developer-tools startup to 40 people. Angel investor in campus startups.",
    education: [
      {
        degree: "B.Tech, Computer Science",
        school: "Sunrise Institute of Technology",
        years: "2013 - 2017",
      },
    ],
    timeline: [
      {
        year: "2020 - Present",
        role: "Founder & CEO",
        company: "Tessellate Labs",
        detail: "Series A, 40 people.",
      },
      {
        year: "2017 - 2020",
        role: "Product Manager",
        company: "Atlassian",
        detail: "Developer experience.",
      },
    ],
    mentor: true,
    expertise: ["Entrepreneurship", "Software Development"],
    experience: "9 years",
    email: "meera.iyer@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "james-carter",
    name: "James Carter",
    photo: photo(59),
    gradYear: 2013,
    department: "Civil",
    role: "Project Director",
    company: "AECOM",
    location: "Singapore",
    industry: "Consulting",
    skills: ["Infrastructure", "BIM", "Project Finance", "Contracts"],
    about: "Delivers large transit infrastructure across South-East Asia.",
    education: [
      { degree: "B.Tech, Civil", school: "Sunrise Institute of Technology", years: "2009 - 2013" },
    ],
    timeline: [
      {
        year: "2022 - Present",
        role: "Project Director",
        company: "AECOM",
        detail: "Metro line expansion.",
      },
      {
        year: "2016 - 2022",
        role: "Senior Engineer",
        company: "Arup",
        detail: "Structural design.",
      },
    ],
    mentor: false,
    expertise: ["Entrepreneurship"],
    experience: "13 years",
    email: "james.carter@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "neha-gupta",
    name: "Neha Gupta",
    photo: photo(44),
    gradYear: 2020,
    department: "Computer Science",
    role: "Product Designer",
    company: "Figma",
    location: "Remote, India",
    industry: "Technology",
    skills: ["UX Research", "Design Systems", "Prototyping", "Figma"],
    about: "Designs collaborative editing surfaces. Runs free portfolio reviews for students.",
    education: [
      {
        degree: "B.Tech, Computer Science",
        school: "Sunrise Institute of Technology",
        years: "2016 - 2020",
      },
    ],
    timeline: [
      {
        year: "2023 - Present",
        role: "Product Designer",
        company: "Figma",
        detail: "Editor experience.",
      },
      {
        year: "2020 - 2023",
        role: "UI Designer",
        company: "Swiggy",
        detail: "Consumer app redesign.",
      },
    ],
    mentor: true,
    expertise: ["Software Development", "Marketing"],
    experience: "6 years",
    email: "neha.gupta@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "arjun-patel",
    name: "Arjun Patel",
    photo: photo(60),
    gradYear: 2011,
    department: "Electronics",
    role: "Engineering Manager",
    company: "Siemens",
    location: "Munich, Germany",
    industry: "Manufacturing",
    skills: ["Embedded C", "IoT", "Team Leadership", "Agile"],
    about: "Leads an industrial IoT firmware group of 25 engineers.",
    education: [
      {
        degree: "B.Tech, Electronics",
        school: "Sunrise Institute of Technology",
        years: "2007 - 2011",
      },
    ],
    timeline: [
      {
        year: "2019 - Present",
        role: "Engineering Manager",
        company: "Siemens",
        detail: "Industrial IoT.",
      },
      {
        year: "2011 - 2019",
        role: "Firmware Engineer",
        company: "Honeywell",
        detail: "Sensor platforms.",
      },
    ],
    mentor: true,
    expertise: ["Software Development"],
    experience: "15 years",
    email: "arjun.patel@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
  {
    id: "lisa-fernandes",
    name: "Lisa Fernandes",
    photo: photo(9),
    gradYear: 2021,
    department: "Business Administration",
    role: "Strategy Consultant",
    company: "McKinsey & Company",
    location: "Mumbai, India",
    industry: "Consulting",
    skills: ["Market Entry", "Financial Modelling", "Operations", "Storytelling"],
    about: "Advises retail and consumer clients on growth strategy. Campus recruiting lead.",
    education: [
      { degree: "BBA, Strategy", school: "Sunrise Institute of Technology", years: "2017 - 2021" },
    ],
    timeline: [
      {
        year: "2021 - Present",
        role: "Strategy Consultant",
        company: "McKinsey & Company",
        detail: "Consumer practice.",
      },
    ],
    mentor: true,
    expertise: ["Finance", "Marketing"],
    experience: "5 years",
    email: "lisa.fernandes@example.com",
    linkedin: "https://linkedin.com/in/example",
  },
];

export const locations = Array.from(new Set(alumni.map((a) => a.location)));
export const gradYears = Array.from(new Set(alumni.map((a) => a.gradYear))).sort((a, b) => b - a);

export type CollegeEvent = {
  id: string;
  name: string;
  date: string;
  displayDate: string;
  time: string;
  location: string;
  description: string;
  attendees: number;
  category: string;
  status: "upcoming" | "past";
  gradient: string;
};

export const events: CollegeEvent[] = [
  {
    id: "homecoming-2026",
    name: "Annual Alumni Homecoming 2026",
    date: "2026-09-19",
    displayDate: "19 Sep 2026",
    time: "10:00 AM - 8:00 PM",
    location: "Main Campus Quadrangle",
    description:
      "A full day of reunions, campus tours, faculty talks and an evening concert on the lawns.",
    attendees: 842,
    category: "Reunion",
    status: "upcoming",
    gradient: "linear-gradient(135deg,#1e2a5a,#3b5bab)",
  },
  {
    id: "tech-summit",
    name: "AlumniConnect Tech Summit",
    date: "2026-10-04",
    displayDate: "04 Oct 2026",
    time: "9:30 AM - 5:00 PM",
    location: "Innovation Centre, Block C",
    description:
      "Talks from alumni building at Google, OpenAI and Figma, plus a live hiring lounge.",
    attendees: 465,
    category: "Conference",
    status: "upcoming",
    gradient: "linear-gradient(135deg,#0f4c5c,#2a9d8f)",
  },
  {
    id: "startup-pitch",
    name: "Campus Startup Pitch Night",
    date: "2026-08-28",
    displayDate: "28 Aug 2026",
    time: "6:00 PM - 9:00 PM",
    location: "Auditorium A",
    description: "Ten student teams pitch to a panel of alumni investors for a ₹10L seed pool.",
    attendees: 310,
    category: "Startup",
    status: "upcoming",
    gradient: "linear-gradient(135deg,#8a5a00,#d99a2b)",
  },
  {
    id: "career-fair",
    name: "Winter Career Fair",
    date: "2026-11-14",
    displayDate: "14 Nov 2026",
    time: "10:00 AM - 4:00 PM",
    location: "Sports Complex Hall",
    description: "80+ alumni-led companies recruiting for full-time and internship roles.",
    attendees: 1240,
    category: "Career",
    status: "upcoming",
    gradient: "linear-gradient(135deg,#3a1d5c,#7048a8)",
  },
  {
    id: "mentor-mixer",
    name: "Mentor–Mentee Mixer",
    date: "2026-06-12",
    displayDate: "12 Jun 2026",
    time: "5:00 PM - 8:00 PM",
    location: "Library Terrace",
    description: "Speed-mentoring rounds pairing final-year students with industry alumni.",
    attendees: 220,
    category: "Mentorship",
    status: "past",
    gradient: "linear-gradient(135deg,#123f6d,#2f7bbd)",
  },
  {
    id: "golden-jubilee",
    name: "Golden Jubilee Gala Dinner",
    date: "2026-03-21",
    displayDate: "21 Mar 2026",
    time: "7:00 PM - 11:00 PM",
    location: "Grand Ballroom, City Hotel",
    description: "Celebrating 50 years of the institute with awards for distinguished alumni.",
    attendees: 560,
    category: "Reunion",
    status: "past",
    gradient: "linear-gradient(135deg,#5c1f2b,#b8632c)",
  },
];

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Internship";
  experience: string;
  posted: string;
  industry: string;
  skills: string[];
  postedBy: string;
  salary: string;
};

export const jobs: Job[] = [
  {
    id: "j1",
    title: "Software Engineer, Platform",
    company: "Google",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "2-4 years",
    posted: "2 days ago",
    industry: "Technology",
    skills: ["Go", "Kubernetes", "Distributed Systems"],
    postedBy: "Aarav Mehta ’16",
    salary: "₹32-45 LPA",
  },
  {
    id: "j2",
    title: "Machine Learning Intern",
    company: "OpenAI",
    location: "Remote",
    type: "Internship",
    experience: "0-1 years",
    posted: "5 days ago",
    industry: "Technology",
    skills: ["Python", "PyTorch", "Evaluation"],
    postedBy: "Rohan Desai ’18",
    salary: "$6,000 / month",
  },
  {
    id: "j3",
    title: "Investment Banking Analyst",
    company: "Goldman Sachs",
    location: "London, UK",
    type: "Full-time",
    experience: "1-3 years",
    posted: "1 week ago",
    industry: "Finance",
    skills: ["Valuation", "Excel", "Financial Modelling"],
    postedBy: "Vikram Rao ’10",
    salary: "£75,000",
  },
  {
    id: "j4",
    title: "Product Design Intern",
    company: "Figma",
    location: "Remote",
    type: "Internship",
    experience: "0-1 years",
    posted: "3 days ago",
    industry: "Technology",
    skills: ["Figma", "Prototyping", "UX Research"],
    postedBy: "Neha Gupta ’20",
    salary: "₹80,000 / month",
  },
  {
    id: "j5",
    title: "Clinical Data Analyst",
    company: "Novartis",
    location: "Basel, Switzerland",
    type: "Full-time",
    experience: "2-5 years",
    posted: "4 days ago",
    industry: "Healthcare",
    skills: ["R", "SQL", "Biostatistics"],
    postedBy: "Ananya Sharma ’19",
    salary: "CHF 105,000",
  },
  {
    id: "j6",
    title: "Manufacturing Graduate Trainee",
    company: "Tesla",
    location: "Berlin, Germany",
    type: "Full-time",
    experience: "0-2 years",
    posted: "6 days ago",
    industry: "Manufacturing",
    skills: ["Lean", "CAD", "Robotics"],
    postedBy: "Daniel Oliveira ’15",
    salary: "€58,000",
  },
  {
    id: "j7",
    title: "Growth Marketing Associate",
    company: "HubSpot",
    location: "Dublin, Ireland",
    type: "Full-time",
    experience: "1-3 years",
    posted: "1 day ago",
    industry: "Technology",
    skills: ["SEO", "Analytics", "Campaigns"],
    postedBy: "Priya Nair ’14",
    salary: "€62,000",
  },
  {
    id: "j8",
    title: "Strategy Summer Intern",
    company: "McKinsey & Company",
    location: "Mumbai, India",
    type: "Internship",
    experience: "0-1 years",
    posted: "8 days ago",
    industry: "Consulting",
    skills: ["Research", "Modelling", "Presentations"],
    postedBy: "Lisa Fernandes ’21",
    salary: "₹1,50,000 / month",
  },
];

export type Campaign = {
  id: string;
  title: string;
  description: string;
  goal: number;
  raised: number;
  donors: number;
  deadline: string;
  gradient: string;
};

export const campaigns: Campaign[] = [
  {
    id: "scholarship",
    title: "Merit Scholarship Fund",
    description: "Full tuition support for 25 first-generation students each academic year.",
    goal: 5000000,
    raised: 3720000,
    donors: 412,
    deadline: "31 Dec 2026",
    gradient: "linear-gradient(135deg,#1e2a5a,#3b5bab)",
  },
  {
    id: "innovation-lab",
    title: "AI & Robotics Innovation Lab",
    description: "Equip a new lab with GPUs, robotics kits and prototyping hardware.",
    goal: 8000000,
    raised: 4150000,
    donors: 287,
    deadline: "30 Jun 2027",
    gradient: "linear-gradient(135deg,#0f4c5c,#2a9d8f)",
  },
  {
    id: "library",
    title: "Central Library Renovation",
    description: "Modern study pods, 24×7 access and a digital archive of alumni theses.",
    goal: 3000000,
    raised: 2810000,
    donors: 528,
    deadline: "15 Mar 2027",
    gradient: "linear-gradient(135deg,#8a5a00,#d99a2b)",
  },
  {
    id: "sports",
    title: "Sports Complex Upgrade",
    description: "New synthetic track, gym equipment and physiotherapy support for athletes.",
    goal: 4000000,
    raised: 1240000,
    donors: 163,
    deadline: "01 Sep 2027",
    gradient: "linear-gradient(135deg,#3a1d5c,#7048a8)",
  },
];

export const recentDonors = [
  {
    name: "Vikram Rao ’10",
    amount: 250000,
    campaign: "Merit Scholarship Fund",
    when: "2 hours ago",
  },
  {
    name: "Meera Iyer ’17",
    amount: 100000,
    campaign: "AI & Robotics Innovation Lab",
    when: "Yesterday",
  },
  {
    name: "Anonymous Alum",
    amount: 50000,
    campaign: "Central Library Renovation",
    when: "2 days ago",
  },
  { name: "Priya Nair ’14", amount: 75000, campaign: "Merit Scholarship Fund", when: "3 days ago" },
  {
    name: "Arjun Patel ’11",
    amount: 40000,
    campaign: "Sports Complex Upgrade",
    when: "5 days ago",
  },
];

export const successStories = [
  {
    name: "Meera Iyer ’17",
    quote:
      "The alumni network gave me my first two customers and my first engineering hire. AlumniConnect made those introductions possible.",
    role: "Founder & CEO, Tessellate Labs",
    photo: photo(26),
  },
  {
    name: "Rohan Desai ’18",
    quote:
      "A senior from campus reviewed my research portfolio for six months. That mentorship is why I work on frontier models today.",
    role: "ML Engineer, OpenAI",
    photo: photo(33),
  },
  {
    name: "Lisa Fernandes ’21",
    quote:
      "I found my consulting internship through the alumni job board and converted it into a full-time offer.",
    role: "Strategy Consultant, McKinsey",
    photo: photo(9),
  },
];

export const notifications = [
  { id: "n1", text: "Aarav Mehta accepted your mentorship request.", when: "10 min ago" },
  {
    id: "n2",
    text: "New internship posted: Machine Learning Intern at OpenAI.",
    when: "2 hours ago",
  },
  { id: "n3", text: "Registration opens for the Winter Career Fair.", when: "Yesterday" },
  {
    id: "n4",
    text: "Priya Nair shared a resource: GTM playbook for students.",
    when: "2 days ago",
  },
];

export const mentorshipRequests = [
  {
    id: "m1",
    student: "Kabir Sinha",
    year: "3rd Year, Computer Science",
    topic: "System design interviews",
    status: "Pending",
  },
  {
    id: "m2",
    student: "Ishita Verma",
    year: "4th Year, Biotechnology",
    topic: "Research to industry transition",
    status: "Pending",
  },
  {
    id: "m3",
    student: "Rahul Menon",
    year: "2nd Year, Electronics",
    topic: "Embedded systems roadmap",
    status: "Accepted",
  },
  {
    id: "m4",
    student: "Tanvi Joshi",
    year: "4th Year, BBA",
    topic: "Consulting case prep",
    status: "Accepted",
  },
];

export const alumniByYear = [
  { year: "2010", count: 210 },
  { year: "2012", count: 340 },
  { year: "2014", count: 425 },
  { year: "2016", count: 610 },
  { year: "2018", count: 780 },
  { year: "2020", count: 905 },
  { year: "2022", count: 1010 },
  { year: "2024", count: 1180 },
];

export const alumniByDepartment = [
  { name: "Computer Science", value: 1680 },
  { name: "Electronics", value: 940 },
  { name: "Mechanical", value: 760 },
  { name: "Civil", value: 520 },
  { name: "Business Admin", value: 810 },
  { name: "Biotechnology", value: 340 },
];

export const alumniByIndustry = [
  { name: "Technology", value: 2240 },
  { name: "Finance", value: 780 },
  { name: "Healthcare", value: 460 },
  { name: "Consulting", value: 540 },
  { name: "Manufacturing", value: 620 },
  { name: "Education", value: 410 },
];

export const engagementTrend = [
  { month: "Jan", logins: 820, events: 120 },
  { month: "Feb", logins: 960, events: 180 },
  { month: "Mar", logins: 1180, events: 320 },
  { month: "Apr", logins: 1040, events: 210 },
  { month: "May", logins: 1290, events: 260 },
  { month: "Jun", logins: 1520, events: 410 },
  { month: "Jul", logins: 1410, events: 350 },
  { month: "Aug", logins: 1680, events: 480 },
];

export const recentRegistrations = [
  {
    name: "Kavya Reddy",
    year: 2025,
    department: "Computer Science",
    joined: "17 Aug 2026",
    status: "Verified",
  },
  {
    name: "Imran Shaikh",
    year: 2024,
    department: "Mechanical",
    joined: "16 Aug 2026",
    status: "Pending",
  },
  {
    name: "Sneha Kulkarni",
    year: 2023,
    department: "Biotechnology",
    joined: "15 Aug 2026",
    status: "Verified",
  },
  {
    name: "Aditya Bose",
    year: 2025,
    department: "Electronics",
    joined: "14 Aug 2026",
    status: "Verified",
  },
  {
    name: "Farah Ahmed",
    year: 2022,
    department: "Business Administration",
    joined: "13 Aug 2026",
    status: "Pending",
  },
];

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
