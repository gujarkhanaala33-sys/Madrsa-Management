import React, { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  HeartHandshake,
  DollarSign,
  UserCheck,
  Search,
  Bell,
  Sparkles,
  Plus,
  Trash2,
  Printer,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Info,
  Calendar,
  Phone,
  User,
  GraduationCap
} from "lucide-react";
import { Student, FeeRecord, Donation, Expense, Staff } from "./types";
import {
  initialStudents,
  initialFeeRecords,
  initialDonations,
  initialExpenses,
  initialStaffList
} from "./initialData";
import ReceiptModal from "./components/ReceiptModal";

export default function App() {
  // Locale State
  const [lang, setLang] = useState<"en" | "ur">(() => {
    const saved = localStorage.getItem("madrasa_lang");
    return saved === "en" || saved === "ur" ? saved : "ur"; // Default to Urdu like the draft
  });

  // Master Data States (from localstorage or defaults)
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("madrasa_students");
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [fees, setFees] = useState<FeeRecord[]>(() => {
    const saved = localStorage.getItem("madrasa_fees");
    return saved ? JSON.parse(saved) : initialFeeRecords;
  });

  const [donations, setDonations] = useState<Donation[]>(() => {
    const saved = localStorage.getItem("madrasa_donations");
    return saved ? JSON.parse(saved) : initialDonations;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("madrasa_expenses");
    return saved ? JSON.parse(saved) : initialExpenses;
  });

  const [staff, setStaff] = useState<Staff[]>(() => {
    const saved = localStorage.getItem("madrasa_staff");
    return saved ? JSON.parse(saved) : initialStaffList;
  });

  // Current tab state
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "students" | "fees" | "donations" | "expenses" | "staff"
  >("dashboard");

  // Search input state
  const [searchQuery, setSearchQuery] = useState("");

  // Receipt Modal State
  const [receiptData, setReceiptData] = useState<any>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  // Notifications State
  const [notifications, setNotifications] = useState<string[]>([
    "طالب علم محمد احمد کی ماہانہ فیس وصول ہو گئی۔",
    "حاجی عبدالغفور کی جانب سے 25,000 روپے کا عطیہ موصول ہوا۔",
    "اساتذہ کی تنخواہوں کی ادائیگی مکمل ہو گئی ہے۔"
  ]);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  // Form toggles/inputs
  const [showAddStudentForm, setShowAddStudentForm] = useState(false);
  const [showAddDonationForm, setShowAddDonationForm] = useState(false);
  const [showAddExpenseForm, setShowAddExpenseForm] = useState(false);
  const [showAddStaffForm, setShowAddStaffForm] = useState(false);
  const [showCollectFeeForm, setShowCollectFeeForm] = useState(false);

  // New Student Inputs
  const [newStudent, setNewStudent] = useState({
    name: "",
    rollNo: "",
    division: "Hifz (حفظ)",
    monthlyFee: 1000,
    guardianName: "",
    phone: "",
    joinDate: new Date().toISOString().split("T")[0]
  });

  // New Donation Inputs
  const [newDonation, setNewDonation] = useState({
    donorName: "",
    amount: 1000,
    phone: "",
    category: "General (عام)",
    date: new Date().toISOString().split("T")[0]
  });

  // New Expense Inputs
  const [newExpense, setNewExpense] = useState({
    title: "",
    amount: 500,
    category: "Utility (افادیت)",
    date: new Date().toISOString().split("T")[0],
    description: ""
  });

  // New Staff Inputs
  const [newStaff, setNewStaff] = useState({
    name: "",
    role: "Teacher (استاد)",
    salary: 15000,
    phone: "",
    attendanceToday: "Not Marked" as "Present" | "Absent" | "Not Marked"
  });

  // Fee Collection Inputs
  const [collectFee, setCollectFee] = useState({
    studentId: "",
    amount: 1000,
    month: "May 2026",
    date: new Date().toISOString().split("T")[0]
  });

  // Sync to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem("madrasa_lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("madrasa_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("madrasa_fees", JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    localStorage.setItem("madrasa_donations", JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem("madrasa_expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("madrasa_staff", JSON.stringify(staff));
  }, [staff]);

  const isUrdu = lang === "ur";

  // Financial calculations
  const totalDonationsAmount = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalFeesPaidAmount = fees.filter(f => f.status === "Paid").reduce((sum, f) => sum + f.amount, 0);
  const overallIncome = totalDonationsAmount + totalFeesPaidAmount;

  const totalExpensesAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalPendingFees = students.reduce((sum, s) => sum + s.pendingFee, 0);

  // Inline Handlers
  const handleAddStudent = (e: FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.rollNo) return;

    const added: Student = {
      id: "std-" + Date.now(),
      name: newStudent.name,
      rollNo: newStudent.rollNo,
      division: newStudent.division,
      monthlyFee: Number(newStudent.monthlyFee),
      pendingFee: Number(newStudent.monthlyFee), // Initial pending fee is their monthly fee
      guardianName: newStudent.guardianName,
      phone: newStudent.phone,
      joinDate: newStudent.joinDate
    };

    setStudents(prev => [added, ...prev]);
    // Notify
    setNotifications(prev => [
      isUrdu 
        ? `نیا طالب علم "${newStudent.name}" کامیابی سے شامل کر دیا گیا۔` 
        : `New student "${newStudent.name}" has been successfully added.`,
      ...prev
    ]);

    // Reset Form
    setNewStudent({
      name: "",
      rollNo: "",
      division: "Hifz (حفظ)",
      monthlyFee: 1000,
      guardianName: "",
      phone: "",
      joinDate: new Date().toISOString().split("T")[0]
    });
    setShowAddStudentForm(false);
  };

  const handleAddDonation = (e: FormEvent) => {
    e.preventDefault();
    if (!newDonation.donorName || newDonation.amount <= 0) return;

    const added: Donation = {
      id: "don-" + Date.now(),
      donorName: newDonation.donorName,
      amount: Number(newDonation.amount),
      phone: newDonation.phone,
      category: newDonation.category,
      date: newDonation.date,
      receiptNo: "DON-" + new Date().getFullYear() + "-" + Math.floor(100 + Math.random() * 900)
    };

    setDonations(prev => [added, ...prev]);
    setNotifications(prev => [
      isUrdu 
        ? `محترم ${newDonation.donorName} کی طرف سے Rs ${Number(newDonation.amount).toLocaleString()} کا عطیہ موصول ہوا۔` 
        : `Received donation of Rs ${Number(newDonation.amount).toLocaleString()} from ${newDonation.donorName}.`,
      ...prev
    ]);

    // Show Receipt right away! Elegant feature
    setReceiptData({
      type: "donation",
      receiptNo: added.receiptNo,
      name: added.donorName,
      amount: added.amount,
      phone: added.phone || "N/A",
      date: added.date,
      reference: added.category
    });
    setIsReceiptOpen(true);

    // Reset Form
    setNewDonation({
      donorName: "",
      amount: 1000,
      phone: "",
      category: "General (عام)",
      date: new Date().toISOString().split("T")[0]
    });
    setShowAddDonationForm(false);
  };

  const handleAddExpense = (e: FormEvent) => {
    e.preventDefault();
    if (!newExpense.title || newExpense.amount <= 0) return;

    const added: Expense = {
      id: "exp-" + Date.now(),
      title: newExpense.title,
      amount: Number(newExpense.amount),
      category: newExpense.category,
      date: newExpense.date,
      description: newExpense.description
    };

    setExpenses(prev => [added, ...prev]);
    setNotifications(prev => [
      isUrdu 
        ? `اخراجات درج کیا گیا: "${newExpense.title}" (Rs ${Number(newExpense.amount).toLocaleString()})` 
        : `Logged expense: "${newExpense.title}" (Rs ${Number(newExpense.amount).toLocaleString()})`,
      ...prev
    ]);

    setNewExpense({
      title: "",
      amount: 500,
      category: "Utility (افادیت)",
      date: new Date().toISOString().split("T")[0],
      description: ""
    });
    setShowAddExpenseForm(false);
  };

  const handleAddStaff = (e: FormEvent) => {
    e.preventDefault();
    if (!newStaff.name || newStaff.salary <= 0) return;

    const added: Staff = {
      id: "stf-" + Date.now(),
      name: newStaff.name,
      role: newStaff.role,
      salary: Number(newStaff.salary),
      phone: newStaff.phone,
      attendanceToday: "Not Marked"
    };

    setStaff(prev => [added, ...prev]);
    setNewStaff({
      name: "",
      role: "Teacher (استاد)",
      salary: 15000,
      phone: "",
      attendanceToday: "Not Marked"
    });
    setShowAddStaffForm(false);
  };

  const handleCollectFee = (e: FormEvent) => {
    e.preventDefault();
    if (!collectFee.studentId || collectFee.amount <= 0) return;

    const studentObj = students.find(s => s.id === collectFee.studentId);
    if (!studentObj) return;

    const added: FeeRecord = {
      id: "fee-" + Date.now(),
      studentId: studentObj.id,
      studentName: studentObj.name,
      amount: Number(collectFee.amount),
      month: collectFee.month,
      date: collectFee.date,
      status: "Paid",
      receiptNo: "REC-" + new Date().getFullYear() + "-" + Math.floor(100 + Math.random() * 900)
    };

    // Update students pending balance
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentObj.id) {
          const newPending = Math.max(0, s.pendingFee - Number(collectFee.amount));
          return { ...s, pendingFee: newPending };
        }
        return s;
      })
    );

    setFees(prev => [added, ...prev]);
    setNotifications(prev => [
      isUrdu 
        ? `طالب علم "${studentObj.name}" نے ${collectFee.month} کی فیس Rs ${Number(collectFee.amount).toLocaleString()} جمع کرائی۔` 
        : `Student "${studentObj.name}" paid Rs ${Number(collectFee.amount).toLocaleString()} for ${collectFee.month}.`,
      ...prev
    ]);

    // Show Receipt Slip modal
    setReceiptData({
      type: "fee",
      receiptNo: added.receiptNo,
      name: added.studentName,
      amount: added.amount,
      phone: studentObj.phone || "N/A",
      date: added.date,
      reference: added.month,
      guardian: studentObj.guardianName,
      division: studentObj.division
    });
    setIsReceiptOpen(true);

    // Reset Form
    setCollectFee({
      studentId: "",
      amount: 1000,
      month: "May 2026",
      date: new Date().toISOString().split("T")[0]
    });
    setShowCollectFeeForm(false);
  };

  const handleToggleAttendance = (id: string, state: "Present" | "Absent") => {
    setStaff(prev =>
      prev.map(st => {
        if (st.id === id) {
          const nextState = st.attendanceToday === state ? "Not Marked" : state;
          return { ...st, attendanceToday: nextState };
        }
        return st;
      })
    );
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm(isUrdu ? "کیا آپ واقعی اس طالب علم کو خارج کرنا چاہتے ہیں؟" : "Are you sure you want to remove this student?")) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleDeleteDonation = (id: string) => {
    if (confirm(isUrdu ? "عطیہ ریکارڈ حذف کریں؟" : "Delete donation record?")) {
      setDonations(prev => prev.filter(d => d.id !== id));
    }
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm(isUrdu ? "اخراجات کا ریکارڈ حذف کریں؟" : "Delete expense record?")) {
      setExpenses(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleDeleteStaff = (id: string) => {
    if (confirm(isUrdu ? "ملازم کا ریکارڈ حذف کریں؟" : "Delete staff record?")) {
      setStaff(prev => prev.filter(s => s.id !== id));
    }
  };

  // View Receipt helper
  const triggerViewFeeReceipt = (record: FeeRecord) => {
    const std = students.find(s => s.id === record.studentId);
    setReceiptData({
      type: "fee",
      receiptNo: record.receiptNo,
      name: record.studentName,
      amount: record.amount,
      phone: std?.phone || "N/A",
      date: record.date,
      reference: record.month,
      guardian: std?.guardianName,
      division: std?.division
    });
    setIsReceiptOpen(true);
  };

  const triggerViewDonationReceipt = (record: Donation) => {
    setReceiptData({
      type: "donation",
      receiptNo: record.receiptNo,
      name: record.donorName,
      amount: record.amount,
      phone: record.phone || "N/A",
      date: record.date,
      reference: record.category
    });
    setIsReceiptOpen(true);
  };

  // Search logic depending on current view tab
  const filteredStudents = students.filter(
    s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.phone.includes(searchQuery) ||
      s.guardianName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.division.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFees = fees.filter(
    f =>
      f.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.receiptNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.month.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDonations = donations.filter(
    d =>
      d.donorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.phone.includes(searchQuery) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.receiptNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredExpenses = expenses.filter(
    e =>
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (e.description && e.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredStaff = staff.filter(
    st =>
      st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.phone.includes(searchQuery)
  );

  // Statistics summaries
  const presentStaffCount = staff.filter(s => s.attendanceToday === "Present").length;
  const totalStaffCount = staff.length;

  return (
    <div id="madrasa-workspace" className="min-h-screen bg-[#f3f4f6] text-slate-800 flex flex-col md:flex-row font-sans selection:bg-[#0d5c34] selection:text-white antialiased">
      
      {/* 1. Left Sidebar Panels */}
      <aside 
        id="sidebar" 
        className="w-full md:w-68 bg-[#0c4a27] text-white flex flex-col justify-between border-b md:border-b-0 md:border-r border-emerald-900 shrink-0 z-30"
      >
        <div>
          {/* Logo Brand Header */}
          <div className="p-5 flex items-center gap-3 border-b border-emerald-800/60">
            <div className="w-11 h-11 bg-[#f59e0b] text-[#0c4a27] rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-black/10">
              🕌
            </div>
            <div>
              <h2 className="font-semibold tracking-tight text-md">
                {isUrdu ? "مدرسہ مینیجر" : "Madrasa Manager"}
              </h2>
              <p className="text-[10px] tracking-widest text-emerald-200/75 uppercase font-mono mt-0.5">
                MANAGEMENT SYSTEM
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {[
              { id: "dashboard", labelEn: "Dashboard", labelUr: "ڈیش بورڈ", icon: LayoutDashboard },
              { id: "students", labelEn: "Students", labelUr: "طلبا", icon: Users },
              { id: "fees", labelEn: "Fees Ledger", labelUr: "فیس", icon: CreditCard },
              { id: "donations", labelEn: "Donations", labelUr: "عطیات", icon: HeartHandshake },
              { id: "expenses", labelEn: "Expenses", labelUr: "اخراجات", icon: DollarSign },
              { id: "staff", labelEn: "Staff List", labelUr: "اساتذہ", icon: UserCheck }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setSearchQuery("");
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-[#145a32] text-white font-medium shadow-md shadow-emerald-950/20"
                      : "text-emerald-100/80 hover:bg-[#11502c]/50 hover:text-white"
                  }`}
                  dir={isUrdu ? "rtl" : "ltr"}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-[#f59e0b]" : "text-emerald-200/60"}`} />
                    <span>
                      {isUrdu 
                        ? `${item.labelUr}` 
                        : `${item.labelEn}`}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300/40 opacity-80">
                    {isUrdu ? `(${item.labelEn})` : `(${item.labelUr})`}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom system status bar */}
        <div className="p-5 border-t border-emerald-800 bg-[#0a3f21]/60 flex items-center justify-between" dir={isUrdu ? "rtl" : "ltr"}>
          <div>
            <p className="text-[11px] font-mono text-emerald-300 flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#10b981] inline-block animate-pulse" />
              {isUrdu ? "سسٹم چالو ہے" : "System Active"}
            </p>
            <p className="text-[9px] text-emerald-400 font-mono tracking-wider mt-0.5">
              {isUrdu ? "ایڈمن موڈ" : "ADMIN MODE"}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#11502c] text-emerald-200 flex items-center justify-center font-bold text-xs uppercase shadow-inner">
            ADM
          </div>
        </div>
      </aside>

      {/* 2. Main Content Board Pane */}
      <div id="content-container" className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        
        {/* Top Header Row of Main Content */}
        <header id="main-header" className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-20 shadow-sm">
          
          {/* Dynamic Search Context Bar */}
          <div className="relative w-full sm:w-96" dir={isUrdu ? "rtl" : "ltr"}>
            <Search className={`absolute ${isUrdu ? "right-3" : "left-3"} top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400`} />
            <input
              type="text"
              placeholder={
                isUrdu 
                  ? `تلاش کریں (${activeTab === 'students' ? 'نام، رول نمبر، فون' : activeTab === 'donations' ? 'نام، عطیہ دہندہ' : 'تلاش...'})`
                  : `Search in ${activeTab}...`
              }
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={`w-full ${isUrdu ? "pr-10 pl-4" : "pl-10 pr-4"} py-2 text-sm bg-[#f9fafb] border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 outline-none transition-all duration-150`}
            />
          </div>

          {/* Configuration/Toggles actions UI */}
          <div className="flex items-center justify-end gap-4 w-full sm:w-auto">
            {/* Language Toggle bar as requested */}
            <div className="flex items-center gap-2 bg-[#f3f4f6] px-3.5 py-1.5 rounded-xl border border-slate-200">
              <span className="text-xs font-medium text-slate-600 font-mono uppercase">
                {isUrdu ? "اردو" : "Urdu"}
              </span>
              <button
                id="language-switch"
                onClick={() => setLang(lang === "en" ? "ur" : "en")}
                className="w-10 h-6 bg-[#0c4a27] text-white flex items-center rounded-full p-1 cursor-pointer relative"
              >
                <div 
                  className={`w-4 h-4 bg-[#f59e0b] rounded-full transition-transform duration-250 transform ${
                    lang === "en" ? "translate-x-4" : "translate-x-0"
                  }`} 
                />
              </button>
              <span className="text-xs font-medium text-slate-600 font-mono uppercase">
                {isUrdu ? "انگلش" : "English"}
              </span>
            </div>

            {/* Notifications Alert Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifMenu(!showNotifMenu)}
                className="p-2 text-slate-500 hover:text-[#0c4a27] hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors relative cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#ef4444] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {notifications.length}
                </span>
              </button>

              <AnimatePresence>
                {showNotifMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`absolute ${isUrdu ? "left-0" : "right-0"} mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-40`}
                    dir={isUrdu ? "rtl" : "ltr"}
                  >
                    <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700">
                        {isUrdu ? "اطلاعات (Notifications)" : "Notifications"}
                      </span>
                      <button 
                        onClick={() => setNotifications([])} 
                        className="text-[10px] text-red-500 hover:underline cursor-pointer"
                      >
                        {isUrdu ? "صاف کریں" : "Clear all"}
                      </button>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="p-4 text-xs text-center text-slate-400">
                          {isUrdu ? "کوئی نئی اطلاع نہیں ہے۔" : "No notifications."}
                        </p>
                      ) : (
                        notifications.map((notif, index) => (
                          <div key={index} className="p-3 hover:bg-slate-50 text-xs text-slate-600">
                            {notif}
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile badge */}
            <div className="flex items-center gap-2.5 border-l border-slate-200 pl-4" dir={isUrdu ? "rtl" : "ltr"}>
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-slate-900">Admin</p>
                <p className="text-[10px] text-slate-400 font-mono tracking-tighter">ADMINISTRATOR</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#f59e0b] font-bold text-sm flex items-center justify-center">
                ADM
              </div>
            </div>

          </div>
        </header>

        {/* Main Content Area Container inside Pane */}
        <main id="app-body" className="flex-1 p-6 space-y-6">
          
          {/* 3. Stat Cards Row (Aligned to the UI) */}
          <section id="stats-dashboard-counters" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Stat Card 1: Students */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-50/40 translate-x-12 -translate-y-12 shrink-0" />
              <div dir={isUrdu ? "rtl" : "ltr"} className="relative">
                <span className="text-[10px] font-sans font-bold text-slate-400 tracking-wider block uppercase">
                  {isUrdu ? "طلباء" : "STUDENTS"}
                </span>
                <span className="text-3xl font-extrabold text-slate-900 block my-1">
                  {students.length}
                </span>
                <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>
                    {isUrdu ? "12+ کل طلباء %" : "12% Active overall"}
                  </span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center relative">
                <Users className="w-6 h-6" />
              </div>
            </div>

            {/* Stat Card 2: Donations */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-emerald-50/40 translate-x-12 -translate-y-12 shrink-0" />
              <div dir={isUrdu ? "rtl" : "ltr"} className="relative">
                <span className="text-[10px] font-sans font-bold text-slate-400 tracking-wider block uppercase">
                  {isUrdu ? "عطیات" : "DONATIONS"}
                </span>
                <span className="text-2xl font-extrabold text-[#0c4a27] block my-1 font-mono">
                  Rs {totalDonationsAmount.toLocaleString()}
                </span>
                <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>
                    {isUrdu ? "8+ کل عطیات %" : "8% received increase"}
                  </span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0c4a27] flex items-center justify-center relative">
                <HeartHandshake className="w-6 h-6" />
              </div>
            </div>

            {/* Stat Card 3: Expenses */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-red-50/40 translate-x-12 -translate-y-12 shrink-0" />
              <div dir={isUrdu ? "rtl" : "ltr"} className="relative">
                <span className="text-[10px] font-sans font-bold text-slate-400 tracking-wider block uppercase">
                  {isUrdu ? "اخراجات" : "EXPENSES"}
                </span>
                <span className="text-2xl font-extrabold text-red-600 block my-1 font-mono">
                  Rs {totalExpensesAmount.toLocaleString()}
                </span>
                <span className="text-xs font-medium text-red-500 flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" />
                  <span>
                    {isUrdu ? "5- ماہانہ اخراجات %" : "5% reduction rate"}
                  </span>
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center relative">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            {/* Stat Card 4: Pending Fees */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-amber-50/40 translate-x-12 -translate-y-12 shrink-0" />
              <div dir={isUrdu ? "rtl" : "ltr"} className="relative">
                <span className="text-[10px] font-sans font-bold text-slate-400 tracking-wider block uppercase">
                  {isUrdu ? "بقایہ فیس" : "PENDING FEES"}
                </span>
                <span className="text-2xl font-extrabold text-[#f59e0b] block my-1 font-mono">
                  Rs {totalPendingFees.toLocaleString()}
                </span>
                <span className="text-xs font-medium text-amber-600 block">
                  {isUrdu ? "بقایہ فیس" : "Outstanding balance"}
                </span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center relative">
                <CreditCard className="w-6 h-6" />
              </div>
            </div>

          </section>

          {/* Core Dynamic Tab view router */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              
              {/* === TAB 1: DASHBOARD (HOME SCREEN) === */}
              {activeTab === "dashboard" && (
                <motion.div
                  key="dashboard-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  
                  {/* Financial Overview Chart Card (LHS - 8 Cols) */}
                  <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center justify-between" dir={isUrdu ? "rtl" : "ltr"}>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                          {isUrdu ? "مالیاتی جائزہ" : "Financial Overview"}
                          <span className="text-[10px] font-normal text-slate-400 font-mono">
                            {isUrdu ? "(مالیاتی جائزہ)" : "(Financial Overview)"}
                          </span>
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          {isUrdu 
                            ? "مجموعی آمدن اور ماہانہ اخراجات کا تقابل" 
                            : "Comparison of total income vs monthly operations expenses"}
                        </p>
                      </div>
                      <span className="px-3 py-1.5 bg-[#f3f4f6] text-[#0c4a27] text-xs font-bold font-mono uppercase tracking-wider rounded-lg border border-slate-200">
                        {isUrdu ? "ماہانہ جائزہ" : "MONTHLY VIEW"}
                      </span>
                    </div>

                    {/* Custom SVG Bar Chart */}
                    <div className="w-full flex flex-col justify-end">
                      <div className="h-68 w-full flex items-end justify-between gap-6 px-4 pt-4 border-b border-l border-slate-200 relative overflow-hidden">
                        
                        {/* Grid Y-axis guidance line references */}
                        <div className="absolute left-0 right-0 top-1/4 h-[1px] border-t border-slate-100 border-dashed pointer-events-none" />
                        <div className="absolute left-0 right-0 top-2/4 h-[1px] border-t border-slate-100 border-dashed pointer-events-none" />
                        <div className="absolute left-0 right-0 top-3/4 h-[1px] border-t border-slate-100 border-dashed pointer-events-none" />

                        {/* Bar Segment 1: Jan */}
                        <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end z-10">
                          <div className="flex items-end justify-center gap-1.5 w-full h-[30%]">
                            <div className="w-5 bg-slate-200 hover:bg-slate-300 rounded-t-sm h-[80%] transition-all" title="Donations: Rs 15,000" />
                            <div className="w-5 bg-red-200 hover:bg-red-300 rounded-t-sm h-[40%] transition-all" title="Expenses: Rs 8,000" />
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-500">Jan</span>
                        </div>

                        {/* Bar Segment 2: Feb */}
                        <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end z-10">
                          <div className="flex items-end justify-center gap-1.5 w-full h-[45%]">
                            <div className="w-5 bg-slate-200 hover:bg-slate-300 rounded-t-sm h-[90%] transition-all" title="Donations: Rs 20,000" />
                            <div className="w-5 bg-red-200 hover:bg-red-300 rounded-t-sm h-[50%] transition-all" title="Expenses: Rs 11,000" />
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-500">Feb</span>
                        </div>

                        {/* Bar Segment 3: Mar */}
                        <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end z-10">
                          <div className="flex items-end justify-center gap-1.5 w-full h-[60%]">
                            <div className="w-5 bg-slate-200 hover:bg-slate-300 rounded-t-sm h-[95%] transition-all" title="Donations: Rs 25,000" />
                            <div className="w-5 bg-red-200 hover:bg-red-300 rounded-t-sm h-[60%] transition-all" title="Expenses: Rs 15,000" />
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-500">Mar</span>
                        </div>

                        {/* Bar Segment 4: Apr */}
                        <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end z-10">
                          <div className="flex items-end justify-center gap-1.5 w-full h-[55%]">
                            <div className="w-5 bg-slate-200 hover:bg-slate-300 rounded-t-sm h-[85%] transition-all" title="Donations: Rs 23,000" />
                            <div className="w-5 bg-red-200 hover:bg-red-300 rounded-t-sm h-[75%] transition-all" title="Expenses: Rs 20,000" />
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-500">Apr</span>
                        </div>

                        {/* Bar Segment 5: May (Active Highlight) */}
                        <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end z-10">
                          <div className="flex items-end justify-center gap-1.5 w-full h-[100%]">
                            <div className="w-5 bg-[#0c4a27] hover:bg-[#083019] rounded-t-md h-[95%] transition-all shadow-md relative" title={`Income this month: Rs ${overallIncome.toLocaleString()}`}>
                              <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                Income
                              </span>
                            </div>
                            <div className="w-5 bg-red-500 hover:bg-red-600 rounded-t-md h-[55%] transition-all shadow-md relative" title={`Expenses this month: Rs ${totalExpensesAmount.toLocaleString()}`}>
                              <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                Expense
                              </span>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-[#0c4a27]">May</span>
                        </div>

                      </div>

                      {/* Legend explanation */}
                      <div className="flex items-center justify-center gap-6 mt-4 text-xs font-medium text-slate-600">
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[#0c4a27]" />
                          <span>{isUrdu ? "مجموعی آمدن (عطیات و فیس)" : "Total Income (Donations & Fees)"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-red-500" />
                          <span>{isUrdu ? "اخراجات کٹوتی" : "Operations Expenses"}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Right hand widgets (RHS - 4 Cols) */}
                  <div className="lg:col-span-4 space-y-6">
                    
                    {/* Today's Focus Quran Card */}
                    <div className="bg-gradient-to-br from-[#0c4a27] to-[#072c17] p-5 rounded-2xl text-white shadow-lg space-y-3 relative overflow-hidden border border-emerald-800">
                      <div className="absolute top-0 right-0 translate-x-4 -translate-y-4 w-20 h-20 bg-emerald-500/10 rounded-full" />
                      
                      <div className="flex items-center justify-between pb-3 border-b border-emerald-800/80">
                        <span className="text-xs font-mono text-[#f59e0b] tracking-wider font-semibold">
                          {isUrdu ? "حدیث نبوی ﷺ" : "TODAY'S FOCUS"}
                        </span>
                        <span className="text-xs py-0.5 px-2 bg-emerald-800 rounded-full text-emerald-300">
                          Bukhari
                        </span>
                      </div>

                      {/* Hadiths in english/urdu script Callout as requested */}
                      <p className="text-sm font-light leading-relaxed font-sans italic text-slate-200">
                        "The best among you are those who learn the Qur'an and teach it."
                      </p>

                      <div className="pt-2 text-right" dir="rtl">
                        <p className="text-lg leading-relaxed font-serif text-[#f59e0b] font-semibold">
                          "تم میں سے بہترین شخص وہ ہے جو قرآن سیکھے اور اسے دوسروں کو سکھائے۔"
                        </p>
                      </div>
                    </div>

                    {/* Staff & Attendance Quick Widget as in the screen draft */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100" dir={isUrdu ? "rtl" : "ltr"}>
                        <div>
                          <h4 className="text-xs text-slate-400 font-bold tracking-wider uppercase">
                            {isUrdu ? "اساتذہ اور حاضری" : "STAFF & ATTENDANCE"}
                          </h4>
                          <h3 className="font-bold text-slate-800 text-sm mt-0.5">
                            {isUrdu ? "روزانہ حاضری رپورٹ" : "Daily Register Check"}
                          </h3>
                        </div>
                        <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-2 py-1 rounded">
                          {presentStaffCount} / {totalStaffCount} {isUrdu ? "حاضر" : "Present"}
                        </span>
                      </div>

                      <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                        {staff.map(teacher => (
                          <div 
                            key={teacher.id} 
                            className="bg-slate-50 p-3 rounded-xl flex items-center justify-between text-xs"
                            dir={isUrdu ? "rtl" : "ltr"}
                          >
                            <div>
                              <p className="font-bold text-slate-800">{teacher.name}</p>
                              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{teacher.role}</p>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleToggleAttendance(teacher.id, "Present")}
                                className={`px-2.5 py-1 rounded transition-colors text-[10px] font-bold cursor-pointer ${
                                  teacher.attendanceToday === "Present"
                                    ? "bg-emerald-600 text-white"
                                    : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                                }`}
                              >
                                {isUrdu ? "حاضر" : "Present"}
                              </button>
                              <button
                                onClick={() => handleToggleAttendance(teacher.id, "Absent")}
                                className={`px-2.5 py-1 rounded transition-colors text-[10px] font-bold cursor-pointer ${
                                  teacher.attendanceToday === "Absent"
                                    ? "bg-red-600 text-white"
                                    : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                                }`}
                              >
                                {isUrdu ? "غیر حاضر" : "Absent"}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </motion.div>
              )}

              {/* === TAB 2: STUDENTS === */}
              {activeTab === "students" && (
                <motion.div
                  key="students-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="space-y-6"
                >
                  {/* Actions Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {isUrdu ? "طلباء کی فہرست اور انتظام" : "Students Ledger & Directory"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {isUrdu ? "مدرسے کے تمام طلباء کے کوائف کا اندراج اور تفصیلات" : "Manage roll details, divisions, and monthly fees dues"}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddStudentForm(!showAddStudentForm)}
                      className="px-4 py-2.5 bg-[#0c4a27] hover:bg-[#07321a] text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isUrdu ? "نیا طالب علم شامل کریں" : "Add New Student"}</span>
                    </button>
                  </div>

                  {/* Add Student Collapse Form */}
                  <AnimatePresence>
                    {showAddStudentForm && (
                      <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleAddStudent}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 overflow-hidden"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" dir={isUrdu ? "rtl" : "ltr"}>
                          
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "نام طالب علم" : "Student Name"} *
                            </label>
                            <input
                              type="text"
                              required
                              value={newStudent.name}
                              onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
                              placeholder={isUrdu ? "جیسے محمد علی" : "Muhammad Ali"}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "رول نمبر" : "Roll No"} *
                            </label>
                            <input
                              type="text"
                              required
                              value={newStudent.rollNo}
                              onChange={e => setNewStudent({ ...newStudent, rollNo: e.target.value })}
                              placeholder="M-104"
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "شعبہ / کلاس" : "Division / Level"}
                            </label>
                            <select
                              value={newStudent.division}
                              onChange={e => setNewStudent({ ...newStudent, division: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            >
                              <option value="Hifz (حفظ)">Hifz (حفظ)</option>
                              <option value="Nazra (ناظرہ)">Nazra (ناظرہ)</option>
                              <option value="Qaida (قاعدہ)">Qaida (قاعدہ)</option>
                              <option value="Tajweed (تجوید)">Tajweed (تجوید)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "ماہانہ تعلیمی فیس" : "Monthly Fee"} (Rs)
                            </label>
                            <input
                              type="number"
                              value={newStudent.monthlyFee}
                              onChange={e => setNewStudent({ ...newStudent, monthlyFee: Number(e.target.value) })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "سرپرست کا نام" : "Guardian Name"}
                            </label>
                            <input
                              type="text"
                              value={newStudent.guardianName}
                              onChange={e => setNewStudent({ ...newStudent, guardianName: e.target.value })}
                              placeholder={isUrdu ? "والد یا سرپرست" : "Muhammad Bilal"}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "فون نمبر" : "Phone Number"}
                            </label>
                            <input
                              type="text"
                              value={newStudent.phone}
                              onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })}
                              placeholder="0300-1234567"
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                        </div>

                        <div className="flex gap-2 justify-end pt-2">
                          <button
                            type="button"
                            onClick={() => setShowAddStudentForm(false)}
                            className="px-4 py-2 text-xs bg-slate-100 hover:bg-slate-200 rounded-lg font-medium cursor-pointer"
                          >
                            {isUrdu ? "منسوخ کریں" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 text-xs text-white bg-[#0c4a27] hover:bg-[#07321a] rounded-lg font-bold cursor-pointer"
                          >
                            {isUrdu ? "محفوظ کریں" : "Save Student"}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Student Directory Grid List */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse" dir={isUrdu ? "rtl" : "ltr"}>
                        <thead>
                          <tr className="bg-slate-50 text-slate-400 text-xs font-mono border-b border-slate-200/60 uppercase">
                            <th className="px-5 py-3 text-right">{isUrdu ? "رول نمبر" : "Roll No"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "نام طالب علم" : "Name"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "شعبہ" : "Division"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "سرپرست" : "Guardian"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "ماہانہ فیس" : "Monthly Fee"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "بقایہ فیس" : "Pending Balance"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "داخلہ کی تاریخ" : "Joined Date"}</th>
                            <th className="px-5 py-3 text-center">{isUrdu ? "اقدامات" : "Actions"}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium">
                          {filteredStudents.length === 0 ? (
                            <tr>
                              <td colSpan={8} className="px-5 py-8 text-center text-slate-400">
                                {isUrdu ? "کوئی طالب علم نہیں ملا۔" : "No students found matching current filter context."}
                              </td>
                            </tr>
                          ) : (
                            filteredStudents.map(student => (
                              <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                                <td className="px-5 py-3.5 text-slate-500 font-mono text-xs">{student.rollNo}</td>
                                <td className="px-5 py-3.5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs uppercase">
                                      {student.name.substring(0, 2)}
                                    </div>
                                    <div>
                                      <p className="font-bold text-slate-800">{student.name}</p>
                                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{student.phone}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-5 py-3.5">
                                  <span className="px-2.5 py-1 bg-teal-50 text-teal-800 rounded-full text-xs font-semibold">
                                    {student.division}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 text-slate-600">{student.guardianName || "—"}</td>
                                <td className="px-5 py-3.5 font-mono text-slate-800">Rs {student.monthlyFee.toLocaleString()}</td>
                                <td className="px-5 py-3.5 text-right">
                                  <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${
                                    student.pendingFee > 0 
                                      ? "bg-amber-100 text-amber-800" 
                                      : "bg-emerald-100 text-emerald-800"
                                  }`}>
                                    Rs {student.pendingFee.toLocaleString()}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-slate-500 text-xs">{student.joinDate}</td>
                                <td className="px-5 py-3.5 text-center">
                                  <div className="flex items-center justify-center gap-2">
                                    <button
                                      onClick={() => {
                                        setCollectFee({
                                          studentId: student.id,
                                          amount: student.pendingFee || student.monthlyFee,
                                          month: "May 2026",
                                          date: new Date().toISOString().split("T")[0]
                                        });
                                        setActiveTab("fees");
                                        setShowCollectFeeForm(true);
                                      }}
                                      title="Collect tuition fee"
                                      className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors text-xs font-bold font-mono px-2 cursor-pointer border border-emerald-300"
                                    >
                                      {isUrdu ? "فیس لیں" : "Pay Fee"}
                                    </button>
                                    <button
                                      onClick={() => handleDeleteStudent(student.id)}
                                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </motion.div>
              )}

              {/* === TAB 3: FEES === */}
              {activeTab === "fees" && (
                <motion.div
                  key="fees-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="space-y-6"
                >
                  {/* Actions Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {isUrdu ? "فیس لیجر اور تصدیقی نقول" : "Fees Records Ledger"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {isUrdu ? "طلباء کی طرف سے موصول فیس کی تاریخ اور نئی انٹری" : "Record monthly payments, track balances, and print receipt Slips"}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowCollectFeeForm(!showCollectFeeForm)}
                      className="px-4 py-2.5 bg-[#0c4a27] hover:bg-[#07321a] text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isUrdu ? "فیس جمع کریں" : "Collect Fee payment"}</span>
                    </button>
                  </div>

                  {/* Collect Fee Expandable Form */}
                  <AnimatePresence>
                    {showCollectFeeForm && (
                      <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleCollectFee}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 overflow-hidden"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" dir={isUrdu ? "rtl" : "ltr"}>
                          
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "طالب علم منتخب کریں" : "Select Student"} *
                            </label>
                            <select
                              required
                              value={collectFee.studentId}
                              onChange={e => {
                                const selectedStd = students.find(s => s.id === e.target.value);
                                setCollectFee({ 
                                  ...collectFee, 
                                  studentId: e.target.value,
                                  amount: selectedStd ? selectedStd.pendingFee || selectedStd.monthlyFee : 1000
                                });
                              }}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            >
                              <option value="">{isUrdu ? "منتخب کریں..." : "Select Student..."}</option>
                              {students.map(s => (
                                <option key={s.id} value={s.id}>
                                  {s.name} ({s.rollNo}) - Pending: Rs {s.pendingFee}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "ادا شدہ رقم" : "Paid Amount"} (Rs)
                            </label>
                            <input
                              type="number"
                              required
                              value={collectFee.amount}
                              onChange={e => setCollectFee({ ...collectFee, amount: Number(e.target.value) })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "مہینہ" : "Fee Month"}
                            </label>
                            <select
                              value={collectFee.month}
                              onChange={e => setCollectFee({ ...collectFee, month: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            >
                              <option value="May 2026">May 2026</option>
                              <option value="April 2026">April 2026</option>
                              <option value="March 2026">March 2026</option>
                              <option value="June 2026">June 2026</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "فیس جمع کی تاریخ" : "Payment Date"}
                            </label>
                            <input
                              type="date"
                              required
                              value={collectFee.date}
                              onChange={e => setCollectFee({ ...collectFee, date: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                        </div>

                        <div className="flex gap-2 justify-end pt-2">
                          <button
                            type="button"
                            onClick={() => setShowCollectFeeForm(false)}
                            className="px-4 py-2 text-xs bg-slate-100 hover:bg-slate-200 rounded-lg font-medium cursor-pointer"
                          >
                            {isUrdu ? "منسوخ کریں" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 text-xs text-white bg-[#0c4a27] hover:bg-[#07321a] rounded-lg font-bold cursor-pointer"
                          >
                            {isUrdu ? "وصول کریں اور رسید دیں" : "Save and View Slip"}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Fee Ledger Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse" dir={isUrdu ? "rtl" : "ltr"}>
                        <thead>
                          <tr className="bg-slate-50 text-slate-400 text-xs font-mono border-b border-slate-200/60 uppercase">
                            <th className="px-5 py-3 text-right">{isUrdu ? "رسید نمبر" : "Receipt No"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "طالب علم کا نام" : "Student Name"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "رقم موصولہ" : "Amount Paid"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "مہینہ" : "For Month"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "جمع کی تاریخ" : "Payment Date"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "سٹیٹس" : "Status"}</th>
                            <th className="px-5 py-3 text-center">{isUrdu ? "اقدامات" : "Actions"}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium">
                          {filteredFees.length === 0 ? (
                            <tr>
                              <td colSpan={7} className="px-5 py-8 text-center text-slate-400">
                                {isUrdu ? "فیس کا کوئی ریکارڈ نہیں ملا۔" : "No fee payment registers matches your search query."}
                              </td>
                            </tr>
                          ) : (
                            filteredFees.map(rec => (
                              <tr key={rec.id} className="hover:bg-slate-50/70 transition-colors">
                                <td className="px-5 py-3.5 text-slate-500 font-mono text-xs">{rec.receiptNo}</td>
                                <td className="px-5 py-3.5 font-bold text-slate-800">{rec.studentName}</td>
                                <td className="px-5 py-3.5 font-mono text-[#0c4a27]">Rs {rec.amount.toLocaleString()}</td>
                                <td className="px-5 py-3.5 text-slate-600 font-mono text-xs">{rec.month}</td>
                                <td className="px-5 py-3.5 font-mono text-slate-500 text-xs">{rec.date}</td>
                                <td className="px-5 py-3.5">
                                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-bold">
                                    PAID
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 text-center">
                                  <div className="flex items-center justify-center gap-1.5">
                                    <button
                                      onClick={() => triggerViewFeeReceipt(rec)}
                                      className="p-1 px-2.5 bg-slate-50 hover:bg-[#0c4a27] hover:text-white text-slate-600 border border-slate-200 rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                                    >
                                      <Printer className="w-3.5 h-3.5" />
                                      <span>{isUrdu ? "رسید پرنٹ" : "Receipt"}</span>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </motion.div>
              )}

              {/* === TAB 4: DONATIONS === */}
              {activeTab === "donations" && (
                <motion.div
                  key="donations-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="space-y-6"
                >
                  {/* Actions Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {isUrdu ? "عطیات و صدقات کا لیجر" : "Donors & Contributions Register"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {isUrdu ? "مدرسے کے لیے مخیر حضرات کی طرف سے جمع عطیات کا نظم" : "Track general donations, Zakat funds, building support, generates receipt"}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddDonationForm(!showAddDonationForm)}
                      className="px-4 py-2.5 bg-[#0c4a27] hover:bg-[#07321a] text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isUrdu ? "نیا عطیہ درج کریں" : "Add Donation Record"}</span>
                    </button>
                  </div>

                  {/* Add Donation Form */}
                  <AnimatePresence>
                    {showAddDonationForm && (
                      <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleAddDonation}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 overflow-hidden"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" dir={isUrdu ? "rtl" : "ltr"}>
                          
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "عطیہ دہندہ کا نام" : "Donor Name"} *
                            </label>
                            <input
                              type="text"
                              required
                              value={newDonation.donorName}
                              onChange={e => setNewDonation({ ...newDonation, donorName: e.target.value })}
                              placeholder={isUrdu ? "جیسے حاجی اسلم" : "Haji Aslam"}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "عطیہ کی رقم" : "Donation Amount"} (Rs) *
                            </label>
                            <input
                              type="number"
                              required
                              value={newDonation.amount}
                              onChange={e => setNewDonation({ ...newDonation, amount: Number(e.target.value) })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "عطیہ کی مد" : "Category / Purpose"}
                            </label>
                            <select
                              value={newDonation.category}
                              onChange={e => setNewDonation({ ...newDonation, category: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            >
                              <option value="Zakat (زکوٰۃ)">Zakat (زکوٰۃ)</option>
                              <option value="General (عام)">General (عام)</option>
                              <option value="Sadqah (صدقہ)">Sadqah (صدقہ)</option>
                              <option value="Building (عمارت)">Building (عمارت)</option>
                              <option value="Other (دیگر)">Other (دیگر)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "فون نمبر" : "Phone Number"}
                            </label>
                            <input
                              type="text"
                              value={newDonation.phone}
                              onChange={e => setNewDonation({ ...newDonation, phone: e.target.value })}
                              placeholder="0333-1234567"
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                        </div>

                        <div className="flex gap-2 justify-end pt-2">
                          <button
                            type="button"
                            onClick={() => setShowAddDonationForm(false)}
                            className="px-4 py-2 text-xs bg-slate-100 hover:bg-slate-200 rounded-lg font-medium cursor-pointer"
                          >
                            {isUrdu ? "منسوخ کریں" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 text-xs text-white bg-[#0c4a27] hover:bg-[#07321a] rounded-lg font-bold cursor-pointer"
                          >
                            {isUrdu ? "محفوظ کریں اور رسید نکلیں" : "Save and Output Receipt"}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Contributions Ledgers Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse" dir={isUrdu ? "rtl" : "ltr"}>
                        <thead>
                          <tr className="bg-slate-50 text-slate-400 text-xs font-mono border-b border-slate-200/60 uppercase">
                            <th className="px-5 py-3 text-right">{isUrdu ? "رسید نمبر" : "Receipt No"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "عطیہ دہندہ" : "Donor Name"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "رقم موصولہ" : "Contributed Amount"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "رابطہ نمبر" : "Phone"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "کٹیگری / مد" : "Category"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "جمع کی تاریخ" : "Date Received"}</th>
                            <th className="px-5 py-3 text-center">{isUrdu ? "اقدامات" : "Actions"}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium">
                          {filteredDonations.length === 0 ? (
                            <tr>
                              <td colSpan={7} className="px-5 py-8 text-center text-slate-400">
                                {isUrdu ? "عطیات کا کوئی ریکارڈ تاحال نہیں ملا۔" : "No donation transactions registered."}
                              </td>
                            </tr>
                          ) : (
                            filteredDonations.map(don => (
                              <tr key={don.id} className="hover:bg-slate-50/70 transition-colors">
                                <td className="px-5 py-3.5 text-slate-500 font-mono text-xs">{don.receiptNo}</td>
                                <td className="px-5 py-3.5 font-bold text-slate-800">{don.donorName}</td>
                                <td className="px-5 py-3.5 font-mono text-[#0c4a27] font-bold">Rs {don.amount.toLocaleString()}</td>
                                <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{don.phone || "—"}</td>
                                <td className="px-5 py-3.5">
                                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold">
                                    {don.category}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-slate-500 text-xs">{don.date}</td>
                                <td className="px-5 py-3.5 text-center">
                                  <div className="flex items-center justify-center gap-2">
                                    <button
                                      onClick={() => triggerViewDonationReceipt(don)}
                                      className="p-1 px-2.5 bg-slate-50 hover:bg-[#0c4a27] hover:text-white text-slate-600 border border-slate-200 rounded-lg text-xs transition-colors flex items-center gap-1 cursor-pointer"
                                    >
                                      <Printer className="w-3.5 h-3.5" />
                                      <span>{isUrdu ? "رسید پرنٹ" : "Receipt"}</span>
                                    </button>
                                    <button
                                      onClick={() => handleDeleteDonation(don.id)}
                                      className="p-1 text-slate-400 hover:text-red-600 rounded"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </motion.div>
              )}

              {/* === TAB 5: EXPENSES === */}
              {activeTab === "expenses" && (
                <motion.div
                  key="expenses-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="space-y-6"
                >
                  {/* Actions Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {isUrdu ? "روزمرہ اخراجات بک" : "Overhead Operations Expenses Ledger"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {isUrdu ? "مدرسے کے بلز، تنخواہوں اور دیگر اخراجات کا اندراج" : "Monitor utility payments, teachers disbursements, foods overhead cost"}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddExpenseForm(!showAddExpenseForm)}
                      className="px-4 py-2.5 bg-[#0c4a27] hover:bg-[#07321a] text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isUrdu ? "نیا خرچہ درج کریں" : "Record Expense"}</span>
                    </button>
                  </div>

                  {/* Add Expense Form Collapse */}
                  <AnimatePresence>
                    {showAddExpenseForm && (
                      <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleAddExpense}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 overflow-hidden"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" dir={isUrdu ? "rtl" : "ltr"}>
                          
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "عنوان / تفصیل" : "Expense Title"} *
                            </label>
                            <input
                              type="text"
                              required
                              value={newExpense.title}
                              onChange={e => setNewExpense({ ...newExpense, title: e.target.value })}
                              placeholder={isUrdu ? "جیسے بجلی کا بل" : "Sewer bill / Electricity"}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "اخراجات کی رقم" : "Amount Spent"} (Rs) *
                            </label>
                            <input
                              type="number"
                              required
                              value={newExpense.amount}
                              onChange={e => setNewExpense({ ...newExpense, amount: Number(e.target.value) })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "زمرہ / کیٹیگری" : "Category"}
                            </label>
                            <select
                              value={newExpense.category}
                              onChange={e => setNewExpense({ ...newExpense, category: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            >
                              <option value="Utility (افادیت)">Utility (افادیت)</option>
                              <option value="Salary (تنخواہ)">Salary (تنخواہ)</option>
                              <option value="Maintenance (حفاظت)">Maintenance (حفاظت)</option>
                              <option value="Food (کھانا)">Food (کھانا)</option>
                              <option value="Books (کتب)">Books (کتب)</option>
                              <option value="Other (دیگر)">Other (دیگر)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "تاریخ ادائیگی" : "Date of Payment"}
                            </label>
                            <input
                              type="date"
                              required
                              value={newExpense.date}
                              onChange={e => setNewExpense({ ...newExpense, date: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div className="sm:col-span-2 md:col-span-4">
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "اضافی تفصیل" : "Additional Notes Description"}
                            </label>
                            <textarea
                              value={newExpense.description}
                              onChange={e => setNewExpense({ ...newExpense, description: e.target.value })}
                              rows={2}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                        </div>

                        <div className="flex gap-2 justify-end pt-2">
                          <button
                            type="button"
                            onClick={() => setShowAddExpenseForm(false)}
                            className="px-4 py-2 text-xs bg-slate-100 hover:bg-slate-200 rounded-lg font-medium cursor-pointer"
                          >
                            {isUrdu ? "منسوخ کریں" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 text-xs text-white bg-[#0c4a27] hover:bg-[#07321a] rounded-lg font-bold cursor-pointer"
                          >
                            {isUrdu ? "ریکارڈ محفوظ کریں" : "Save Expense Record"}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Expenses Ledger list */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse" dir={isUrdu ? "rtl" : "ltr"}>
                        <thead>
                          <tr className="bg-slate-50 text-slate-400 text-xs font-mono border-b border-slate-200/60 uppercase">
                            <th className="px-5 py-3 text-right">{isUrdu ? "عنوان" : "Expense Title"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "اخراجات کی رقم" : "Amount Spent"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "زمرہ" : "Category"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "ادائیگی کی تاریخ" : "Date paid"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "وضاحت" : "Description"}</th>
                            <th className="px-5 py-3 text-center">{isUrdu ? "اقدامات" : "Actions"}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium">
                          {filteredExpenses.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                                {isUrdu ? "اخراجات کا کوئی ریکارڈ تاحال درج نہیں ہے۔" : "No operational expenses registered."}
                              </td>
                            </tr>
                          ) : (
                            filteredExpenses.map(exp => (
                              <tr key={exp.id} className="hover:bg-slate-50/70 transition-colors">
                                <td className="px-5 py-3.5 font-bold text-slate-800">{exp.title}</td>
                                <td className="px-5 py-3.5 font-mono text-red-600">Rs {exp.amount.toLocaleString()}</td>
                                <td className="px-5 py-3.5">
                                  <span className="px-2.5 py-1 bg-red-100/60 text-red-800 rounded-full text-xs font-semibold">
                                    {exp.category}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-slate-500 text-xs">{exp.date}</td>
                                <td className="px-5 py-3.5 text-xs text-slate-500 max-w-xs truncate">{exp.description || "—"}</td>
                                <td className="px-5 py-3.5 text-center">
                                  <button
                                    onClick={() => handleDeleteExpense(exp.id)}
                                    className="p-1 px-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </motion.div>
              )}

              {/* === TAB 6: STAFF === */}
              {activeTab === "staff" && (
                <motion.div
                  key="staff-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="space-y-6"
                >
                  {/* Actions Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {isUrdu ? "اساتذہ و عملہ کا دفتر" : "Teachers & Administrators register"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {isUrdu ? "مدرسے کے تمام قاری صاحبان اور نگران عملے کی تنخواہ کی معلومات" : "Manage salaries, roles, designations, daily register marks"}
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddStaffForm(!showAddStaffForm)}
                      className="px-4 py-2.5 bg-[#0c4a27] hover:bg-[#07321a] text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{isUrdu ? "نیا قاری / ملازم شامل کریں" : "Add Staff member"}</span>
                    </button>
                  </div>

                  {/* Add Staff form collapse */}
                  <AnimatePresence>
                    {showAddStaffForm && (
                      <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleAddStaff}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-4 overflow-hidden"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir={isUrdu ? "rtl" : "ltr"}>
                          
                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "قاری / عملہ کا نام" : "Staff Name"} *
                            </label>
                            <input
                              type="text"
                              required
                              value={newStaff.name}
                              onChange={e => setNewStaff({ ...newStaff, name: e.target.value })}
                              placeholder={isUrdu ? "جیسے قاری عاصم" : "Qari Asim"}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "عہدہ / کردار" : "Designation / Role"}
                            </label>
                            <select
                              value={newStaff.role}
                              onChange={e => setNewStaff({ ...newStaff, role: e.target.value })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            >
                              <option value="Teacher (استاد)">Teacher (استاد)</option>
                              <option value="Admin (ناظم)">Admin (ناظم)</option>
                              <option value="Chef (باورچی)">Chef (باورچی)</option>
                              <option value="Guard (چوکیدار)">Guard (چوکیدار)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "ماہانہ تنخواہ" : "Monthly Salary"} (Rs)
                            </label>
                            <input
                              type="number"
                              value={newStaff.salary}
                              onChange={e => setNewStaff({ ...newStaff, salary: Number(e.target.value) })}
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">
                              {isUrdu ? "فون نمبر" : "Phone Number"}
                            </label>
                            <input
                              type="text"
                              value={newStaff.phone}
                              onChange={e => setNewStaff({ ...newStaff, phone: e.target.value })}
                              placeholder="0300-1234567"
                              className="w-full p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-[#0c4a27]"
                            />
                          </div>

                        </div>

                        <div className="flex gap-2 justify-end pt-2">
                          <button
                            type="button"
                            onClick={() => setShowAddStaffForm(false)}
                            className="px-4 py-2 text-xs bg-slate-100 hover:bg-slate-200 rounded-lg font-medium cursor-pointer"
                          >
                            {isUrdu ? "منسوخ کریں" : "Cancel"}
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 text-xs text-white bg-[#0c4a27] hover:bg-[#07321a] rounded-lg font-bold cursor-pointer"
                          >
                            {isUrdu ? "ملازم شامل کریں" : "Save Staff"}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Staff Grid List Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse" dir={isUrdu ? "rtl" : "ltr"}>
                        <thead>
                          <tr className="bg-slate-50 text-slate-400 text-xs font-mono border-b border-slate-200/60 uppercase">
                            <th className="px-5 py-3 text-right">{isUrdu ? "نام ملازم" : "Staff Name"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "رابطہ نمبر" : "Phone"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "عہدہ / عہدہ دار" : "Role"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "ماہانہ تنخواہ" : "Monthly Salary"}</th>
                            <th className="px-5 py-3 text-right">{isUrdu ? "آج کی حاضری سٹیٹس" : "Attendance Status"}</th>
                            <th className="px-5 py-3 text-center">{isUrdu ? "اقدامات" : "Actions"}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm font-medium">
                          {filteredStaff.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                                {isUrdu ? "سٹاف کا ریکارڈ نہیں ملا۔" : "No staff members registered matching search filter."}
                              </td>
                            </tr>
                          ) : (
                            filteredStaff.map(st => (
                              <tr key={st.id} className="hover:bg-slate-50/70 transition-colors">
                                <td className="px-5 py-3.5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#0c4a27] flex items-center justify-center font-bold text-xs uppercase">
                                      {st.name.substring(0, 2)}
                                    </div>
                                    <span className="font-bold text-slate-800">{st.name}</span>
                                  </div>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{st.phone || "—"}</td>
                                <td className="px-5 py-3.5">
                                  <span className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-full text-xs font-semibold">
                                    {st.role}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 font-mono text-slate-800">Rs {st.salary.toLocaleString()}</td>
                                <td className="px-5 py-3.5">
                                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                    st.attendanceToday === "Present"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : st.attendanceToday === "Absent"
                                      ? "bg-red-100 text-red-800"
                                      : "bg-slate-100 text-slate-400"
                                  }`}>
                                    {st.attendanceToday === "Present" 
                                      ? (isUrdu ? "حاضر" : "Present") 
                                      : st.attendanceToday === "Absent" 
                                      ? (isUrdu ? "غیر حاضر" : "Absent") 
                                      : (isUrdu ? "درج نہیں" : "Not Marked")}
                                  </span>
                                </td>
                                <td className="px-5 py-3.5 text-center">
                                  <div className="flex items-center justify-center gap-1.5">
                                    <button
                                      onClick={() => {
                                        // Quick disbursement logger (auto inject into expenses)
                                        const dateStr = new Date().toISOString().split("T")[0];
                                        const addedExpense: Expense = {
                                          id: "exp-" + Date.now(),
                                          title: `${st.name} Salary Payment`,
                                          amount: st.salary,
                                          category: "Salary (تنخواہ)",
                                          date: dateStr,
                                          description: `Salary disbursement for ${st.name} - Role: ${st.role}`
                                        };
                                        setExpenses(prev => [addedExpense, ...prev]);
                                        setNotifications(prev => [
                                          isUrdu 
                                            ? `تنخواہ کی ادائیگی: ${st.name} (Rs ${st.salary.toLocaleString()}) مل گئی۔` 
                                            : `Paid salary of Rs ${st.salary.toLocaleString()} to ${st.name}.`,
                                          ...prev
                                        ]);
                                        alert(isUrdu ? "تنخواہ کی ادائیگی کا ریکارڈ درج کر دیا گیا اور اخراجات تالاب میں شامل ہو گیا۔" : "Salary payment registered in operational expenses ledger!");
                                      }}
                                      title="Disburse salary record to expenses ledger"
                                      className="p-1 px-2.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded text-xs cursor-pointer border border-emerald-300 font-bold font-mono"
                                    >
                                      {isUrdu ? "تنخواہ دیں" : "Pay Salary"}
                                    </button>
                                    <button
                                      onClick={() => handleDeleteStaff(st.id)}
                                      className="p-1.5 text-slate-400 hover:text-red-650 rounded hover:bg-red-50 transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </main>

        {/* Dynamic interactive quick command suggestion bar */}
        <footer id="app-footer" className="bg-white border-t border-slate-200 p-4 shrink-0 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-mono">
            <span>© 2026 {isUrdu ? "مدرسہ مینیجر" : "Madrasa Manager Islamic System"}</span>
            <span>•</span>
            <span>{isUrdu ? "محفوظ اور مستحکم آف لائن لیجر" : "Secure localized data storage ledger"}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-emerald-50 text-[#0c4a27] font-semibold rounded-full border border-emerald-100 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>{isUrdu ? "پروڈکشن تیار ہے" : "Ready for use"}</span>
            </span>
          </div>
        </footer>

      </div>

      {/* Printable Receipt Popper Modal Overlay */}
      <AnimatePresence>
        {isReceiptOpen && receiptData && (
          <ReceiptModal
            isOpen={isReceiptOpen}
            onClose={() => {
              setIsReceiptOpen(false);
              setReceiptData(null);
            }}
            lang={lang}
            data={receiptData}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
