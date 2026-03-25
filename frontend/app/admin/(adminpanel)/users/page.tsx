"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Users, ShieldAlert, ShieldCheck, Mail, Calendar, Hash } from "lucide-react";
import api from "@/services/api";

type User = { _id: string; name: string; email: string; createdAt: string; role: string; status: string; };

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data.data);
    } catch (err: any) {
      toast.error("Access denied or API error");
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (id: string, action: 'block' | 'unblock') => {

     if (!confirm(`Are you sure you want to ${action} this user?`)) return;

    
    try {
      const res = await api.patch(`/admin/users/${action}/${id}`, {});
  

      if (res.data.success) {
        toast.success(`User ${action}ed`);
        setUsers(prev => prev.map(u => u._id === id ? { ...u, status: action === 'block' ? 'inactive' : 'active' } : u));
      }
      else{
        toast.error(res.data.message || "Operation failed");
      }
    } catch (err: any) { toast.error("Operation failed"); }
  };

  useEffect(() => { fetchUsers(); }, []);

  return (
    <div className="space-y-10 pb-20">
      <div className="bg-gray-800 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
          <div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter">Member <span className="text-blue-500">Registry</span></h1>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-3">Access control & User security</p>
          </div>
          <div className="flex gap-4">
             <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">Active Accounts</p>
                <p className="text-2xl font-black italic">{users.filter(u => u.status === 'active').length}</p>
             </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100">
              <th className="p-8"><Hash size={14}/></th>
              <th className="p-8">Identity</th>
              <th className="p-8">System Access</th>
              <th className="p-8 text-center">Registration</th>
              <th className="p-8 text-right">Security Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user, idx) => (
              <tr key={user._id} className="group hover:bg-blue-50/30 transition-all duration-300">
                <td className="p-8 font-black text-gray-300">{(idx + 1).toString().padStart(2, '0')}</td>
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-black text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-gray-900 uppercase tracking-tighter leading-none mb-1 text-lg">{user.name}</p>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Mail size={12} />
                        <span className="text-[10px] font-bold">{user.email}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-8">
                  <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${user.status === 'active' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    {user.status}
                  </span>
                </td>
                <td className="p-8 text-center font-bold text-gray-400 text-sm italic">
                  {new Date(user.createdAt).toLocaleDateString('en-GB')}
                </td>
                <td className="p-8 text-right">
                  {user.status === "active" ? (
                    <button onClick={() => handleStatus(user._id, 'block')} className="group/btn relative px-6 py-3 rounded-2xl bg-white border border-yellow-100 text-yellow-600 font-black text-[10px] uppercase tracking-widest hover:bg-yellow-500 hover:text-white transition-all shadow-sm">
                      <div className="flex items-center gap-2"><ShieldAlert size={14}/> Restrict</div>
                    </button>
                  ) : (
                    <button onClick={() => handleStatus(user._id, 'unblock')} className="px-6 py-3 rounded-2xl bg-black text-white font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg">
                      <div className="flex items-center gap-2"><ShieldCheck size={14}/> Authorize</div>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}