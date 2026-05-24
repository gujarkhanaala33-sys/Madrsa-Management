export interface Student {
  id: string;
  name: string;
  rollNo: string;
  division: string; // 'Hifz' | 'Nazra' | 'Qaida' | 'Tajweed'
  monthlyFee: number;
  pendingFee: number;
  guardianName: string;
  phone: string;
  joinDate: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  month: string; // e.g., 'May 2026'
  date: string;
  status: 'Paid' | 'Pending';
  receiptNo: string;
}

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  phone: string;
  category: string; // 'Zakat' | 'General' | 'Sadqah' | 'Building' | 'Other'
  date: string;
  receiptNo: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string; // 'Salary' | 'Utility' | 'Maintenance' | 'Food' | 'Books' | 'Other'
  date: string;
  description: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string; // 'Teacher' | 'Admin' | 'Chef' | 'Guard'
  salary: number;
  phone: string;
  attendanceToday: 'Present' | 'Absent' | 'Not Marked';
}
