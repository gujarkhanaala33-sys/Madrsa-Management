import { X, Printer, CheckCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "en" | "ur";
  data: {
    type: "fee" | "donation";
    receiptNo: string;
    name: string;
    amount: number;
    phone: string;
    date: string;
    reference: string; // e.g. Month or category
    guardian?: string; // for students
    division?: string; // for students
  } | null;
}

export default function ReceiptModal({ isOpen, onClose, lang, data }: ReceiptModalProps) {
  if (!isOpen || !data) return null;

  const handlePrint = () => {
    window.print();
  };

  const isUrdu = lang === "ur";

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 print:p-0 print:bg-white print:relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white text-slate-800 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none print:w-full"
      >
        {/* Header - Screen Only */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0d5c34] text-white print:hidden">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#f59e0b]" />
            <span className="font-semibold">{isUrdu ? "رسید پرنٹ کریں" : "Receipt Generator"}</span>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Content */}
        <div className="p-6 md:p-8 space-y-6 dir-ltr text-slate-800" id="receipt-print-area">
          {/* Brand/Madrasa Header */}
          <div className="text-center pb-6 border-b border-dashed border-slate-300">
            <div className="mx-auto w-12 h-12 rounded-xl bg-[#0d5c34] text-white flex items-center justify-center font-bold text-xl mb-2">
              M
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#0d5c34]">مدرسہ مینیجر اسلامی اکیڈمی</h2>
            <h3 className="font-sans text-xs tracking-widest text-slate-500 uppercase mt-1">Madrasa Manager Islamic Academy</h3>
            <p className="text-[10px] text-slate-400 mt-1">GT Road Secondary Block, Pakistan | Tel: 0300-1234567</p>
          </div>

          {/* Receipt Info Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-600">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-sans">Receipt No</p>
              <p className="font-bold text-slate-900">{data.receiptNo}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-400 uppercase font-sans">Date</p>
              <p className="font-bold text-slate-900">{data.date}</p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center my-2">
            <span className="px-4 py-1 bg-emerald-100 text-emerald-800 rounded-full font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              PAID / وصول شدہ
            </span>
          </div>

          {/* Transaction Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden text-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-2 font-bold text-slate-700 text-xs uppercase">Description / تفصیل</th>
                  <th className="px-4 py-2 font-bold text-slate-700 text-xs text-right uppercase">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900">
                      {data.type === "fee" ? (isUrdu ? "طالب علم کا نام" : "Student Name") : (isUrdu ? "عطیہ دہندہ" : "Donor Name")}
                    </p>
                    <p className="text-[11px] text-slate-400">{data.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-slate-900 self-center">
                    {data.name}
                  </td>
                </tr>
                {data.type === "fee" && (
                  <>
                    {data.guardian && (
                      <tr>
                        <td className="px-4 py-2 text-slate-500">{isUrdu ? "سرپرست کا نام" : "Guardian"}</td>
                        <td className="px-4 py-2 text-right font-medium text-slate-800">{data.guardian}</td>
                      </tr>
                    )}
                    {data.division && (
                      <tr>
                        <td className="px-4 py-2 text-slate-500">{isUrdu ? "شعبہ" : "Class/Division"}</td>
                        <td className="px-4 py-2 text-right font-medium text-[#0d5c34] font-semibold">{data.division}</td>
                      </tr>
                    )}
                  </>
                )}
                <tr>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700">
                      {data.type === "fee" ? (isUrdu ? "فیس کا مہینہ" : "Fee Month") : (isUrdu ? "عطیہ کی مد" : "Donation Type")}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-[#0d5c34]">
                    {data.reference}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Large Total Ribbon */}
          <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-between border border-slate-200/50">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Amount Paid</span>
              <span className="text-xs text-slate-500 font-serif">{isUrdu ? "کل ادا شدہ رقم" : "Received Sum"}</span>
            </div>
            <div className="text-right">
              <span className="text-xl md:text-2xl font-extrabold text-[#0d5c34]">Rs {data.amount.toLocaleString()}</span>
              <span className="text-[10px] text-slate-400 block font-mono">PKR (پاکستانی روپیہ)</span>
            </div>
          </div>

          {/* Footer signatures */}
          <div className="grid grid-cols-2 gap-8 pt-10 text-xs text-center border-t border-slate-100 font-mono text-slate-500">
            <div>
              <div className="h-0.5 bg-slate-300 mx-auto w-2/3 mb-2" />
              <p>Depositor Signature</p>
            </div>
            <div>
              <div className="h-0.5 bg-[#0d5c34]/40 mx-auto w-2/3 mb-2" />
              <p className="text-[#0d5c34] font-bold">Authorized Officer</p>
            </div>
          </div>

          <div className="text-center text-[10px] text-slate-400 pt-2 italic">
            "جزاک اللہ خیرا۔ اللہ آپ کے صدقات اور خدمات قبول فرمائے۔"
          </div>
        </div>

        {/* Buttons - Screen Only */}
        <div className="bg-slate-100 px-6 py-4 flex gap-3 justify-end print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            {isUrdu ? "بند کریں" : "Close"}
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0d5c34] hover:bg-[#0a4828] rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-700/20"
          >
            <Printer className="w-4 h-4" />
            <span>{isUrdu ? "سلپ پرنٹ کریں" : "Print Slip"}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
