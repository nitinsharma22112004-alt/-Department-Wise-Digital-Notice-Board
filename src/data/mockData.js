export const INITIAL_DEPARTMENTS = [
  { id: 'dept-1', name: 'Computer Science & Engineering', code: 'CSE', head: 'Dr. Sarah Mitchell', email: 'cse.dept@campusnotice.edu', totalStudents: 480 },
  { id: 'dept-2', name: 'Information Technology', code: 'IT', head: 'Prof. Rajesh Kumar', email: 'it.dept@campusnotice.edu', totalStudents: 320 },
  { id: 'dept-3', name: 'Electronics & Communication Engineering', code: 'ECE', head: 'Dr. Elena Rostova', email: 'ece.dept@campusnotice.edu', totalStudents: 420 },
  { id: 'dept-4', name: 'Mechanical Engineering', code: 'MECH', head: 'Dr. Marcus Vance', email: 'mech.dept@campusnotice.edu', totalStudents: 380 },
  { id: 'dept-5', name: 'Civil Engineering', code: 'CIVIL', head: 'Prof. David Chen', email: 'civil.dept@campusnotice.edu', totalStudents: 310 },
  { id: 'dept-6', name: 'Artificial Intelligence & Machine Learning', code: 'AIML', head: 'Dr. Sophia Patel', email: 'aiml.dept@campusnotice.edu', totalStudents: 260 },
];

export const INITIAL_CATEGORIES = [
  { id: 'cat-1', name: 'Examination', slug: 'examination', color: '#dc2626', icon: 'FileText', description: 'Exam timetables, seating arrangements, and hall ticket circulars.' },
  { id: 'cat-2', name: 'Events', slug: 'events', color: '#7c3aed', icon: 'Calendar', description: 'Tech fests, cultural nights, hackathons, and guest lectures.' },
  { id: 'cat-3', name: 'Holidays', slug: 'holidays', color: '#10b981', icon: 'Coffee', description: 'Government holidays, festival breaks, and semester recesses.' },
  { id: 'cat-4', name: 'Academic', slug: 'academic', color: '#2563eb', icon: 'BookOpen', description: 'Syllabus updates, class timings, assignments, and workshops.' },
  { id: 'cat-5', name: 'Placement', slug: 'placement', color: '#f59e0b', icon: 'Briefcase', description: 'Campus recruitment drives, internships, and training sessions.' },
  { id: 'cat-6', name: 'General', slug: 'general', color: '#64748b', icon: 'Bell', description: 'Campus maintenance, library timings, and general notices.' },
];

export const ACADEMIC_YEARS = [
  'All Years',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year'
];

