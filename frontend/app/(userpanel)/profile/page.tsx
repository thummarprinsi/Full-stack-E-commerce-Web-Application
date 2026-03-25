"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { 
  User as UserIcon, Camera, Save, Edit3, MapPin, 
  Mail, Phone, Globe, ShieldCheck, 
  Package, LogOut, ChevronRight, CheckCircle2
} from "lucide-react";
import { useRouter } from "next/navigation";
import api from "@/services/api";

type User = {
  id?: string; name: string; email: string; phone: string; gender: string;
  language: string; occupation: string; avatar: string; address: string,createdAt?: string,updatedAt?: string;
};

const defaultAvatar = "https://ohmylens.com/wp-content/uploads/2017/06/dummy-profile-pic.png";

const ProfilePage = () => {
  const [user, setUser] = useState<User>({
    id: "Not set", name: "Not set", email: "Not set", phone: "Not set", 
    gender: "Not set", language: "Not set", occupation: "Not set", 
    address: "Not set", avatar: defaultAvatar,
  });

  const fields = [user.name, user.phone, user.address, user.avatar !== defaultAvatar ? user.avatar : ""];
  const completed = fields.filter((f) => f && f !== "Not set").length;
  const percent = Math.round((completed / fields.length) * 100);

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/auth/get-profile");
      if (data.success) {
        const u = data.user;
        setUser({
          id: u._id,
          name: u.name || "Not set", email: u.email || "Not set", phone: u.phone || "Not set",
          gender: u.gender || "Not set", language: u.language || "Not set",
          occupation: u.occupation || "Not set", address: u.address || "Not set",
          avatar: u.avatar || defaultAvatar, createdAt: u.createdAt || "Not set",
          updatedAt: u.updatedAt || "Not set"
        });
      }
    } catch (err) { router.push("/login"); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProfile(); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const re = /^[0-9\b]+$/;
      if (value !== "" && !re.test(value)) return;
      if (value.length > 10) return;
    }
    setUser({ ...user, [name]: value });
  };

  const handleSave = async () => {
    if (user.name.trim().length < 3) return toast.error("Name too short");
    if (user.phone.length !== 10) return toast.error("Invalid phone");

    try {
      const { data } = await api.put("/auth/update-profile", user);
      if (data.success) {
        toast.success("Profile Updated ✨");
        setEditMode(false);
        fetchProfile();
      }
    } catch (err) { toast.error("Update failed"); }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      router.push("/login");
    } catch (err) { toast.error("Logout failed"); }
  };

  const handleAvatarUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("avatar", file);
    try {
      const { data } = await api.put("/auth/update-avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      if (data.success) {
        toast.success("Photo Updated!");
        fetchProfile();
      }
    } catch (err) { toast.error("Upload failed"); }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-10 h-10 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 pb-20">
      
      {/* Dynamic Header Background */}
      <div className="h-64 bg-indigo-600/10 border-b border-indigo-100/50" />

      <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-10">
        
        {/* Profile Card Header */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-white flex flex-col md:flex-row items-center justify-between gap-8 mb-8 transition-all hover:shadow-[0_20px_50px_rgba(79,70,229,0.08)]">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative group">
              <div className="w-32 h-32 rounded-[2rem] overflow-hidden shadow-xl ring-4 ring-white">
                <img src={user.avatar} className="w-full h-full object-cover" alt="Profile" />
              </div>
              <button 
                onClick={() => document.getElementById("avatarUpload")?.click()}
                className="absolute -bottom-2 -right-2 p-3 bg-white border border-slate-100 text-indigo-600 rounded-2xl shadow-lg hover:bg-indigo-600 hover:text-white transition-all"
              >
                <Camera size={18} />
              </button>
              <input type="file" id="avatarUpload" className="hidden" onChange={handleAvatarUpload} />
            </div>

            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <h1 className="text-3xl font-black tracking-tight">{user.name}</h1>
                <CheckCircle2 size={22} className="text-indigo-500 fill-indigo-50" />
              </div>
              <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">{user.occupation || "Member Account"}</p>
              
              <div className="mt-4 flex items-center gap-3">
                <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 transition-all duration-700" style={{ width: `${percent}%` }} />
                </div>
                <span className="text-xs font-black text-indigo-600 uppercase">{percent}% Done</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            {!editMode ? (
              <button 
                onClick={() => setEditMode(true)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-100 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Edit3 size={18} /> Edit Profile
              </button>
            ) : (
              <button 
                onClick={handleSave}
                className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-emerald-100 hover:scale-[1.02] transition-all"
              >
                <Save size={18} /> Save Now
              </button>
            )}
            <button 
              onClick={handleLogout}
              className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all border border-red-100/50"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Action Sidebar - Clean & Clickable only */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-[2rem] p-3 shadow-sm border border-slate-100">
              <SidebarLink 
                icon={<Package size={20}/>} 
                label="Order History" 
                onClick={() => router.push("/my-order")} 
              />
              <SidebarLink 
                icon={<ShieldCheck size={20}/>} 
                label="Security Settings" 
                onClick={() => router.push("/change-password")} 
              />
            </div>

            <div className="bg-indigo-500 rounded-[2rem] p-8 text-white relative overflow-hidden group transition-all hover:scale-[1.02]">
              <h4 className="font-bold text-xl mb-2">Support Center</h4>
              <p className="text-indigo-100 text-sm mb-6 opacity-80">Got questions? We're here to help you 24/7.</p>
              <button className="w-full py-4 bg-white/20 cursor-pointer backdrop-blur-md rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-white/30 transition-all"
              onClick={() => router.push("/contact")}>
                Get Help
              </button>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-all" />
            </div>
          </div>

          {/* Main Info Area */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-10 border-b border-slate-50 pb-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <UserIcon size={20} />
                </div>
                <h3 className="font-bold text-xl tracking-tight">Personal Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <InteractiveField label="Legal Full Name" name="name" value={user.name} onChange={handleChange} editMode={editMode} />
                <InteractiveField label="Primary Phone" name="phone" value={user.phone} onChange={handleChange} editMode={editMode} />
                
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Gender</label>
                  <select 
                    name="gender" 
                    value={user.gender} 
                    onChange={handleChange} 
                    disabled={!editMode}
                    className={`w-full p-4 rounded-2xl border-2 font-bold text-sm transition-all appearance-none ${
                      editMode ? "border-indigo-100 bg-indigo-50/30 focus:border-indigo-600 outline-none" : "border-transparent bg-slate-50/50 cursor-not-allowed"
                    }`}
                  >
                    <option value="Not set">Choose Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <InteractiveField label="Job Occupation" name="occupation" value={user.occupation} onChange={handleChange} editMode={editMode} />
                <InteractiveField label="Preferred Language" name="language" value={user.language} onChange={handleChange} editMode={editMode} />
                <InteractiveField label="Email (Linked)" name="email" value={user.email} editMode={false} />
                
                <div className="md:col-span-2">
                  <InteractiveField label="Current Residential Address" name="address" value={user.address} onChange={handleChange} editMode={editMode} />
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-50 flex flex-wrap gap-8">
                <div className="flex items-center gap-3">
                  <Globe size={18} className="text-slate-300" />
                  <div>
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">Last Sync</p>
                    <p className="text-xs font-bold text-slate-600">{user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'Today'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-slate-300" />
                  <div>
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">Profile ID</p>
                    <p className="text-xs font-bold text-slate-600">{user.id}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- Custom Interactive Components ---

const SidebarLink = ({ icon, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-5 rounded-[1.5rem] hover:bg-indigo-50 group transition-all"
  >
    <div className="flex items-center gap-4 text-slate-600 group-hover:text-indigo-600">
      <div className="transition-transform group-hover:scale-110">{icon}</div>
      <span className="font-bold text-sm tracking-tight">{label}</span>
    </div>
    <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
  </button>
);

const InteractiveField = ({ label, name, value, onChange, editMode }: any) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
    <input
      name={name} 
      value={value} 
      onChange={onChange} 
      disabled={!editMode}
      className={`w-full p-4 rounded-2xl border-2 font-bold text-sm transition-all ${
        editMode 
        ? "border-indigo-100 bg-white focus:border-indigo-600 outline-none shadow-sm" 
        : "border-transparent bg-slate-50/50 text-slate-500 cursor-not-allowed"
      }`}
    />
  </div>
);

export default ProfilePage;