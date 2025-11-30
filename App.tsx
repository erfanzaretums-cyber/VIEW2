
import React, { useState, useEffect } from 'react';
import { PlanData, HeaderInfo, Part } from './types';
import { DAY_NAMES, SUBJECT_OPTIONS, PART_TYPES, SUBJECT_THEMES } from './constants';

// --- Icons ---
const Icons = {
  Edit: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>,
  Printer: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>,
  Upload: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>,
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Trash: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
  Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
  X: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
};

export default function App() {
  const [jsonInput, setJsonInput] = useState("");
  const [planData, setPlanData] = useState<PlanData | null>(null);
  const [headerInfo, setHeaderInfo] = useState<HeaderInfo>({
    studentName: "نام دانش‌آموز",
    consultantName: "نام مشاور",
    startDate: "۱۴۰۴/۹/۹",
    orgName: "مرکز مشاوره کنکور"
  });
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const [showStats, setShowStats] = useState(true);
  
  // Editing State
  const [editingCell, setEditingCell] = useState<{weekIdx: number, dayName: string, partIndex: number} | null>(null);
  const [editPartData, setEditPartData] = useState<Part | null>(null);

  // Parse JSON
  const handleLoadJson = () => {
    try {
      // Cleanup generic markdown if present
      const cleanJson = jsonInput.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(cleanJson);
      if (!parsed.weeks) throw new Error("Invalid structure");
      setPlanData(parsed);

      // Try to auto-fill header info
      if (parsed.general) {
        setHeaderInfo(prev => ({
          ...prev,
          studentName: parsed.general.studentName || prev.studentName,
          consultantName: parsed.general.consultantName || prev.consultantName,
          startDate: parsed.general.startDate || prev.startDate
        }));
      }
    } catch (e) {
      alert("فرمت کد JSON نامعتبر است. لطفا کد را بررسی کنید.");
    }
  };

  // Update a specific part
  const handleSavePart = () => {
    if (!planData || !editingCell || !editPartData) return;
    
    const newWeeks = [...planData.weeks];
    const week = newWeeks[editingCell.weekIdx];
    const day = week.days.find(d => d.dayName === editingCell.dayName);
    
    if (day) {
      // If it's a new part (index exceeds length), push it
      if (editingCell.partIndex >= (day.parts?.length || 0)) {
         if (!day.parts) day.parts = [];
         day.parts.push(editPartData);
      } else {
         day.parts[editingCell.partIndex] = editPartData;
      }
      setPlanData({ ...planData, weeks: newWeeks });
    }
    setEditingCell(null);
  };

  const handleDeletePart = () => {
     if (!planData || !editingCell) return;
     if (confirm("آیا از حذف این پارت مطمئن هستید؟")) {
        const newWeeks = [...planData.weeks];
        const week = newWeeks[editingCell.weekIdx];
        const day = week.days.find(d => d.dayName === editingCell.dayName);
        if (day && day.parts) {
            day.parts.splice(editingCell.partIndex, 1);
            setPlanData({ ...planData, weeks: newWeeks });
        }
        setEditingCell(null);
     }
  };

  const openEditModal = (weekIdx: number, dayName: string, partIndex: number, currentPart?: Part) => {
    setEditingCell({ weekIdx, dayName, partIndex });
    setEditPartData(currentPart || { 
      type: "مطالعه + تست‌کوتاه", 
      subject: "زیست شناسی", 
      topic: "", 
      source: "", 
      tests: "" 
    });
  };

  const getSubjectTheme = (subject: string) => {
    if (!subject) return SUBJECT_THEMES['default'];
    for (const key in SUBJECT_THEMES) {
        if (subject.includes(key)) return SUBJECT_THEMES[key];
    }
    return SUBJECT_THEMES['default'];
  };

  // Calculate Statistics
  const calculateStats = () => {
    if (!planData) return {};
    const stats: Record<string, { parts: number, tests: number }> = {};

    planData.weeks.forEach(week => {
      week.days.forEach(day => {
        day.parts?.forEach(part => {
          if (!stats[part.subject]) {
            stats[part.subject] = { parts: 0, tests: 0 };
          }
          stats[part.subject].parts += 1;
          const t = parseInt(part.tests || "0") || 0;
          stats[part.subject].tests += t;
        });
      });
    });
    return stats;
  };

  if (!planData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4" dir="rtl">
        <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <Icons.Upload />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">ورود کد برنامه</h1>
            <p className="text-gray-500 mt-2">کد JSON تولید شده توسط هوش مصنوعی را اینجا وارد کنید</p>
          </div>
          
          <textarea
            className="w-full h-64 p-4 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm text-gray-600 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none mb-6"
            placeholder='{ "weeks": [ ... ] }'
            dir="ltr"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
          ></textarea>
          
          <button 
            onClick={handleLoadJson}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
          >
            <Icons.Check />
            پردازش و نمایش برنامه
          </button>
        </div>
      </div>
    );
  }

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-gray-100 pb-20 font-sans" dir="rtl">
       
       {/* Toolbar (No Print) */}
       <div className="bg-white border-b border-gray-200 sticky top-0 z-20 no-print shadow-sm">
         <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="font-bold text-lg text-gray-700">ویرایشگر برنامه</div>
            <div className="flex items-center gap-4">
               <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none bg-gray-100 px-3 py-1 rounded hover:bg-gray-200">
                  <input 
                    type="checkbox" 
                    checked={showStats}
                    onChange={(e) => setShowStats(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600"
                  />
                  ضمیمه کردن آمار
               </label>
               <div className="h-6 w-px bg-gray-300 mx-2"></div>
               <button onClick={() => setPlanData(null)} className="text-sm text-gray-500 hover:text-red-500 px-3">بازگشت</button>
               <button 
                 onClick={() => window.print()} 
                 className="px-4 py-2 bg-gray-800 text-white rounded-lg flex items-center gap-2 text-sm font-bold hover:bg-gray-900 transition-colors"
               >
                 <Icons.Printer />
                 دانلود PDF
               </button>
            </div>
         </div>
       </div>

       {/* Editor Inputs (No Print) */}
       <div className="max-w-7xl mx-auto px-4 mt-8 no-print">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
             <div>
               <label className="block text-xs font-bold text-gray-500 mb-1">نام دانش‌آموز</label>
               <input 
                 className="w-full border border-gray-300 bg-white text-gray-900 rounded-lg p-2 text-sm focus:border-blue-400 outline-none font-bold"
                 value={headerInfo.studentName}
                 onChange={e => setHeaderInfo({...headerInfo, studentName: e.target.value})}
                 placeholder="نام دانش‌آموز"
               />
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-500 mb-1">نام مشاور</label>
               <input 
                 className="w-full border border-gray-300 bg-white text-gray-900 rounded-lg p-2 text-sm focus:border-blue-400 outline-none font-bold"
                 value={headerInfo.consultantName}
                 onChange={e => setHeaderInfo({...headerInfo, consultantName: e.target.value})}
                 placeholder="نام مشاور"
               />
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-500 mb-1">تاریخ شروع</label>
               <input 
                 className="w-full border border-gray-300 bg-white text-gray-900 rounded-lg p-2 text-sm focus:border-blue-400 outline-none font-bold"
                 value={headerInfo.startDate}
                 onChange={e => setHeaderInfo({...headerInfo, startDate: e.target.value})}
                 placeholder="1402/xx/xx"
               />
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-500 mb-1">عنوان سازمان/مرکز</label>
               <input 
                 className="w-full border border-gray-300 bg-white text-gray-900 rounded-lg p-2 text-sm focus:border-blue-400 outline-none font-bold"
                 value={headerInfo.orgName}
                 onChange={e => setHeaderInfo({...headerInfo, orgName: e.target.value})}
                 placeholder="مرکز مشاوره..."
               />
             </div>
          </div>
          
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {planData.weeks.map((w, i) => (
              <button
                key={i}
                onClick={() => setActiveWeekIndex(i)}
                className={`px-5 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-all ${
                  activeWeekIndex === i ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                برنامه هفته {w.weekNumber}
              </button>
            ))}
          </div>
       </div>

       {/* Printable Area */}
       <div className="max-w-7xl mx-auto px-4 print:max-w-none print:px-0" id="printable-area">
          {/* Header Info (Repeats on every page technically if we use CSS fixed, but here we just put it top) */}
          <div className="hidden print:block border-b-2 border-gray-800 pb-4 mb-6">
             <div className="flex justify-between items-end">
                <div className="text-right">
                   <h1 className="text-2xl font-black text-gray-900 mb-1">{headerInfo.orgName}</h1>
                   <p className="text-sm font-bold text-gray-600">برنامه مطالعاتی اختصاصی</p>
                </div>
                <div className="text-left text-sm space-y-1">
                   <div><span className="font-bold">دانش‌آموز:</span> {headerInfo.studentName}</div>
                   <div><span className="font-bold">مشاور:</span> {headerInfo.consultantName}</div>
                   <div><span className="font-bold">تاریخ:</span> {headerInfo.startDate}</div>
                </div>
             </div>
          </div>

          {/* Loop over all weeks */}
          {planData.weeks.map((week, wIndex) => (
            <div 
               key={wIndex} 
               className={`${wIndex === activeWeekIndex ? 'block' : 'hidden print:block'} print:break-after-page mb-8 print:mb-0`}
            >
              {/* Week Title */}
              <div className="text-center font-bold text-xl mb-4 bg-gray-100 py-1 rounded print:bg-white print:border print:border-black">
                 برنامه هفته {week.weekNumber}
              </div>

              <div className="space-y-3 print:space-y-0">
                 {DAY_NAMES.map((dayName) => {
                     const day = week.days.find(d => d.dayName === dayName);
                     
                     return (
                         <div key={dayName} className="flex flex-row items-stretch border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm print:shadow-none print:border-black print:rounded-none print:border-b-0 last:print:border-b">
                             {/* Day Column */}
                             <div className="w-24 flex items-center justify-center bg-gray-50 border-l border-gray-200 font-bold text-gray-700 p-2 print:bg-white print:border-black print:text-black print:w-20">
                                 <span className="transform md:rotate-0 whitespace-nowrap">{dayName}</span>
                             </div>
                             
                             {/* Parts Container */}
                             <div className="flex-1 p-2 flex flex-wrap gap-2 print:gap-1">
                                 {day?.parts?.map((part, pIdx) => {
                                     const theme = getSubjectTheme(part.subject);
                                     return (
                                         <div 
                                             key={pIdx}
                                             onClick={() => openEditModal(wIndex, dayName, pIdx, part)}
                                             className={`
                                                 relative group cursor-pointer flex flex-col justify-between
                                                 w-32 min-h-[90px] p-2 rounded-lg border-2 text-xs transition-all hover:scale-105 hover:shadow-md hover:z-10
                                                 ${theme.bg} ${theme.border} ${theme.text}
                                                 print:w-auto print:h-auto print:flex-1 print:min-w-[70px] print:min-h-[80px] print:border print:rounded-none print:shadow-none print:hover:scale-100
                                             `}
                                         >
                                              <div className="font-black text-sm mb-1 truncate leading-tight">{part.subject}</div>
                                              <div className="text-[10px] opacity-80 line-clamp-3 leading-tight mb-1">{part.topic}</div>
                                              <div className="mt-auto flex justify-between items-end pt-1 border-t border-black/10">
                                                  <span className="truncate max-w-[60%] opacity-70" title={part.source}>{part.source}</span>
                                                  {part.tests && part.tests !== "0" && <span className="font-bold bg-white/50 px-1 rounded text-[9px] print:border print:border-black/20 whitespace-nowrap">{part.tests} تست</span>}
                                              </div>
                                         </div>
                                     );
                                 })}
                                 
                                 {/* Add Part Button (Screen Only) */}
                                 <button 
                                    onClick={() => openEditModal(wIndex, dayName, day?.parts?.length || 0)}
                                    className="w-10 flex items-center justify-center rounded-lg border-2 border-dashed border-gray-200 text-gray-300 hover:border-blue-400 hover:text-blue-400 hover:bg-blue-50 transition-colors print:hidden"
                                    title="افزودن پارت"
                                 >
                                    <Icons.Plus />
                                 </button>
                             </div>
                         </div>
                     )
                 })}
              </div>
            </div>
          ))}
          
          {/* Stats Section */}
          {showStats && (
            <div className="hidden print:block break-inside-avoid mt-8 pt-4 border-t-2 border-gray-800">
               <h3 className="font-black text-lg mb-4 text-center">آمار کلی برنامه</h3>
               <div className="grid grid-cols-4 gap-4 text-xs">
                  {Object.entries(stats).map(([subject, stat]) => (
                    <div key={subject} className="border border-black p-2 flex justify-between items-center">
                       <span className="font-bold">{subject}</span>
                       <span>{stat.parts} پارت | {stat.tests} تست</span>
                    </div>
                  ))}
               </div>
               <div className="mt-4 p-4 border border-black rounded text-xs leading-relaxed">
                   <strong className="block text-sm mb-1">توضیحات مشاور:</strong>
                   {planData.summary || "موفقیت اتفاقی نیست..."}
               </div>
            </div>
          )}

       </div>

       {/* Edit Modal (No Print) */}
       {editingCell && editPartData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 no-print animate-in fade-in duration-200">
             <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                   <h3 className="font-bold text-gray-800">ویرایش پارت {editingCell.partIndex + 1} - {editingCell.dayName}</h3>
                   <button onClick={() => setEditingCell(null)} className="text-gray-400 hover:text-red-500"><Icons.X /></button>
                </div>
                
                <div className="p-6 space-y-4">
                   <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">انتخاب درس</label>
                      <div className="relative">
                        <select 
                           value={editPartData.subject}
                           onChange={(e) => setEditPartData({...editPartData, subject: e.target.value})}
                           className="w-full p-3 bg-white border border-gray-200 rounded-xl appearance-none outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-bold text-gray-700"
                        >
                           <option value="" disabled>-- انتخاب کنید --</option>
                           {SUBJECT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                           <option value="سایر">سایر (تایپ دستی)</option>
                        </select>
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="m6 9 6 6 6-6"/></svg>
                        </div>
                      </div>
                      {editPartData.subject === "سایر" && (
                         <input 
                            className="mt-2 w-full p-2 border border-gray-200 rounded-lg text-sm"
                            placeholder="نام درس را بنویسید..."
                            onChange={(e) => setEditPartData({...editPartData, subject: e.target.value})}
                         />
                      )}
                   </div>

                   <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">مبحث / توضیحات</label>
                      <input 
                         value={editPartData.topic}
                         onChange={(e) => setEditPartData({...editPartData, topic: e.target.value})}
                         className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 text-sm"
                         placeholder="مثال: فصل ۱ گفتار ۲"
                      />
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 mb-1.5">منبع</label>
                        <input 
                           value={editPartData.source || ""}
                           onChange={(e) => setEditPartData({...editPartData, source: e.target.value})}
                           className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 text-sm"
                           placeholder="مثال: خیلی سبز"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 mb-1.5">تعداد تست</label>
                        <input 
                           type="text"
                           value={editPartData.tests || ""}
                           onChange={(e) => setEditPartData({...editPartData, tests: e.target.value})}
                           className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 text-sm"
                           placeholder="مثال: 20"
                        />
                      </div>
                   </div>
                   
                   <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">نوع پارت</label>
                      <select 
                         value={editPartData.type}
                         onChange={(e) => setEditPartData({...editPartData, type: e.target.value})}
                         className="w-full p-3 bg-white border border-gray-200 rounded-xl outline-none text-sm"
                      >
                         {PART_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                   </div>
                </div>

                <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between">
                   <button 
                     onClick={handleDeletePart}
                     className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg text-sm font-bold flex items-center gap-2"
                   >
                      <Icons.Trash />
                      حذف پارت
                   </button>
                   <div className="flex gap-2">
                      <button onClick={() => setEditingCell(null)} className="px-4 py-2 text-gray-500 hover:text-gray-700 font-medium">لغو</button>
                      <button 
                        onClick={handleSavePart}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-200 transition-all"
                      >
                        ذخیره تغییرات
                      </button>
                   </div>
                </div>
             </div>
          </div>
       )}

    </div>
  );
}