export const INITIAL_NOTICES = [
  {
    id: 'notif-1',
    title: 'Mid Semester Examination Schedule (Fall 2026)',
    description: 'The finalized Mid-Semester Theory examination timetable for all B.Tech branches has been published. Morning session starts strictly at 09:30 AM.',
    fullContent: `All undergraduate students are hereby informed that Mid-Semester Examinations for Fall 2026 will be held from December 08 to December 16, 2026.

Important Guidelines:
1. Students must carry their physical College Identity Card and Examination Slip.
2. Reporting time is 30 minutes prior to exam commencement.
3. Programmable calculators and smart wearables are strictly forbidden in examination blocks.
4. Seating plans will be posted outside Room blocks A, B, and C at 8:30 AM on examination mornings.`,
    category: 'Examination',
    department: 'All Departments',
    year: 'All Years',
    publishDate: '2026-11-26',
    expiryDate: '2026-12-18',
    status: 'Published',
    author: 'Controller of Examinations',
    attachmentName: 'Mid_Sem_TimeTable_Dec2026.pdf',
    attachmentSize: '1.2 MB',
    pinned: true,
  },
  {
    id: 'notif-2',
    title: 'HackCampus 2026: National Hackathon Registration Open',
    description: 'Registrations are now live for the 36-hour inter-college hackathon. Over $6,000 in cash prizes, direct internship tracks, and startup incubation grants.',
    fullContent: `The Department of Computer Science & Engineering in association with the Google Developer Student Club cordially invites tech innovators to HackCampus 2026.

Key Highlights:
- Duration: 36 Hours non-stop innovation (December 18-20, 2026)
- Tracks: AI & LLM Systems, Decentralized Web, Sustainable Smart Cities, HealthTech
- Team Size: 2 to 4 members
- Free meals, swag kits, and high-speed campus networking provided.

Register your team before December 05 via the official hackathon portal link.`,
    category: 'Events',
    department: 'Computer Science & Engineering',
    year: '2nd Year',
    publishDate: '2026-11-25',
    expiryDate: '2026-12-06',
    status: 'Published',
    author: 'CSE Student Activity Council',
    attachmentName: 'HackCampus_Rulebook_2026.pdf',
    attachmentSize: '2.8 MB',
    pinned: true,
  },
  {
    id: 'notif-3',
    title: 'College Holiday Announcement: Winter Break & State Day',
    description: 'The campus administrative offices and academic departments will remain closed on Friday, December 4th. Library study lounges will maintain special hours.',
    fullContent: `In observance of State Foundation Day, the college will remain closed on Friday, December 4, 2026.

Key Notes:
- All academic lectures, lab experiments, and tutorials stand postponed.
- Central Library Floor 1 will remain accessible between 09:00 AM and 05:00 PM for exam preparation.
- Regular classes will resume on Monday, December 7, 2026 according to standard timetable.`,
    category: 'Holidays',
    department: 'All Departments',
    year: 'All Years',
    publishDate: '2026-11-24',
    expiryDate: '2026-12-05',
    status: 'Published',
    author: 'Office of the Registrar',
    attachmentName: 'Holiday_Circular_StateDay.pdf',
    attachmentSize: '420 KB',
    pinned: false,
  },
  {
    id: 'notif-4',
    title: 'Placement Training Schedule: Data Structures & Technical Interview Prep',
    description: 'Mandatory technical assessment bootcamps begin this Saturday for pre-final year students gearing up for upcoming campus placement drives.',
    fullContent: `The Training & Placement Cell (TPC) announces an intensive 4-week Technical Bootcamp starting November 29, 2026.

Curriculum Modules:
1. Advanced Data Structures & Algorithmic Problem Solving
2. System Design Fundamentals (High-Level & Low-Level Design)
3. Mock Behavioral & Technical HR Interviews
4. Resume Optimization and GitHub Portfolio Auditing

Attendance is compulsory for all students registering for on-campus drives next semester.`,
    category: 'Placement',
    department: 'Information Technology',
    year: '3rd Year',
    publishDate: '2026-11-23',
    expiryDate: '2026-12-30',
    status: 'Published',
    author: 'Training & Placement Cell (TPC)',
    attachmentName: 'TPC_Bootcamp_Schedule_2026.pdf',
    attachmentSize: '950 KB',
    pinned: false,
  },
  {
    id: 'notif-5',
    title: 'Technical Fest "InnovateX 2026" Committee Nominations',
    description: 'Student nominations are invited for the organizing committees of our annual inter-departmental technical fest InnovateX.',
    fullContent: `The Dean of Student Affairs is pleased to invite nominations for executive committee positions for InnovateX 2026:
- Technical Events Head
- Sponsorship & Corporate Relations
- Media & Web Operations
- Hospitality & Logistics

Interested candidates must submit their Statement of Purpose to the Student Affairs office by November 30.`,
    category: 'Events',
    department: 'All Departments',
    year: '3rd Year',
    publishDate: '2026-11-22',
    expiryDate: '2026-12-01',
    status: 'Published',
    author: 'Dean of Student Affairs',
    attachmentName: 'InnovateX_Nomination_Form.pdf',
    attachmentSize: '610 KB',
    pinned: false,
  },
  {
    id: 'notif-6',
    title: 'Assignment Submission Deadline: Cloud Infrastructure & DevOps',
    description: 'Final submission deadline for Lab Project 2 (Terraform & Kubernetes cluster deployment) has been extended to November 30, 11:59 PM.',
    fullContent: `Students enrolled in CSE-402 (Cloud Computing & DevOps) must push their functional infrastructure-as-code repository to the college GitHub classroom.

Evaluation Criteria:
- Automated pipeline deployment execution (40%)
- Clean code architecture and documentation (30%)
- Live cluster demonstration during lab hours (30%)

Late submissions will incur a 10% penalty per calendar day.`,
    category: 'Academic',
    department: 'Computer Science & Engineering',
    year: '4th Year',
    publishDate: '2026-11-21',
    expiryDate: '2026-12-01',
    status: 'Published',
    author: 'Prof. Samantha Green',
    attachmentName: 'DevOps_Assignment_Rubric.pdf',
    attachmentSize: '530 KB',
    pinned: false,
  },
  {
    id: 'notif-7',
    title: 'Workshop on Generative AI & Large Language Models in Production',
    description: 'Hands-on weekend masterclass on fine-tuning foundational models, retrieval-augmented generation (RAG), and agentic workflows.',
    fullContent: `The AIML Department is hosting an interactive 2-day workshop on cutting-edge generative AI architectures.

Key Takeaways:
- Vector embeddings and vector database indexing
- Building Production RAG with LangChain & LlamaIndex
- Prompt evaluation, guards, and latency optimizations
- Live deployment to serverless GPU inference clusters

Open to 2nd, 3rd, and 4th year engineering students. Lab computers will be pre-configured.`,
    category: 'Academic',
    department: 'Artificial Intelligence & Machine Learning',
    year: 'All Years',
    publishDate: '2026-11-20',
    expiryDate: '2026-12-10',
    status: 'Published',
    author: 'AIML Research Group',
    attachmentName: 'GenAI_Workshop_Syllabus.pdf',
    attachmentSize: '1.6 MB',
    pinned: false,
  },
  {
    id: 'notif-8',
    title: 'Campus Placement Drive: Vertex Cloud Systems (14 LPA - 18 LPA)',
    description: 'Vertex Cloud Systems is conducting an on-campus hiring drive for Associate Platform Engineer and Full-Stack Developer roles.',
    fullContent: `Vertex Cloud Systems will visit our campus for final year placements.

Eligibility:
- B.Tech (CSE, IT, ECE, AIML) passing out batch of 2027
- CGPA 7.5 and above with no active backlogs
- Strong foundation in modern web frameworks, databases, and Linux basics

Process:
- Round 1: Online Coding & Problem Solving (90 Mins)
- Round 2: Technical Deep Dive & System Design
- Round 3: Leadership & Cultural Interview

Interested students must register on the TPC portal by November 28th.`,
    category: 'Placement',
    department: 'All Departments',
    year: '4th Year',
    publishDate: '2026-11-19',
    expiryDate: '2026-11-29',
    status: 'Published',
    author: 'Central Placement Office',
    attachmentName: 'Vertex_Job_Description_2026.pdf',
    attachmentSize: '1.1 MB',
    pinned: true,
  },
  {
    id: 'notif-9',
    title: 'Internal Assessment Notice: Continuous Evaluation Schedule',
    description: 'Continuous Assessment Test II (CAT-2) dates for 1st and 2nd-year students are scheduled from December 2nd to 5th.',
    fullContent: `The academic committee has ratified the schedule for Continuous Assessment Test II (CAT-2).

Important Notes:
- Each subject test is 60 minutes duration (Total 50 marks).
- Students must occupy assigned seats 10 minutes before bell.
- Attendance is mandatory as CAT marks constitute 20% of semester grade.`,
    category: 'Examination',
    department: 'All Departments',
    year: '1st Year',
    publishDate: '2026-11-18',
    expiryDate: '2026-12-06',
    status: 'Published',
    author: 'Academic Evaluation Cell',
    attachmentName: 'CAT2_Detailed_Schedule.pdf',
    attachmentSize: '780 KB',
    pinned: false,
  },
  {
    id: 'notif-10',
    title: 'Annual Inter-Collegiate Sports Tournament Registration',
    description: 'Tryouts for Cricket, Basketball, Football, Badminton, and Athletics teams will take place at the main sports complex this week.',
    fullContent: `The Department of Physical Education invites interested athletes to represent the institution at the State University Inter-College Championship.

Schedule of Trials:
- Football & Cricket: Nov 28, 04:00 PM (Main Ground)
- Basketball & Volleyball: Nov 29, 04:00 PM (Indoor Arena)
- Badminton & Table Tennis: Nov 30, 04:00 PM (Indoor Arena)

Participants should come in sports kit with college ID.`,
    category: 'Events',
    department: 'All Departments',
    year: 'All Years',
    publishDate: '2026-11-17',
    expiryDate: '2026-12-01',
    status: 'Published',
    author: 'Director of Physical Education',
    attachmentName: 'Sports_Trials_Form_2026.pdf',
    attachmentSize: '890 KB',
    pinned: false,
  },
  {
    id: 'notif-11',
    title: 'Draft: Laboratory Equipment Maintenance & Calibration Notice',
    description: 'Upcoming scheduled calibration of wind tunnels, CNC milling machines, and structural strain gauges in the MECH department.',
    fullContent: `Internal administrative draft for departmental review before general publication.`,
    category: 'Academic',
    department: 'Mechanical Engineering',
    year: 'All Years',
    publishDate: '2026-11-26',
    expiryDate: '2026-12-15',
    status: 'Draft',
    author: 'Lab Superintendent',
    attachmentName: 'Calibration_Checklist.pdf',
    attachmentSize: '340 KB',
    pinned: false,
  }
];

export const DEMO_USERS = {
  admin: {
    email: 'admin@campusnotice.com',
    password: 'admin123',
    name: 'Dr. Arthur Vance',
    role: 'admin',
    department: 'Academic Affairs & Administration',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    phone: '+1 (555) 234-8900',
    employeeId: 'ADM-2018-09'
  },
  student: {
    email: 'student@campusnotice.com',
    password: 'student123',
    name: 'Aarav Sharma',
    role: 'student',
    rollNumber: '23CS1084',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    cgpa: '8.84',
    semester: '5th Semester'
  }
};
