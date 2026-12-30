export interface Job{
    id:number;
    title:string;
    company:string;
    location:string;
    type:string;
    salary:string;
    category:string;
    description:string;
}

export const jobs:Job[]=[
     {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Noida",
    type: "Full-time",
    salary: "₹4–6 LPA",
    category: "Frontend",
    description:
      "Develop responsive web applications using React, TypeScript and modern frontend technologies.",
  },
  {
    id: 2,
    title: "React Developer",
    company: "Digital Labs",
    location: "Remote",
    type: "Remote",
    salary: "₹5–8 LPA",
    category: "Frontend",
    description:
      "Build reusable React components and integrate REST APIs into modern web applications.",
  },
  {
    id: 3,
    title: "MERN Stack Developer",
    company: "Innovate Systems",
    location: "Gurgaon",
    type: "Full-time",
    salary: "₹4–7 LPA",
    category: "Full Stack",
    description:
      "Develop full-stack applications using MongoDB, Express, React and Node.js.",
  },
  {
    id: 4,
    title: "Backend Developer",
    company: "Cloud Tech",
    location: "Delhi",
    type: "Hybrid",
    salary: "₹5–7 LPA",
    category: "Backend",
    description:
      "Develop scalable REST APIs using Node.js, Express and MongoDB.",
  },
  {
    id: 5,
    title: "UI Developer",
    company: "Creative Studio",
    location: "Remote",
    type: "Remote",
    salary: "₹3–5 LPA",
    category: "Frontend",
    description:
      "Create accessible and responsive user interfaces using React and Tailwind CSS.",
  },
  {
    id: 6,
    title: "Junior Full Stack Developer",
    company: "Web Innovations",
    location: "Noida",
    type: "Full-time",
    salary: "₹3–5 LPA",
    category: "Full Stack",
    description:
      "Work on frontend and backend features using the MERN stack.",
  },
];


