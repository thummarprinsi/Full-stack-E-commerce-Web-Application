"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { 
  Send, MessageSquare, Clock, CheckCircle2, 
  AlertCircle, Mail, User as UserIcon, HelpCircle 
} from "lucide-react";
import api from "@/services/api";



const UserContactPage = () => {
  const [formData, setFormData] = useState({ subject: "", message: "" });
  const [myMessages, setMyMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

 
  const fetchHistory = async () => {
    try {
      
      const res = await api.get("/contact/my-message");
      setMyMessages(res.data || []);
    } catch (err) {
      
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => { fetchHistory(); }, []);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.subject.trim() || !formData.message.trim()) {
      return toast.error("Please fill all fields");
    }

    setLoading(true);
    try {
      
      await api.post("/contact/submit", formData);
      toast.success("Query submitted successfully!");
      setFormData({ subject: "", message: "" });
      fetchHistory(); 
    } catch (err: any) {
      console.error("Submission error:", err);
      toast.error("Failed to send");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="min-h-screen flex items-center justify-center font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">Establishing Secure Connection...</div>;

  return (
    <div className="min-h-screen bg-[#FBFBFD] pt-20 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Section */}
        <div className="mb-16">
          <h1 className="text-6xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-4">
            Help <span className="text-indigo-600 underline decoration-8 underline-offset-8">Center</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Direct Support • Registered Access Only</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Form Side */}
          <div className="lg:col-span-5">
            <div className="bg-white p-10 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] border border-gray-100 sticky top-32 transition-all">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 bg-black rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-gray-200">
                  <HelpCircle size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase italic leading-none">New Query</h3>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Average Response: 2-4 Hours</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="group">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Inquiry Subject</label>
                   <input 
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder="E.g. Technical Support, Billing"
                    className="w-full py-4 border-b-2 border-gray-50 focus:border-black outline-none font-bold text-sm transition-all bg-transparent placeholder:text-gray-200"
                   />
                </div>

                <div className="group">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Message Detail</label>
                   <textarea 
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describe your issue in detail..."
                    className="w-full py-4 border-b-2 border-gray-50 focus:border-black outline-none font-bold text-sm transition-all bg-transparent resize-none placeholder:text-gray-200"
                   />
                </div>

                <button 
                  disabled={loading}
                  className="w-full bg-black text-white py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-2xl shadow-indigo-100 active:scale-[0.98]"
                >
                  {loading ? "Processing..." : "Submit Ticket"}
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>

          {/* History Side */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-10 border-b border-gray-100 pb-6">
               <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">Communication History</h3>
               <span className="bg-gray-100 px-3 py-1 rounded-full text-[9px] font-black">{myMessages.length} Tickets</span>
            </div>

            <div className="space-y-8 h-[700px] overflow-y-auto pr-4 custom-scrollbar">
              {myMessages.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-gray-100">
                  <MessageSquare size={48} className="mx-auto text-gray-100 mb-4" />
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">No Active Conversations</p>
                </div>
              ) : (
                myMessages.map((msg: any) => (
                  <div key={msg._id} className="relative pl-10 border-l-2 border-gray-100 py-2 transition-all hover:border-black">
                    {/* Progress Dot */}
                    <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full border-4 border-[#FBFBFD] bg-gray-200 group-hover:bg-black transition-all"></div>
                    
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-50 hover:shadow-xl hover:shadow-gray-100 transition-all">
                      <div className="flex justify-between items-start mb-6">
                        <div className="space-y-2">
                           <div className="flex items-center gap-3">
                             <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-tighter ${msg.status === 'replied' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                               {msg.status}
                             </span>
                             <span className="text-[9px] font-bold text-gray-300 uppercase italic flex items-center gap-1">
                               <Clock size={10} /> {new Date(msg.createdAt).toLocaleDateString()}
                             </span>
                           </div>
                           <h4 className="text-2xl font-black tracking-tighter uppercase italic">{msg.subject}</h4>
                        </div>
                      </div>

                      <p className="text-sm font-medium text-gray-500 mb-6 leading-relaxed italic">
                        "{msg.message}"
                      </p>

                      {msg.adminReply ? (
                        <div className="p-6 bg-indigo-50 rounded-[2rem] border border-indigo-100 relative group/reply">
                          <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                             <CheckCircle2 size={12} /> Official Response
                          </p>
                          <p className="text-sm font-bold text-indigo-900 leading-relaxed italic">
                            {msg.adminReply}
                          </p>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-orange-400 italic">
                          <AlertCircle size={14} />
                          <p className="text-[10px] font-bold uppercase tracking-widest">Waiting for team response...</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserContactPage;