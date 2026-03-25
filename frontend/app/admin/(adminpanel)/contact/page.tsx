"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Trash2, Send, ShieldCheck, Mail, User, MessageSquare, Clock, ArrowRight } from "lucide-react";
import api from "@/services/api";



const AdminContact = () => {
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const res = await api.get("/contact/admin/all");
      setMessages(res.data || []);
    } catch (err) { 
      console.error(err); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleReply = async (id: string) => {
    if (!replyText[id]) return toast.error("Please type a response");
    try {
      await api.put(`/contact/admin/reply/${id}`, { reply: replyText[id] });
      toast.success("Response dispatched!");
      setReplyText({ ...replyText, [id]: "" });
      fetchAll();
    } catch (err) { toast.error("Transmission failed"); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Purge this communication?")) return;
    try {
      await api.delete(`/contact/admin/delete/${id}`);
      toast.success("Message erased");
      fetchAll();
    } catch (err) { toast.error("Deletetion failed"); }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[70vh] space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Loading Intelligence...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 space-y-10">
      
      {/* --- PREMIUM HEADER --- */}
      <div className="relative overflow-hidden bg-gray-800 rounded-[3rem] p-12 text-white shadow-2xl mx-6 mt-6">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
               <div className="p-2 bg-indigo-500 rounded-lg">
                  <ShieldCheck size={20} className="text-white" />
               </div>
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Secured Terminal</span>
            </div>
            <h1 className="text-5xl font-black uppercase italic tracking-tighter leading-none">Admin <span className="text-indigo-500">Inbox</span></h1>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.4em] mt-4 opacity-70">Client Relations & Inquiry Management</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl">
             <div className="text-center">
                <p className="text-4xl font-black italic text-indigo-500 leading-none">{messages.length}</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-gray-500 mt-2">Total Tickets</p>
             </div>
          </div>
        </div>
        {/* Background Blur Effect */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-600/20 blur-[100px] rounded-full"></div>
      </div>

      {/* --- MESSAGES GRID --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 gap-8">
        {messages.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-gray-100 rounded-[3rem] p-20 text-center">
            <MessageSquare size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">No active inquiries in queue</p>
          </div>
        ) : (
          messages.map((msg: any) => (
            <div key={msg._id} className="group bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-500 overflow-hidden">
              <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-gray-50">
                
                {/* Left Side: Content */}
                <div className="flex-1 p-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className={`text-[9px] font-black uppercase px-5 py-1.5 rounded-full tracking-widest ${msg.status === 'replied' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-orange-50 text-orange-600 border border-orange-100'}`}>
                        {msg.status}
                      </span>
                      <div className="flex items-center gap-1.5 text-gray-300">
                        <Clock size={12} />
                        <span className="text-[10px] font-bold">{new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tighter text-gray-900 mb-2 italic">"{msg.subject}"</h3>
                  
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                      <User size={12} className="text-indigo-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">{msg.userId?.name || msg.name}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                      <Mail size={12} className="text-indigo-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">{msg.userId?.email || msg.email}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-50">
                    <p className="text-gray-600 font-medium text-sm leading-relaxed tracking-wide">{msg.message}</p>
                  </div>
                </div>

                {/* Right Side: Actions/Reply */}
                <div className="w-full lg:w-[400px] p-10 bg-gray-50/30 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">Response Terminal</span>
                       <button onClick={() => handleDelete(msg._id)} className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                          <Trash2 size={20} />
                       </button>
                    </div>

                    {msg.adminReply ? (
                      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative">
                        <div className="absolute -left-2 top-6 w-1 h-10 bg-indigo-500 rounded-full"></div>
                        <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-3">Official Reply Sent</p>
                        <p className="text-sm font-bold text-gray-800 italic leading-relaxed">"{msg.adminReply}"</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <textarea 
                          placeholder="Compose your official response..." 
                          value={replyText[msg._id] || ""}
                          onChange={(e) => setReplyText({...replyText, [msg._id]: e.target.value})}
                          className="w-full bg-white px-6 py-5 rounded-[1.5rem] outline-none font-bold text-sm border-2 border-transparent focus:border-indigo-500 transition-all min-h-[120px] shadow-sm"
                        />
                        <button 
                          onClick={() => handleReply(msg._id)} 
                          className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-200 transition-all flex items-center justify-center gap-3"
                        >
                          Send Response <Send size={14} />
                        </button>
                      </div>
                    )}
                  </div>

                  {msg.status !== 'replied' && (
                    <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase text-orange-400 animate-pulse">
                      <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
                      Awaiting Action
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminContact;