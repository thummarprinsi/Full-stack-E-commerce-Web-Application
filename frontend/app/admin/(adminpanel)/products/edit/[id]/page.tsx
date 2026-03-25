"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { ArrowLeft, Save, IndianRupee, Hash, Layers, FileText, X, Upload, RefreshCcw } from "lucide-react";
import api from "@/services/api";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "", price: "", category: "", stock: "", description: "",
    isActive: "true", isFeatured: false, 
    image: [] as File[], 
    oldImage: [] as string[],
  });

  const categories = ["Women", "Men", "Kids", "Accessories", "Electronics", "Footwear"];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${productId}`);
        const p = res.data.data;
        setForm({
          name: p.name, price: p.price.toString(), category: p.category,
          stock: p.stock.toString(), description: p.description,
          isActive: p.isActive ? "true" : "false", isFeatured: p.isFeatured,
          image: [], 
          oldImage: Array.isArray(p.image) ? p.image : [p.image],
        });
      } catch (err) {
        toast.error("Access Denied or Not Found");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setForm({ ...form, image: [...form.image, ...selectedFiles] });
    }
  };

  const removeOldImage = (imgUrl: string) => {
    setForm({ ...form, oldImage: form.oldImage.filter(img => img !== imgUrl) });
  };

  const removeNewImage = (index: number) => {
    setForm({ ...form, image: form.image.filter((_, i) => i !== index) });
  };

  const handleUpdate = async (e: any) => {
    e.preventDefault();
    if (form.image.length === 0 && form.oldImage.length === 0) {
      return toast.error("At least one image is required!");
    }

    try {
      setSaving(true);
      const data = new FormData();
      data.append("name", form.name);
      data.append("price", form.price);
      data.append("category", form.category);
      data.append("stock", form.stock);
      data.append("description", form.description);
      data.append("isActive", form.isActive);
      data.append("isFeatured", String(form.isFeatured));
      data.append("oldImage", JSON.stringify(form.oldImage));

      form.image.forEach(file => data.append("image", file));

      await api.put(`/products/${productId}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Synchronized successfully!");
      router.push("/admin/products");
    } catch (err) {
      toast.error("Update sequence failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Loading Record...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      <button onClick={() => router.back()} className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-all">
        <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Exit Editor
      </button>

      <form onSubmit={handleUpdate} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-100/50 space-y-8">
             <h2 className="text-2xl font-black uppercase italic tracking-tighter flex items-center gap-3">
              Modifying <span className="text-blue-600">Product</span>
            </h2>
            
            <div className="space-y-6">
              <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full bg-gray-50 p-5 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-blue-500 outline-none transition-all" placeholder="Product Title" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative flex items-center">
                  <IndianRupee className="absolute left-5 text-gray-400" size={16}/>
                  <input type="number" name="price" value={form.price} onChange={handleChange} className="w-full bg-gray-50 p-5 pl-12 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-blue-500 outline-none transition-all" />
                </div>
                <div className="relative flex items-center">
                  <Hash className="absolute left-5 text-gray-400" size={16}/>
                  <input type="number" name="stock" value={form.stock} onChange={handleChange} className="w-full bg-gray-50 p-5 pl-12 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>

              <select name="category" value={form.category} onChange={handleChange} className="w-full bg-gray-50 p-5 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-blue-500 outline-none appearance-none">
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>

              <textarea name="description" value={form.description} onChange={handleChange} rows={6} className="w-full bg-gray-50 p-6 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-blue-500 outline-none resize-none" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-100/50">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 text-center">Product Media (Max 5)</p>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              {form.oldImage.map((img, i) => (
                <div key={`old-${i}`} className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 group">
                  <img src={img} className="w-full h-full object-cover" alt="" />
                  <button type="button" onClick={() => removeOldImage(img)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <X size={12} />
                  </button>
                </div>
              ))}

              {form.image.map((file, i) => (
                <div key={`new-${i}`} className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 group">
                  <img src={URL.createObjectURL(file)} className="w-full h-full object-cover opacity-70" alt="" />
                  <button type="button" onClick={() => removeNewImage(i)} className="absolute top-1 right-1 bg-black text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <X size={12} />
                  </button>
                </div>
              ))}

              {(form.oldImage.length + form.image.length) < 5 && (
                <div className="relative aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center bg-gray-50 hover:border-blue-500 transition-all cursor-pointer">
                  <input type="file" multiple onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-[8px] font-bold uppercase text-gray-400 mt-2">Add Photo</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-black p-10 rounded-[2.5rem] shadow-2xl shadow-blue-200/50 space-y-8">
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-[11px] font-black uppercase tracking-widest text-gray-300">Featured</span>
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="w-6 h-6 rounded-lg bg-gray-800 border-none text-blue-500 focus:ring-0" />
            </label>

            <select name="isActive" value={form.isActive} onChange={handleChange} className="w-full bg-gray-800 border-none p-4 rounded-xl font-bold text-xs uppercase tracking-widest text-white outline-none">
              <option value="true">Active (Live)</option>
              <option value="false">Inactive (Draft)</option>
            </select>
            
            <button type="submit" disabled={saving} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-700 flex items-center justify-center gap-3">
              {saving ? "SAVING..." : <><Save size={18}/> Commit Update</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}