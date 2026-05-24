import { Student, FeeRecord, Donation, Expense, Staff } from "./types";

export const initialStudents: Student[] = [
  {
    id: "std-1",
    name: "Muhammad Ahmed",
    rollNo: "M-101",
    division: "Hifz (حفظ)",
    monthlyFee: 1500,
    pendingFee: 1000,
    guardianName: "Imran Khan",
    phone: "0300-1234567",
    joinDate: "2025-08-10"
  },
  {
    id: "std-2",
    name: "Zainab Bibi",
    rollNo: "M-102",
    division: "Nazra (ناظرہ)",
    monthlyFee: 1000,
    pendingFee: 0,
    guardianName: "Muhammad Bilal",
    phone: "0312-7654321",
    joinDate: "2026-01-15"
  },
  {
    id: "std-3",
    name: "Ali Raza",
    rollNo: "M-103",
    division: "Qaida (قاعدہ)",
    monthlyFee: 800,
    pendingFee: 800,
    guardianName: "Sajid Mahmood",
    phone: "0321-9876543",
    joinDate: "2026-03-01"
  }
];

export const initialFeeRecords: FeeRecord[] = [
  {
    id: "fee-1",
    studentId: "std-1",
    studentName: "Muhammad Ahmed",
    amount: 1500,
    month: "May 2026",
    date: "2026-05-05",
    status: "Paid",
    receiptNo: "REC-2026-001"
  },
  {
    id: "fee-2",
    studentId: "std-2",
    studentName: "Zainab Bibi",
    amount: 1000,
    month: "May 2026",
    date: "2026-05-06",
    status: "Paid",
    receiptNo: "REC-2026-002"
  },
  {
    id: "fee-3",
    studentId: "std-3",
    studentName: "Ali Raza",
    amount: 800,
    month: "April 2026",
    date: "2026-04-10",
    status: "Paid",
    receiptNo: "REC-2026-003"
  }
];

export const initialDonations: Donation[] = [
  {
    id: "don-1",
    donorName: "Haji Abdul Ghafoor",
    amount: 25000,
    phone: "0333-5551122",
    category: "General (عام)",
    date: "2026-05-12",
    receiptNo: "DON-2026-001"
  },
  {
    id: "don-2",
    donorName: "Anjum Shahzad",
    amount: 15000,
    phone: "0345-4443322",
    category: "Zakat (زکوٰۃ)",
    date: "2026-05-18",
    receiptNo: "DON-2026-002"
  }
];

export const initialExpenses: Expense[] = [
  {
    id: "exp-1",
    title: "Sui Gas & Electricity Bill",
    amount: 8500,
    category: "Utility (افادیت)",
    date: "2026-05-10",
    description: "Paid monthly utility bill of Madrasa secondary block."
  },
  {
    id: "exp-2",
    title: "Qari Muhammad Asif Salary",
    amount: 18000,
    category: "Salary (تنخواہ)",
    date: "2026-05-20",
    description: "Monthly salary payment for senior Hifz teacher."
  },
  {
    id: "exp-3",
    title: "Books & Stationeries",
    amount: 4500,
    category: "Books (کتب)",
    date: "2026-05-15",
    description: "Purchase of new Noorani Qaida booklets for new admissions."
  }
];

export const initialStaffList: Staff[] = [
  {
    id: "stf-1",
    name: "Qari Muhammad Asif",
    role: "Teacher (استاد)",
    salary: 18000,
    phone: "0300-9876543",
    attendanceToday: "Present"
  },
  {
    id: "stf-2",
    name: "Qari Abdul Rehman",
    role: "Teacher (استاد)",
    salary: 15000,
    phone: "0311-1237890",
    attendanceToday: "Present"
  },
  {
    id: "stf-3",
    name: "Molana Tariq Jameel",
    role: "Admin (ناظم)",
    salary: 22000,
    phone: "0322-5556677",
    attendanceToday: "Present"
  },
  {
    id: "stf-4",
    name: "Babu Ghulam (Chef)",
    role: "Chef (باورچی)",
    salary: 12000,
    phone: "0333-1112223",
    attendanceToday: "Not Marked"
  }
];
