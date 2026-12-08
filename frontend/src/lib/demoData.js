// Public demo data for Vidyaloop.
// Used when a visitor has no access token: every module renders realistic sample
// records so the product can be explored, while all writes are blocked (see api.js).

const DEMO_SCHOOL_ID = "SCH001";

const iso = (d) => new Date(d).toISOString().slice(0, 10);
const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
};
const dateFromNow = (n) => iso(daysFromNow(n));

export const DEMO_SCHOOL = {
  id: DEMO_SCHOOL_ID,
  code: "VLPS",
  name: "Vidyaloop Public School",
  board: "CBSE",
  address: "Sector 45, Gurugram, Haryana - 122003",
  session: "2024-2025",
  phone: "+91 98110 02200",
  email: "office@vidyaloop.in",
  studentCount: 12,
  staffCount: 8,
  isActive: true,
};

export const DEMO_SCHOOLS = [
  DEMO_SCHOOL,
  {
    id: "SCH002",
    code: "SXIS",
    name: "St. Xavier International School",
    board: "ICSE",
    address: "Vasant Kunj, New Delhi - 110070",
    session: "2024-2025",
    phone: "+91 98110 02201",
    email: "office@stxaviers.edu.in",
    studentCount: 9,
    staffCount: 6,
    isActive: true,
  },
  {
    id: "SCH003",
    code: "DPA",
    name: "Delhi Public Academy",
    board: "CBSE",
    address: "Sector 62, Noida, Uttar Pradesh - 201301",
    session: "2024-2025",
    phone: "+91 98110 02202",
    email: "office@dpa.edu.in",
    studentCount: 7,
    staffCount: 5,
    isActive: true,
  },
];

const STUDENT_SEED = [
  ["Demo Boy", "8", "A", 1, "B+", "Mr. Demo", "Mrs. Demo"],
  ["Demo Girl", "8", "A", 2, "O+", "Mr. Demo", "Mrs. Demo"],
  ["Xyz Kumar", "8", "A", 3, "A+", "Rakesh Kumar", "Sunita Kumar"],
  ["Abc Sharma", "8", "A", 4, "B-", "Vikas Sharma", "Priya Sharma"],
  ["John Doe", "8", "A", 5, "A-", "Robert Doe", "Mary Doe"],
  ["Jane Doe", "8", "A", 6, "AB+", "Robert Doe", "Mary Doe"],
  ["Aarav Mehta", "9", "B", 1, "O-", "Nitin Mehta", "Kavita Mehta"],
  ["Ishita Rao", "9", "B", 2, "B+", "Suresh Rao", "Anita Rao"],
  ["Kabir Shah", "9", "B", 3, "A+", "Faisal Shah", "Nisha Shah"],
  ["Ananya Gupta", "10", "A", 1, "AB-", "Rohit Gupta", "Deepa Gupta"],
  ["Rohan Verma", "10", "A", 2, "A", "Karan Verma", "Suman Verma"],
  ["Diya Nair", "10", "A", 3, "B", "Mohan Nair", "Latha Nair"],
];

export const DEMO_STUDENTS = STUDENT_SEED.map(([name, cls, section, roll, bloodGroup, fatherName, motherName], i) => {
  const admNo = `VLPS${String(i + 1).padStart(4, "0")}`;
  return {
    id: `stu-${i + 1}`,
    admNo,
    name,
    cls,
    section,
    roll,
    session: "2024-2025",
    batch: "2020-2025",
    dob: `201${(i % 5) + 1}-0${(i % 9) + 1}-1${(i % 9) + 1}`,
    bloodGroup,
    fatherName,
    motherName,
    fatherPhone: `+91 98110 02${String(100 + i).slice(-3)}`,
    fatherEmail: `${admNo.toLowerCase()}-parent@vidyaloop.local`,
    emergency: `+91 98110 03${String(100 + i).slice(-3)}`,
    address: `${10 + i} Sector ${45 + i}, Gurugram, Haryana`,
    status: "Active",
    schoolId: DEMO_SCHOOL_ID,
    school: { id: DEMO_SCHOOL_ID, name: DEMO_SCHOOL.name, code: DEMO_SCHOOL.code },
    parentAccount: { username: `${admNo}-p`, name: fatherName },
    createdAt: dateFromNow(-120),
  };
});

export const DEMO_STAFF = [
  { staffId: "VLS-101", name: "Demo Teacher", jobTitle: "Teacher", dept: "Mathematics", subject: "Mathematics", assignedClass: "8", assignedSection: "A", salary: 42000 },
  { staffId: "VLS-102", name: "Anjali Sharma", jobTitle: "Teacher", dept: "Science", subject: "Science", assignedClass: "9", assignedSection: "B", salary: 45000 },
  { staffId: "VLS-103", name: "Rohan Sen", jobTitle: "Teacher", dept: "English", subject: "English", assignedClass: "10", assignedSection: "A", salary: 40000 },
  { staffId: "VLS-104", name: "Meera Nair", jobTitle: "Teacher", dept: "Hindi", subject: "Hindi", assignedClass: "8", assignedSection: "A", salary: 38000 },
  { staffId: "VLS-105", name: "Demo Principal", jobTitle: "Principal", dept: "Administration", subject: null, assignedClass: null, assignedSection: null, salary: 85000 },
  { staffId: "VLS-106", name: "Sunita Kulkarni", jobTitle: "Accountant", dept: "Finance", subject: null, assignedClass: null, assignedSection: null, salary: 48000 },
  { staffId: "VLS-107", name: "Vikram Rao", jobTitle: "Front Office", dept: "Administration", subject: null, assignedClass: null, assignedSection: null, salary: 32000 },
  { staffId: "VLS-108", name: "Neha Joshi", jobTitle: "Librarian", dept: "Library", subject: null, assignedClass: null, assignedSection: null, salary: 34000 },
].map((s, i) => ({
  id: `staff-${i + 1}`,
  ...s,
  qualification: "M.Sc / B.Ed",
  email: `${s.staffId.toLowerCase()}@vidyaloop.local`,
  phone: `+91 98110 04${String(100 + i).slice(-3)}`,
  joined: "2021-06-01",
  status: "Active",
  schoolId: DEMO_SCHOOL_ID,
  school: { id: DEMO_SCHOOL_ID, name: DEMO_SCHOOL.name },
}));

export const DEMO_USER = {
  id: "demo-user",
  name: "Demo Visitor",
  username: "demo",
  email: "demo@vidyaloop.in",
  role: "schoolAdmin",
  duties: [],
  schoolId: DEMO_SCHOOL_ID,
  school: { id: DEMO_SCHOOL_ID, name: DEMO_SCHOOL.name, code: DEMO_SCHOOL.code },
  mustChangePassword: false,
};

