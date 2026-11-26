
const notices = [
  // ================= CSE =================
  {
    id: 1,
    department: "CSE",
    title: "Hackathon Registration",
    date: "25 Nov 2026",
    description: "Students interested in participating in the upcoming college hackathon must register before 30 November. Team size should be 2-4 members. Participants are encouraged to develop innovative solutions for real-world problems.",
    attachment: "/files/hackathon.pdf"
  },
  {
    id: 2,
    department: "CSE",
    title: "Internal Assessment Schedule",
    date: "24 Nov 2026",
    description: "Internal assessments for all CSE students will begin from 2 December 2026. Students are advised to check the examination schedule and prepare accordingly. Attendance is mandatory.",
    attachment: "/files/assessment.pdf"
  },
  {
    id: 3,
    department: "CSE",
    title: "Project Submission",
    date: "22 Nov 2026",
    description: "All students must submit their mini-project reports to their respective project mentors before 5 December 2026. Reports must follow the prescribed department format.",
    attachment: "/files/project-guidelines.pdf"
  },
  {
    id: 4,
    department: "CSE",
    title: "Placement Drive – TCS",
    date: "21 Nov 2026",
    description: "TCS will conduct an on-campus placement drive for eligible final-year students. Interested candidates must register through the placement portal. The selection process includes an aptitude test, technical interview and HR interview.",
    attachment: "/files/placement.xlsx"
  },
  {
    id: 5,
    department: "CSE",
    title: "Coding Competition",
    date: "19 Nov 2026",
    description: "The Computer Science Department is organizing an inter-college coding competition on 5 December. Students can participate individually. Certificates and prizes will be awarded to the winners.",
    attachment: null
  },
  {
    id: 6,
    department: "CSE",
    title: "Workshop on Artificial Intelligence",
    date: "17 Nov 2026",
    description: "A two-day workshop on Artificial Intelligence and Machine Learning will be organized in Lab 3. Students interested in learning about practical AI applications are encouraged to attend.",
    attachment: "/files/ai-workshop.pdf"
  },

  // ================= ECE =================
  {
    id: 7,
    department: "ECE",
    title: "Electronics Workshop",
    date: "25 Nov 2026",
    description: "A technical workshop on embedded systems and microcontrollers will be conducted for ECE students. Participants will get hands-on experience with Arduino and basic circuit design.",
    attachment: "/files/electronics-workshop.pdf"
  },
  {
    id: 8,
    department: "ECE",
    title: "Lab Examination Schedule",
    date: "23 Nov 2026",
    description: "Practical examinations for all ECE students will commence from 1 December 2026. Students must bring their completed practical files and lab records.",
    attachment: "/files/ece-lab-schedule.xlsx"
  },
  {
    id: 9,
    department: "ECE",
    title: "Industrial Visit",
    date: "20 Nov 2026",
    description: "The department is organizing an industrial visit to a semiconductor manufacturing facility. Interested students must submit their consent forms to the department office.",
    attachment: "/files/industrial-visit.pdf"
  },
  {
    id: 10,
    department: "ECE",
    title: "Project Exhibition",
    date: "18 Nov 2026",
    description: "ECE students are invited to showcase their hardware and electronics projects during the annual project exhibition. Teams must register their project titles before the deadline.",
    attachment: null
  },
  {
    id: 11,
    department: "ECE",
    title: "Guest Lecture on IoT",
    date: "15 Nov 2026",
    description: "An expert guest lecture on Internet of Things and its industrial applications will be conducted in Seminar Hall 2. All interested students are welcome.",
    attachment: "/files/iot-lecture.pdf"
  },
  {
    id: 12,
    department: "ECE",
    title: "Mid-Semester Examination",
    date: "12 Nov 2026",
    description: "The mid-semester examination timetable has been released. Students should verify their examination dates and seating arrangements.",
    attachment: "/files/ece-exam-timetable.xlsx"
  },

  // ================= IT =================
  {
    id: 13,
    department: "IT",
    title: "Coding Competition",
    date: "24 Nov 2026",
    description: "The IT Department is organizing a coding challenge covering programming fundamentals, data structures and problem-solving. Students can register individually.",
    attachment: "/files/coding-rules.pdf"
  },
  {
    id: 14,
    department: "IT",
    title: "Web Development Bootcamp",
    date: "22 Nov 2026",
    description: "A three-day web development bootcamp covering HTML, CSS, JavaScript and React will be conducted in the computer laboratories. Participants should bring their laptops.",
    attachment: "/files/web-bootcamp.pdf"
  },
  {
    id: 15,
    department: "IT",
    title: "Database Management Lab",
    date: "20 Nov 2026",
    description: "Students are informed that the DBMS practical evaluation will be conducted next week. All SQL experiments must be completed in the practical file.",
    attachment: "/files/dbms-practical.xlsx"
  },
  {
    id: 16,
    department: "IT",
    title: "Internship Opportunity",
    date: "18 Nov 2026",
    description: "Applications are invited for summer internship opportunities in software development and cloud computing. Interested students should submit their updated resumes.",
    attachment: "/files/internship-details.pdf"
  },
  {
    id: 17,
    department: "IT",
    title: "Cyber Security Awareness Session",
    date: "16 Nov 2026",
    description: "A session on cybersecurity, ethical hacking and online safety will be conducted by industry professionals. Students are encouraged to attend.",
    attachment: null
  },
  {
    id: 18,
    department: "IT",
    title: "Technical Fest Volunteers",
    date: "13 Nov 2026",
    description: "The department invites students to volunteer for the upcoming technical fest. Responsibilities include event management, registration and technical support.",
    attachment: "/files/volunteer-form.pdf"
  },

  // ================= ME =================
  {
    id: 19,
    department: "ME",
    title: "Industrial Visit",
    date: "21 Nov 2026",
    description: "The Mechanical Engineering Department is organizing an industrial visit to a manufacturing plant. Students must register with their class coordinators and submit the required consent forms.",
    attachment: "/files/me-industrial-visit.pdf"
  },
  {
    id: 20,
    department: "ME",
    title: "Workshop on Robotics",
    date: "19 Nov 2026",
    description: "A hands-on workshop on robotics and automation will be organized in the mechanical workshop. Students will learn about robotic components and basic automation techniques.",
    attachment: "/files/robotics-workshop.pdf"
  },
  {
    id: 21,
    department: "ME",
    title: "CAD Lab Assessment",
    date: "17 Nov 2026",
    description: "The CAD laboratory assessment will be conducted for all enrolled students. Students must complete their assigned drawings and submit their lab records.",
    attachment: "/files/cad-assessment.xlsx"
  },
  {
    id: 22,
    department: "ME",
    title: "Technical Drawing Submission",
    date: "15 Nov 2026",
    description: "All students must submit their completed engineering drawing sheets to the concerned faculty members. Late submissions may not be accepted.",
    attachment: null
  },
  {
    id: 23,
    department: "ME",
    title: "Guest Lecture on Electric Vehicles",
    date: "12 Nov 2026",
    description: "An interactive guest lecture on electric vehicle technology, battery systems and sustainable transportation will be organized for Mechanical Engineering students.",
    attachment: "/files/ev-lecture.pdf"
  },
  {
    id: 24,
    department: "ME",
    title: "Semester Examination Notice",
    date: "10 Nov 2026",
    description: "Students are informed that the tentative semester examination schedule has been released. Please check the attached timetable for subject-wise examination dates.",
    attachment: "/files/me-exam-timetable.xlsx"
  }
];

export default notices;