const SUBJECTS = ["Mathematics", "English", "Science", "Social Sci.", "Hindi", "Computer"];

export const DEMO_SUBJECTS = SUBJECTS.map((name, i) => ({
  id: `sub-${i + 1}`,
  name,
  code: name.slice(0, 4).toUpperCase(),
  order: i,
  schoolId: DEMO_SCHOOL_ID,
}));

const SUBJECT_GRID = [
  ["Mathematics", "English", "Science", "Mathematics", "Social Sci."],
  ["English", "Mathematics", "Social Sci.", "Science", "Mathematics"],
  ["Science", "Hindi", "Mathematics", "English", "Computer"],
  ["Social Sci.", "Science", "English", "Hindi", "Science"],
  ["Computer", "Social Sci.", "Hindi", "Mathematics", "English"],
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const PERIODS = ["P1", "P2", "P3", "P4", "P5"];

function buildTimetable() {
  // grid[period][day] = slot
  const grid = {};
  PERIODS.forEach((p, pi) => {
    grid[p] = {};
    DAYS.forEach((d, di) => {
      grid[p][d] = {
        subject: SUBJECT_GRID[pi][di],
        room: `Room 20${pi + 1}`,
        staffId: DEMO_STAFF[di % 4].id,
        staffName: DEMO_STAFF[di % 4].name,
      };
    });
  });
  return grid;
}

export const DEMO_TIMETABLE = buildTimetable();

export const DEMO_SETTINGS = {
  id: "settings-1",
  schoolId: DEMO_SCHOOL_ID,
  schoolName: DEMO_SCHOOL.name,
  academicSession: "2024-2025",
  term: 2,
  grading: "CGPA",
  days: DAYS,
  periods: PERIODS.map((label, i) => ({
    label,
    time: ["08:00 - 08:45", "08:50 - 09:35", "09:40 - 10:25", "10:45 - 11:30", "11:35 - 12:20"][i],
  })),
  attendanceThreshold: 75,
  lateMarkAfter: "08:15",
  currency: "INR",
  timezone: "Asia/Kolkata",
};

export const DEMO_EVENTS = [
  ["Annual Sports Day", "Inter-house athletics and team games", "Event", 12],
  ["Parent Teacher Meeting", "Term 2 PTM for all classes", "Event", 4],
  ["Science Exhibition", "Inter-class science projects on display", "Event", 27],
  ["Republic Day", "Flag hoisting and cultural programme", "Holiday", 18],
  ["Winter Break", "School closed for winter vacation", "Holiday", 34],
  ["Foundation Day", "School founding day celebration", "Event", -8],
].map(([title, sub, type, offset], i) => ({
  id: `event-${i + 1}`,
  title,
  sub,
  name: title,
  type,
  date: dateFromNow(offset),
  startDate: dateFromNow(offset),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_NOTICES = [
  ["Fee payment reminder", "Please clear Term 2 dues before the end of this month. Payments can be made at the front office or online.", "all"],
  ["Parent Teacher Meeting", "PTM for Classes 8 to 10 is scheduled this Friday from 9:00 AM to 1:00 PM.", "class"],
  ["Annual Sports Day", "Students participating in track events should report to the ground by 7:30 AM.", "all"],
  ["Library timings update", "The library will remain open until 5:00 PM on weekdays during the exam season.", "all"],
].map(([title, body, audience], i) => ({
  id: `notice-${i + 1}`,
  title,
  body,
  audience,
  cls: audience === "class" ? "8" : null,
  section: audience === "class" ? "A" : null,
  createdByName: "School Office",
  createdAt: daysFromNow(-(i + 1) * 2).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_FEE_COMPONENTS = [
  ["Tuition Fee", "TUITION", "Annual"],
  ["Registration Fee", "REG", "One-Time"],
  ["Development Fund", "DEVFUND", "Annual"],
  ["Examination Fee", "EXAM", "Annual"],
  ["Sports Fee", "SPORTS", "Annual"],
  ["Library Fee", "LIB", "Annual"],
].map(([name, code, type], i) => ({ id: `feecomp-${i + 1}`, name, code, type, schoolId: DEMO_SCHOOL_ID }));

export const DEMO_FEE_STRUCTURES = ["6", "7", "8", "9", "10", "11", "12"].map((cls, i) => ({
  id: `feestruct-${i + 1}`,
  cls,
  session: "2024-2025",
  amount: 22000 + i * 1000,
  schoolId: DEMO_SCHOOL_ID,
}));

function buildFeeLedger() {
  const rows = [];
  DEMO_STUDENTS.forEach((s, si) => {
    ["Term 1", "Term 2"].forEach((term, ti) => {
      const amount = Number(DEMO_FEE_STRUCTURES.find((f) => f.cls === s.cls)?.amount || 22000) / 2;
      const paid = (si + ti) % 4 === 0 ? 0 : (si + ti) % 3 === 0 ? Math.round(amount * 0.5) : amount;
      const status = paid === 0 ? "UNPAID" : paid < amount ? "PARTIAL" : "PAID";
      rows.push({
        id: `ledger-${si + 1}-${ti + 1}`,
        studentId: s.id,
        student: s,
        session: "2024-2025",
        term,
        amount,
        paid,
        balance: amount - paid,
        dueDate: dateFromNow(ti === 0 ? -45 : 25),
        status,
        schoolId: DEMO_SCHOOL_ID,
      });
    });
  });
  return rows;
}

export const DEMO_FEE_LEDGER = buildFeeLedger();

export const DEMO_PAYMENTS = DEMO_FEE_LEDGER.filter((l) => l.paid > 0).map((l, i) => ({
  id: `payment-${i + 1}`,
  studentId: l.studentId,
  student: l.student,
  amount: l.paid,
  paymentMode: ["CASH", "ONLINE", "UPI", "CHEQUE"][i % 4],
  receiptNo: `RCP-VLPS-${String(i + 1).padStart(5, "0")}`,
  paidAt: dateFromNow(-(i % 40)),
  term: l.term,
  schoolId: DEMO_SCHOOL_ID,
}));

const LEDGER_BY_STUDENT = (studentId) => DEMO_FEE_LEDGER.filter((l) => l.studentId === studentId);
const PAYMENTS_BY_STUDENT = (studentId) => DEMO_PAYMENTS.filter((p) => p.studentId === studentId);

export const DEMO_ATTENDANCE_BY_STUDENT = {};

function buildExamReport(studentId, term = "Mid-Term") {
  const student = DEMO_STUDENTS.find((s) => s.id === studentId) || DEMO_STUDENTS[0];
  const subjects = SUBJECTS.map((subject, i) => {
    const maxMarks = 100;
    const marksObtained = 58 + ((student.roll * 7 + i * 5) % 39);
    const pct = (marksObtained / maxMarks) * 100;
    const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+" : pct >= 60 ? "B" : pct >= 50 ? "C" : "D";
    return {
      subject,
      marksObtained,
      maxMarks,
      grade,
      isEntered: true,
      remarks: pct >= 75 ? "Well prepared" : "Needs more practice",
    };
  });
  const total = subjects.reduce((sum, s) => sum + s.marksObtained, 0);
  const percentage = Math.round((total / (subjects.length * 100)) * 1000) / 10;
  const overallGrade = percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B+" : percentage >= 60 ? "B" : "C";
  return {
    student: {
      id: student.id,
      admNo: student.admNo,
      name: student.name,
      cls: student.cls,
      section: student.section,
      roll: student.roll,
    },
    session: "2024-2025",
    term,
    subjects,
    totalMarks: total,
    maxTotal: subjects.length * 100,
    percentage,
    overallGrade,
    gpa: (percentage / 10).toFixed(1),
    schoolName: DEMO_SCHOOL.name,
  };
}

export function buildStudentAttendance(studentId, month, year) {
  const now = new Date();
  const m = Number(month) || now.getMonth() + 1;
  const y = Number(year) || now.getFullYear();
  const daysInMonth = new Date(y, m, 0).getDate();
  const marks = {};
  let present = 0;
  let absent = 0;
  let late = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(y, m - 1, d).getDay();
    if (dow === 0) continue;
    const seed = (studentId.charCodeAt(studentId.length - 1) + d * 3) % 10;
    const code = seed === 0 ? "A" : seed === 1 ? "L" : "P";
    marks[d] = code;
    if (code === "P") present++;
    else if (code === "A") absent++;
    else late++;
  }
  const schoolDays = present + absent + late;
  return {
    month: m,
    year: y,
    daysInMonth,
    schoolDays,
    marks,
    summary: {
      present,
      absent,
      late,
      percent: schoolDays ? Math.round(((present + late) / schoolDays) * 100) : 0,
    },
  };
}

export const DEMO_STAFF_LIST_FOR_SELECT = DEMO_STAFF.filter((s) => s.jobTitle === "Teacher");

export const DEMO_ADMISSIONS = [
  ["Riya Kapoor", "6", "Neha Kapoor", "inquiry"],
  ["Arjun Malhotra", "9", "Sanjay Malhotra", "docs"],
  ["Zoya Khan", "1", "Imran Khan", "interaction"],
  ["Vivaan Patel", "11", "Hardik Patel", "enrolled"],
  ["Myra Singh", "8", "Alok Singh", "inquiry"],
  ["Advik Joshi", "7", "Prakash Joshi", "docs"],
].map(([name, classApplied, parentName, stage], i) => ({
  id: `inq-${i + 1}`,
  name,
  studentName: name,
  classApplied,
  cls: classApplied,
  parentName,
  guardianName: parentName,
  phone: `+91 98110 05${String(100 + i).slice(-3)}`,
  email: `inquiry${i + 1}@example.com`,
  prevSchool: "Sunrise Public School",
  stage,
  status: stage === "enrolled" ? "Enrolled" : "Active",
  createdAt: daysFromNow(-(10 - i)).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_TASKS = [
  ["Prepare term-end report", "Compile class-wise results for Term 2.", "HIGH", "PENDING", "Academics"],
  ["Update student records", "Verify parent contact details for new admissions.", "MEDIUM", "IN_PROGRESS", "Admin"],
  ["Organise sports equipment", "Check inventory before Annual Sports Day.", "MEDIUM", "PENDING", "Operations"],
  ["Review payroll sheets", "Validate December payroll before processing.", "HIGH", "COMPLETED", "Finance"],
  ["Update notice board", "Display PTM schedule and exam dates.", "LOW", "PENDING", "Admin"],
].map(([title, description, priority, status, category], i) => ({
  id: `task-${i + 1}`,
  title,
  description,
  priority,
  status,
  category,
  assigneeName: DEMO_STAFF[i % DEMO_STAFF.length].name,
  assignedByName: "Demo Principal",
  dueDate: dateFromNow(i + 2),
  createdAt: daysFromNow(-(i + 1)).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_LEAVE_REQUESTS = [
  ["Demo Teacher", "STAFF", "Sick", "PENDING", 2],
  ["Anjali Sharma", "STAFF", "Casual", "APPROVED", -6],
  ["Demo Boy", "STUDENT", "Sick", "PENDING", 1],
  ["Rohan Sen", "STAFF", "Privilege", "REJECTED", -12],
].map(([applicantName, applicantType, leaveType, status, offset], i) => ({
  id: `leave-${i + 1}`,
  applicantType,
  applicantName,
  applicantId: applicantType === "STAFF" ? DEMO_STAFF[i % 4].id : DEMO_STUDENTS[i % 2].id,
  roleOrClass: applicantType === "STAFF" ? "Teacher" : "8-A",
  leaveType,
  startDate: dateFromNow(offset),
  endDate: dateFromNow(offset + 1),
  totalDays: 2,
  reason: ["Medical appointment", "Family function", "Fever", "Travel plans"][i],
  status,
  actionBy: status === "PENDING" ? null : "Demo Principal",
  actionComment: status === "REJECTED" ? "Insufficient notice" : null,
  createdAt: daysFromNow(offset - 2).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_LEAVE_BALANCE = ["Sick", "Casual", "Earned", "Privilege"].flatMap((leaveType, i) =>
  DEMO_STAFF.slice(0, 4).map((s, j) => ({
    id: `lb-${i}-${j}`,
    staffId: s.id,
    staffName: s.name,
    year: new Date().getFullYear(),
    leaveType,
    entitled: [12, 14, 20, 18][i],
    used: (i + j) % 5,
  }))
);

export const DEMO_PAYROLL = DEMO_STAFF.flatMap((s, i) =>
  ["October 2024", "November 2024", "December 2024"].map((month, m) => {
    const allowances = Math.round(s.salary * 0.15);
    const deductions = Math.round(s.salary * 0.08);
    return {
      id: `pay-${i}-${m}`,
      staffId: s.id,
      staffCode: s.staffId,
      staffName: s.name,
      role: s.jobTitle,
      month,
      basicSalary: s.salary,
      allowances,
      deductions,
      netSalary: s.salary + allowances - deductions,
      status: m === 2 ? "PENDING" : "PAID",
      paymentDate: m === 2 ? null : dateFromNow(-30 + m * 5),
      paymentMode: "BANK_TRANSFER",
      schoolId: DEMO_SCHOOL_ID,
    };
  })
);

export const DEMO_FINANCE = [
  ["INCOME", "Tuition Fees", "Class 8 Term 1 fee collection", 420000],
  ["INCOME", "Transport Fees", "Bus route fee collection", 86000],
  ["INCOME", "Admissions", "New admission registration fees", 64000],
  ["EXPENSE", "Salaries", "November staff payroll", 385000],
  ["EXPENSE", "Maintenance", "Campus electrical maintenance", 42000],
  ["EXPENSE", "Utilities", "Water and electricity bill", 58000],
  ["EXPENSE", "Events", "Annual Sports Day arrangements", 35000],
].map(([type, category, title, amount], i) => ({
  id: `fin-${i + 1}`,
  type,
  category,
  title,
  amount,
  date: dateFromNow(-(i + 2) * 4),
  voucherNo: `${type === "INCOME" ? "INC" : "EXP"}-VLPS-${100 + i}`,
  paymentMethod: i % 2 ? "ONLINE" : "BANK_TRANSFER",
  recordedBy: "Finance Office",
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_FINANCE_SUMMARY = {
  totalCollected: 570000,
  totalIncome: 570000,
  totalExpense: 520000,
  netBalance: 50000,
  chart: [
    { month: "Jul", amount: 210000 },
    { month: "Aug", amount: 265000 },
    { month: "Sep", amount: 240000 },
    { month: "Oct", amount: 310000 },
    { month: "Nov", amount: 285000 },
    { month: "Dec", amount: 570000 },
  ],
};

export const DEMO_CERTIFICATES = [
  ["Demo Boy", "Transfer Certificate", "ISSUED"],
  ["Demo Girl", "Character Certificate", "ISSUED"],
  ["Xyz Kumar", "Bonafide Certificate", "PENDING"],
  ["Abc Sharma", "Merit Certificate", "ISSUED"],
  ["John Doe", "Bonafide Certificate", "PENDING"],
].map(([studentName, type, status], i) => ({
  id: `cert-${i + 1}`,
  studentId: DEMO_STUDENTS[i].id,
  admNo: DEMO_STUDENTS[i].admNo,
  studentName,
  cls: DEMO_STUDENTS[i].cls,
  section: DEMO_STUDENTS[i].section,
  type,
  certificateNo: `VLPS-CERT-${String(i + 1).padStart(4, "0")}`,
  issueDate: status === "ISSUED" ? dateFromNow(-(i + 3)) : null,
  status,
  conduct: "Good",
  remarks: status === "ISSUED" ? "Issued as per policy" : "Awaiting approval",
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_DIARY = DEMO_STUDENTS.slice(0, 8).map((s, i) => ({
  id: `diary-${i + 1}`,
  cls: s.cls,
  section: s.section,
  subject: SUBJECTS[i % SUBJECTS.length],
  note: [
    "Completed the worksheet on fractions and discussed real-life examples.",
    "Chapter revised with practice questions on comprehension.",
    "Group activity on the water cycle; students presented their models.",
    "Map work on Indian states and capitals.",
  ][i % 4],
  homework: "Solve exercise 5.2 (Q1-Q10) and revise today's notes.",
  authorName: DEMO_STAFF[i % 4].name,
  authorId: DEMO_STAFF[i % 4].id,
  createdAt: daysFromNow(-i).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_HOMEWORK = DEMO_STUDENTS.slice(0, 8).map((s, i) => ({
  id: `hw-${i + 1}`,
  cls: s.cls,
  section: s.section,
  subject: SUBJECTS[i % SUBJECTS.length],
  title: ["Assignment: Equations", "Essay on Environment", "Chapter Revision", "Practical Lab Report"][i % 4],
  description: "Complete in your notebook and submit before the due date.",
  dueDate: dateFromNow(i + 1),
  assignedByName: DEMO_STAFF[i % 4].name,
  assignedById: DEMO_STAFF[i % 4].id,
  createdAt: daysFromNow(-i).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_HOMEWORK_SUBMISSIONS = DEMO_HOMEWORK.flatMap((hw, i) =>
  DEMO_STUDENTS.slice(0, 4).map((s, j) => ({
    id: `sub-${i}-${j}`,
    homeworkId: hw.id,
    studentId: s.id,
    studentName: s.name,
    status: j % 3 === 0 ? "Pending" : "Submitted",
    submittedAt: j % 3 === 0 ? null : daysFromNow(-1).toISOString(),
  }))
);

export const DEMO_SYLLABUS = SUBJECTS.flatMap((subject, si) =>
  ["8", "9", "10"].flatMap((cls, ci) =>
    [1, 2].map((t) => ({
      id: `syl-${si}-${ci}-${t}`,
      subject,
      cls,
      section: "A",
      topicName: `${subject} - Chapter ${t + 1}`,
      targetDate: dateFromNow(10 + ci * 5 + t),
      status: (si + ci + t) % 3 === 0 ? "COMPLETED" : "PENDING",
      progress: (si + ci + t) % 3 === 0 ? 100 : 40,
      schoolId: DEMO_SCHOOL_ID,
    }))
  )
);

export const DEMO_ALBUMS = [
  ["Annual Sports Day 2024", "Highlights from our inter-house athletics meet."],
  ["Science Exhibition", "Young innovators showcase their projects."],
  ["Independence Day", "Flag hoisting and cultural performances."],
  ["Art & Craft Week", "Creative work by students of all classes."],
].map(([name, description], i) => ({
  id: `album-${i + 1}`,
  title: name,
  name,
  description,
  photoCount: 4,
  photos: [
    { id: `photo-${i}-1`, url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=60", caption: "Opening ceremony" },
    { id: `photo-${i}-2`, url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=60", caption: "Students in action" },
    { id: `photo-${i}-3`, url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=60", caption: "Class activity" },
    { id: `photo-${i}-4`, url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=60", caption: "Campus moments" },
  ],
  createdAt: daysFromNow(-(i + 5) * 6).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_BOOKS = [
  ["Mathematics Textbook Vol 1", "R.K. Verma", "Textbook"],
  ["Physics Essentials", "Neeraj Sinha", "Reference"],
  ["Chemistry in Context", "Anita Deshpande", "Textbook"],
  ["Biology Explorer", "Meera Nair", "Reference"],
  ["English Grammar & Composition", "David Hall", "Textbook"],
  ["World History", "Rohit Mehra", "Non-fiction"],
  ["The Jungle Book", "Rudyard Kipling", "Fiction"],
  ["Computer Science Basics", "Priya Ananth", "Textbook"],
].map(([title, author, category], i) => ({
  id: `book-${i + 1}`,
  isbn: `VLPS-${String(i + 1).padStart(4, "0")}`,
  title,
  author,
  category,
  totalCopies: 8 + (i % 5),
  availableCopies: 3 + (i % 4),
  location: `Shelf-${(i % 8) + 1}`,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_BOOK_ISSUES = DEMO_STUDENTS.slice(0, 5).map((s, i) => ({
  id: `issue-${i + 1}`,
  bookId: DEMO_BOOKS[i].id,
  book: DEMO_BOOKS[i],
  studentId: s.id,
  studentName: s.name,
  issueDate: dateFromNow(-(i + 4)),
  dueDate: dateFromNow(4 - i),
  returnDate: i % 2 === 0 ? dateFromNow(-i) : null,
  status: i % 2 === 0 ? "RETURNED" : "ISSUED",
  fineAmount: i % 2 === 0 ? 0 : 10,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_ROUTES = [
  ["Route A", ["Sector 32", "Galleria", "Tower 7", "School"]],
  ["Route B", ["Old Fort Colony", "City Center", "Lake Park", "School"]],
  ["Route C", ["University Road", "Model Town", "Green Hills", "School"]],
  ["Route D", ["Railway Colony", "Bus Stand", "Jharsa Chowk", "School"]],
].map(([name, stops], i) => ({
  id: `route-${i + 1}`,
  name,
  stops: stops.map((s, j) => ({ name: s, time: ["07:30", "07:45", "08:00", "08:20"][j] })),
  assignedStudents: 12 + i * 7,
  vehicle: `VLPS-${1000 + i}`,
  assignments: DEMO_STUDENTS.slice(i, i + 3).map((s, j) => ({
    id: `assign-${i}-${j}`,
    studentId: s.id,
    studentName: s.name,
    admNo: s.admNo,
    stopName: stops[j] || stops[0],
    monthlyFee: 800,
  })),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_VEHICLES = [
  ["VLPS-1000", "Bus", 48, "Ramesh Yadav"],
  ["VLPS-1001", "Bus", 48, "Suresh Kumar"],
  ["VLPS-1002", "Van", 24, "Mahesh Singh"],
].map(([plateNumber, type, capacity, driverName], i) => ({
  id: `vehicle-${i + 1}`,
  plateNumber,
  type,
  capacity,
  driverName,
  driverPhone: `+91 98110 06${String(100 + i).slice(-3)}`,
  permitExpiry: dateFromNow(120),
  insuranceExpiry: dateFromNow(90),
  status: "Active",
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_VISITORS = [
  ["Rakesh Kumar", "Parent Meeting", "CHECKED_OUT"],
  ["Neha Kapoor", "Fee Inquiry", "CHECKED_IN"],
  ["Imran Khan", "Meeting Principal", "CHECKED_OUT"],
  ["Priya Sharma", "Deliver Documents", "CHECKED_IN"],
].map(([name, purpose, status], i) => ({
  id: `visitor-${i + 1}`,
  name,
  phone: `+91 98110 07${String(100 + i).slice(-3)}`,
  purpose,
  hostStaffName: DEMO_STAFF[i % DEMO_STAFF.length].name,
  checkInTime: daysFromNow(-i).toISOString(),
  checkOutTime: status === "CHECKED_OUT" ? daysFromNow(-i).toISOString() : null,
  status,
  approvalStatus: "APPROVED",
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_GATE_PASSES = DEMO_STUDENTS.slice(0, 4).map((s, i) => ({
  id: `pass-${i + 1}`,
  passNo: `GP-VLPS-${String(100 + i)}`,
  studentId: s.id,
  studentName: s.name,
  admNo: s.admNo,
  cls: s.cls,
  section: s.section,
  passType: i % 2 ? "EXIT" : "PICKUP",
  reason: "Medical appointment",
  status: i === 3 ? "CANCELLED" : "ACTIVE",
  validFrom: daysFromNow(-1).toISOString(),
  validUntil: daysFromNow(1).toISOString(),
  token: `demo-pass-token-${i + 1}`,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_GUARDIANS = DEMO_STUDENTS.slice(0, 6).map((s, i) => ({
  id: `guardian-${i + 1}`,
  studentId: s.id,
  studentName: s.name,
  name: s.fatherName,
  relation: "Father",
  phone: s.fatherPhone,
  authorizedForPickup: true,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_HOST_MAPPINGS = DEMO_STAFF.slice(0, 4).map((s, i) => ({
  id: `host-${i + 1}`,
  staffId: s.id,
  staffName: s.name,
  department: s.dept,
  room: `Block ${String.fromCharCode(65 + i)}`,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_NOTIFICATIONS = [
  ["New visitor checked in", "Neha Kapoor is at the front desk for a fee inquiry.", "/front-office"],
  ["Pickup approval pending", "Guardian pickup verification for Demo Boy is waiting.", "/front-office"],
  ["Leave request submitted", "Demo Teacher applied for 2 days sick leave.", "/leave"],
  ["Fee payment received", "Term 2 payment recorded for Demo Girl.", "/fees"],
].map(([title, body, link], i) => ({
  id: `notif-${i + 1}`,
  title,
  body,
  link,
  read: i > 1,
  actorName: "Front Office",
  createdAt: daysFromNow(-i).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_INVENTORY = [
  ["Whiteboard Markers", "Stationery", 240, 20],
  ["Printer Paper (reams)", "Stationery", 8, 15],
  ["Sport Balls", "Sports", 40, 10],
  ["Microscopes", "Lab", 12, 3],
  ["Desktop Computers", "Electronics", 25, 5],
  ["Projectors", "Electronics", 2, 4],
  ["Desks", "Furniture", 120, 20],
  ["First Aid Kits", "Medical", 20, 5],
].map(([name, category, currentStock, reorderLevel], i) => ({
  id: `item-${i + 1}`,
  name,
  category,
  currentStock,
  reorderLevel,
  unit: "pcs",
  unitPrice: 100 + i * 250,
  location: `Store ${(i % 5) + 1}`,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_BUILDINGS = [
  ["Boys Hostel", "Hostel", 3],
  ["Girls Hostel", "Hostel", 3],
  ["Residential Block", "Hostel", 4],
].map(([name, type, floors], i) => ({
  id: `building-${i + 1}`,
  name,
  type,
  floors,
  roomCount: 18,
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_ROOMS = DEMO_BUILDINGS.flatMap((b, bi) =>
  [1, 2, 3, 4].map((n) => ({
    id: `room-${bi}-${n}`,
    buildingId: b.id,
    buildingName: b.name,
    floor: n % 2 ? 1 : 2,
    roomNumber: `${n}0${(n % 6) + 1}`,
    bedCount: 2,
    occupiedBeds: n % 3,
    roomType: bi === 2 ? "Premium" : "Standard",
    status: n % 3 === 0 ? "AVAILABLE" : "OCCUPIED",
    assignments: [],
    schoolId: DEMO_SCHOOL_ID,
  }))
);

export const DEMO_MAINTENANCE = [
  ["Leaking tap in washroom", "Building B, Room 201", "PENDING"],
  ["Ceiling fan not working", "Building A, Room 103", "IN_PROGRESS"],
  ["Broken window pane", "Building C, Room 301", "RESOLVED"],
].map(([title, location, status], i) => ({
  id: `maint-${i + 1}`,
  title,
  description: title,
  location,
  priority: i === 0 ? "HIGH" : "MEDIUM",
  status,
  reportedByName: "Warden",
  createdAt: daysFromNow(-(i + 2)).toISOString(),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_COPY_CHECK_BATCHES = [
  ["Mathematics", "8", "A", 40, 34, "IN_PROGRESS"],
  ["English", "9", "B", 40, 40, "COMPLETED"],
  ["Science", "10", "A", 40, 18, "IN_PROGRESS"],
  ["Hindi", "8", "A", 40, 5, "PENDING"],
].map(([subject, cls, section, totalCopies, completedCount, status], i) => ({
  id: `batch-${i + 1}`,
  subject,
  cls,
  section,
  term: "Term 2",
  totalCopies,
  completedCount,
  assignedToName: DEMO_STAFF[i % 4].name,
  dueDate: dateFromNow(i + 2),
  status,
  entries: DEMO_STUDENTS.slice(0, 3).map((s, j) => ({
    id: `entry-${i}-${j}`,
    studentId: s.id,
    studentName: s.name,
    marks: 78 + j * 5,
    maxMarks: 100,
    checkedAt: daysFromNow(-1).toISOString(),
  })),
  schoolId: DEMO_SCHOOL_ID,
}));

export const DEMO_INQUIRIES = DEMO_ADMISSIONS;

export const DEMO_SUPPORT_STATS = {
  schools: DEMO_SCHOOLS.length,
  students: DEMO_STUDENTS.length,
  staff: DEMO_STAFF.length,
  users: DEMO_STUDENTS.length + DEMO_STAFF.length,
  activeSchools: DEMO_SCHOOLS.length,
  totalSchools: DEMO_SCHOOLS.length,
  totalStudents: DEMO_STUDENTS.length,
  totalStaff: DEMO_STAFF.length,
};

export const DEMO_DASHBOARD = {
  stats: {
    students: DEMO_STUDENTS.length,
    staff: DEMO_STAFF.length,
    teachers: 4,
    classes: 4,
    attendanceMarkedToday: 10,
    attendancePending: 2,
    schools: DEMO_SCHOOLS.length,
    teacherAccounts: 4,
    parentAccounts: DEMO_STUDENTS.length,
    totalStudents: DEMO_STUDENTS.length,
    totalStaff: DEMO_STAFF.length,
  },
  school: {
    id: DEMO_SCHOOL_ID,
    name: DEMO_SCHOOL.name,
    session: DEMO_SCHOOL.session,
    board: DEMO_SCHOOL.board,
  },
  recentActivity: DEMO_NOTIFICATIONS,
  upcomingEvents: DEMO_EVENTS,
};

// ---------------------------------------------------------------------------
// Endpoint resolution
// ---------------------------------------------------------------------------

const ok = (data) => data;

function studentById(id) {
  return DEMO_STUDENTS.find((s) => s.id === id || s.admNo === id) || null;
}

function staffById(id) {
  return DEMO_STAFF.find((s) => s.id === id || s.staffId === id) || null;
}

export function resolveDemoGet(url) {
  const [rawPath, rawQuery = ""] = String(url).split("?");
  const path = rawPath.replace(/^\/api/, "").replace(/\/+$/, "") || "/";
  const q = new URLSearchParams(rawQuery);

  // Auth / session
  if (path === "/auth/me") return ok({ user: DEMO_USER });

  // Dashboard & schools
  if (path === "/dashboard") return ok(DEMO_DASHBOARD);
  if (path === "/schools") return ok({ schools: DEMO_SCHOOLS });
  if (/^\/schools\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    return ok({ school: DEMO_SCHOOLS.find((s) => s.id === id || s.code === id) || DEMO_SCHOOLS[0] });
  }

  // Students
  if (path === "/students") {
    const search = (q.get("search") || "").toLowerCase();
    const cls = q.get("cls");
    const section = q.get("section");
    const status = q.get("status");
    const list = DEMO_STUDENTS.filter((s) => {
      if (search && !`${s.name} ${s.admNo} ${s.roll}`.toLowerCase().includes(search)) return false;
      if (cls && cls !== "all" && String(s.cls) !== String(cls)) return false;
      if (section && section !== "all" && s.section !== section) return false;
      if (status && status !== "all" && s.status.toLowerCase() !== status.toLowerCase()) return false;
      return true;
    });
    return ok({ students: list, total: list.length });
  }
  if (/^\/students\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    const student = studentById(id);
    return student ? ok({ student }) : ok({ student: null });
  }

  // Staff
  if (path === "/staff") {
    const search = (q.get("search") || "").toLowerCase();
    const dept = q.get("dept");
    const status = q.get("status");
    const list = DEMO_STAFF.filter((s) => {
      if (search && !`${s.name} ${s.staffId}`.toLowerCase().includes(search)) return false;
      if (dept && dept !== "all" && s.dept !== dept) return false;
      if (status && status !== "all" && s.status !== status) return false;
      return true;
    });
    return ok({ staff: list, total: list.length });
  }
  if (/^\/staff\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    const staff = staffById(id);
    return staff ? ok({ staff }) : ok({ staff: null });
  }

  // Timetable
  if (path === "/timetable") return ok({ grid: DEMO_TIMETABLE });
  if (path === "/timetable/teacher") {
    return ok({ grid: DEMO_TIMETABLE, entries: [] });
  }

  // Attendance
  if (path === "/attendance") {
    const cls = q.get("cls") || "8";
    const section = q.get("section") || "A";
    const roster = DEMO_STUDENTS.filter((s) => s.cls === cls && s.section === section).map((s, i) => ({
      studentId: s.id,
      admNo: s.admNo,
      name: s.name,
      roll: s.roll,
      cls: s.cls,
      section: s.section,
      status: i === 3 ? "A" : i === 5 ? "L" : "P",
    }));
    // Fall back to a full roster so every class view has data to explore.
    if (roster.length === 0) {
      DEMO_STUDENTS.slice(0, 6).forEach((s, i) => {
        roster.push({
          studentId: s.id,
          admNo: s.admNo,
          name: s.name,
          roll: i + 1,
          cls,
          section,
          status: i === 2 ? "A" : "P",
        });
      });
    }
    return ok({ roster, cls, section, date: q.get("date") || dateFromNow(0) });
  }
  if (path === "/attendance/student") {
    return ok(buildStudentAttendance(q.get("studentId") || "stu-1", q.get("month"), q.get("year")));
  }

  // Examination
  if (path === "/examination") {
    const cls = q.get("cls") || "8";
    const section = q.get("section") || "A";
    const subject = q.get("subject") || "Mathematics";
    let list = DEMO_STUDENTS.filter((s) => s.cls === cls && s.section === section);
    if (list.length === 0) list = DEMO_STUDENTS.slice(0, 6);
    const students = list.map((s, i) => {
      const marksObtained = 62 + ((s.roll * 7 + subject.length) % 33);
      const pct = marksObtained;
      const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+" : pct >= 60 ? "B" : "C";
      return {
        studentId: s.id,
        id: s.id,
        admNo: s.admNo,
        name: s.name,
        roll: s.roll || i + 1,
        cls: s.cls,
        section: s.section,
        marks: marksObtained,
        marksObtained,
        maxMarks: 100,
        grade,
      };
    });
    return ok({ students, subjects: DEMO_SUBJECTS });
  }
  if (path === "/examination/report-card") {
    return ok(buildExamReport(q.get("studentId") || "stu-1", q.get("term") || "Mid-Term"));
  }

  // Settings, events, subjects
  if (path === "/settings") return ok({ settings: DEMO_SETTINGS });
  if (path === "/settings/events") {
    const type = q.get("type");
    const events = type && type !== "all" ? DEMO_EVENTS.filter((e) => e.type.toLowerCase() === type.toLowerCase()) : DEMO_EVENTS;
    return ok({ events });
  }
  if (path === "/settings/subjects") return ok({ subjects: DEMO_SUBJECTS });

  // Fees
  if (path === "/fees/components") return ok({ components: DEMO_FEE_COMPONENTS });
  if (path === "/fees/structures") return ok({ structures: DEMO_FEE_STRUCTURES });
  if (path === "/fees/ledger") {
    const cls = q.get("cls");
    const status = q.get("status");
    let ledger = DEMO_FEE_LEDGER;
    if (cls && cls !== "all") ledger = ledger.filter((l) => String(l.student.cls) === String(cls));
    if (status && status !== "all") ledger = ledger.filter((l) => l.status === status.toUpperCase());
    return ok({ ledger, entries: ledger, payments: DEMO_PAYMENTS });
  }
  if (path === "/fees/summary") {
    const totalCollected = DEMO_FEE_LEDGER.reduce((sum, l) => sum + l.paid, 0);
    const totalDue = DEMO_FEE_LEDGER.reduce((sum, l) => sum + (l.amount - l.paid), 0);
    return ok({
      totalCollected,
      totalDue,
      overdueCount: DEMO_FEE_LEDGER.filter((l) => l.status === "UNPAID").length,
      paidCount: DEMO_FEE_LEDGER.filter((l) => l.status === "PAID").length,
      partialCount: DEMO_FEE_LEDGER.filter((l) => l.status === "PARTIAL").length,
    });
  }
  if (/^\/fees\/students\/[^/]+$/.test(path)) {
    const id = decodeURIComponent(path.split("/").pop());
    return ok({ ledger: LEDGER_BY_STUDENT(id), payments: PAYMENTS_BY_STUDENT(id) });
  }
  if (/^\/fees\/receipt\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    const payment = DEMO_PAYMENTS.find((p) => p.id === id) || DEMO_PAYMENTS[0];
    return ok({ payment });
  }

  // Payroll & finance
  if (path === "/payroll") return ok({ records: DEMO_PAYROLL, payroll: DEMO_PAYROLL });
  if (path === "/finance") return ok({ records: DEMO_FINANCE });
  if (path === "/finance/summary") return ok(DEMO_FINANCE_SUMMARY);

  // Certificates
  if (path === "/certificates") return ok({ records: DEMO_CERTIFICATES });

  // Communication
  if (path === "/communication") return ok({ notices: DEMO_NOTICES });

  // Tasks
  if (path === "/tasks") {
    const status = q.get("status");
    const priority = q.get("priority");
    const category = q.get("category");
    const search = (q.get("search") || "").toLowerCase();
    let tasks = DEMO_TASKS;
    if (status && status !== "all") tasks = tasks.filter((t) => t.status === status);
    if (priority && priority !== "all") tasks = tasks.filter((t) => t.priority === priority);
    if (category && category !== "all") tasks = tasks.filter((t) => t.category === category);
    if (search) tasks = tasks.filter((t) => t.title.toLowerCase().includes(search));
    return ok({ tasks, total: tasks.length });
  }

  // Leave
  if (path === "/leave/balance") {
    const staffId = q.get("staffId");
    const balances = staffId ? DEMO_LEAVE_BALANCE.filter((b) => b.staffId === staffId) : DEMO_LEAVE_BALANCE;
    return ok({ balances, balancesByType: balances });
  }
  if (path === "/leave") return ok({ records: DEMO_LEAVE_REQUESTS, requests: DEMO_LEAVE_REQUESTS });

  // Syllabus
  if (path === "/syllabus/dashboard") {
    const classes = ["8", "9", "10"];
    return ok({
      dashboard: classes.map((cls) => {
        const topics = DEMO_SYLLABUS.filter((t) => t.cls === cls);
        const completedTopics = topics.filter((t) => t.status === "COMPLETED").length;
        const totalTopics = topics.length;
        const subjectStats = SUBJECTS.filter((sub) => topics.some((t) => t.subject === sub)).map((subject) => {
          const subjectTopics = topics.filter((t) => t.subject === subject);
          const completed = subjectTopics.filter((t) => t.status === "COMPLETED").length;
          return {
            subject,
            completed,
            total: subjectTopics.length,
            percent: subjectTopics.length ? Math.round((completed / subjectTopics.length) * 100) : 0,
          };
        });
        return {
          cls,
          section: "A",
          completedTopics,
          totalTopics,
          overallPercent: totalTopics ? Math.round((completedTopics / totalTopics) * 100) : 0,
          subjects: subjectStats,
        };
      }),
    });
  }
  if (path === "/syllabus") {
    const cls = q.get("cls");
    const subject = q.get("subject");
    let topics = DEMO_SYLLABUS;
    if (cls && cls !== "all") topics = topics.filter((t) => t.cls === cls);
    if (subject && subject !== "all") topics = topics.filter((t) => t.subject === subject);
    return ok({ topics });
  }

  // Gallery
  if (path === "/gallery") return ok({ albums: DEMO_ALBUMS });
  if (/^\/gallery\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    return ok({ album: DEMO_ALBUMS.find((a) => a.id === id) || DEMO_ALBUMS[0] });
  }

  // Library
  if (path === "/library/issues") return ok({ issues: DEMO_BOOK_ISSUES });
  if (path === "/library") {
    const search = (q.get("search") || "").toLowerCase();
    const category = q.get("category");
    let books = DEMO_BOOKS;
    if (search) books = books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(search));
    if (category && category !== "all") books = books.filter((b) => b.category === category);
    return ok({ books });
  }

  // Transport
  if (path === "/transport/routes") return ok({ routes: DEMO_ROUTES });
  if (/^\/transport\/routes\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    return ok({ route: DEMO_ROUTES.find((r) => r.id === id) || DEMO_ROUTES[0] });
  }
  if (path === "/transport/vehicles") return ok({ vehicles: DEMO_VEHICLES });

  // Front office
  if (path === "/frontoffice/visitors") {
    const status = q.get("status");
    let visitors = DEMO_VISITORS;
    if (status && status !== "all") visitors = visitors.filter((v) => v.status === status);
    return ok({ visitors });
  }
  if (path === "/frontoffice/gate-passes") return ok({ gatePasses: DEMO_GATE_PASSES });
  if (/^\/frontoffice\/gate-passes\/[^/]+$/.test(path)) return ok({ gatePass: DEMO_GATE_PASSES[0] });
  if (path === "/frontoffice/guardians") {
    const studentId = q.get("studentId");
    const guardians = studentId ? DEMO_GUARDIANS.filter((g) => g.studentId === studentId) : DEMO_GUARDIANS;
    return ok({ guardians });
  }
  if (path === "/frontoffice/host-mappings") return ok({ hostMappings: DEMO_HOST_MAPPINGS });
  if (path === "/frontoffice/notifications") return ok({ notifications: DEMO_NOTIFICATIONS });
  if (path === "/frontoffice/public/config") return ok({ schoolName: DEMO_SCHOOL.name, studentsEnabled: true, visitorPurpose: [] });
  if (path === "/frontoffice/public/students") {
    const search = (q.get("q") || "").toLowerCase();
    const students = DEMO_STUDENTS.filter((s) => `${s.name} ${s.admNo}`.toLowerCase().includes(search)).slice(0, 10);
    return ok({ students });
  }
  if (/^\/frontoffice\/public\/visitors\/[^/]+\/status$/.test(path)) {
    return ok({ visitor: { id: "visitor-demo", name: "Demo Visitor", status: "CHECKED_IN", approvalStatus: "APPROVED" } });
  }
  if (path === "/frontoffice/public/gate-passes/verify") {
    return ok({ valid: true, pass: DEMO_GATE_PASSES[0] });
  }

  // Inventory
  if (path === "/inventory/low-stock") {
    return ok({ items: DEMO_INVENTORY.filter((i) => i.currentStock <= i.reorderLevel) });
  }
  if (path === "/inventory") {
    const search = (q.get("search") || "").toLowerCase();
    const category = q.get("category");
    let items = DEMO_INVENTORY;
    if (search) items = items.filter((i) => i.name.toLowerCase().includes(search));
    if (category && category !== "all") items = items.filter((i) => i.category === category);
    return ok({ items });
  }

  // Hostel
  if (path === "/hostel/buildings") return ok({ buildings: DEMO_BUILDINGS });
  if (path === "/hostel/rooms") {
    const buildingId = q.get("buildingId");
    const rooms = buildingId && buildingId !== "all" ? DEMO_ROOMS.filter((r) => r.buildingId === buildingId) : DEMO_ROOMS;
    return ok({ rooms });
  }
  if (path === "/hostel/maintenance") return ok({ requests: DEMO_MAINTENANCE });

  // Copy checking
  if (path === "/copychecking") return ok({ batches: DEMO_COPY_CHECK_BATCHES });

  // Diary & homework
  if (path === "/diary") {
    const cls = q.get("cls");
    const section = q.get("section");
    let entries = DEMO_DIARY;
    if (cls && cls !== "all") entries = entries.filter((e) => e.cls === cls);
    if (section && section !== "all") entries = entries.filter((e) => e.section === section);
    return ok({ entries });
  }
  if (/^\/homework\/[^/]+\/submissions$/.test(path)) {
    const id = path.split("/")[2];
    return ok({ submissions: DEMO_HOMEWORK_SUBMISSIONS.filter((s) => s.homeworkId === id) });
  }
  if (path === "/homework") {
    const cls = q.get("cls");
    const section = q.get("section");
    let homework = DEMO_HOMEWORK;
    if (cls && cls !== "all") homework = homework.filter((h) => h.cls === cls);
    if (section && section !== "all") homework = homework.filter((h) => h.section === section);
    return ok({ homework });
  }

  // Admissions
  if (path === "/admissions") return ok({ inquiries: DEMO_INQUIRIES, total: DEMO_INQUIRIES.length });
  if (/^\/admissions\/[^/]+$/.test(path)) return ok({ inquiry: DEMO_INQUIRIES[0] });

  // ID cards
  if (path === "/id-cards" || path === "/idcard") return ok({ students: DEMO_STUDENTS, cards: DEMO_STUDENTS });

  // Support console
  if (path === "/support/stats") return ok(DEMO_SUPPORT_STATS);
  if (path === "/support/schools") return ok({ schools: DEMO_SCHOOLS });
  if (/^\/support\/school\/[^/]+$/.test(path)) {
    const id = path.split("/").pop();
    const school = DEMO_SCHOOLS.find((s) => s.id === id || s.code === id) || DEMO_SCHOOL;
    return ok({ school, students: DEMO_STUDENTS, staff: DEMO_STAFF, stats: DEMO_SUPPORT_STATS });
  }

  // Anything else: safe empty payload (pages render their empty states).
  return ok({});
}

export const DEMO_LOGIN_MESSAGE = "This is a read-only demo. Sign in to make changes.";
