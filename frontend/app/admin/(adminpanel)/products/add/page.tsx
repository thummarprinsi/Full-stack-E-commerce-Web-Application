"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, CheckCircle, PackagePlus, IndianRupee, Hash, Layers, FileText, X } from "lucide-react";
import api from "@/services/api";

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [form, setForm] = useState({
    name: "", price: "", category: "", stock: "", description: "",
    isActive: "true", isFeatured: false, image: [] as File[], 
  });

  const categories = ["Women", "Men", "Kids", "Accessories", "Electronics", "Footwear"];

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      // Max 5 images limit
      if (form.image.length + selectedFiles.length > 5) {
        return toast.error("Maximum 5 images allowed");
      }
      setForm({ ...form, image: [...form.image, ...selectedFiles] });
    }
  };

  const removeImage = (index: number) => {
    setForm({ ...form, image: form.image.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.category || !form.stock || !form.description || form.image.length === 0) {
      return toast.error("Please fill all fields and upload at least one image");
    }

    try {
      setLoading(true);
      const data = new FormData();
      
      
      form.image.forEach((file) => {
        data.append("image", file);
      });

      
      data.append("name", form.name);
      data.append("price", String(form.price)); 
      data.append("category", form.category);
      data.append("stock", String(form.stock));
      data.append("description", form.description);
      data.append("isActive", form.isActive);
      data.append("isFeatured", String(form.isFeatured));

     
      await api.post("/products", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

      toast.success("Product launched successfully!");
      router.push("/admin/products");
    } catch (err: any) {
      console.log("Error launching product:", err);
      toast.error(err?.response?.data?.message || "Launch failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* ડિઝાઈન સેમ ટુ સેમ છે */}
      <button onClick={() => router.back()} className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-all">
        <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Return to catalog
      </button>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-100/50 space-y-8">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter flex items-center gap-3">
              <PackagePlus className="text-orange-600" /> Core <span className="text-orange-600">Details</span>
            </h2>

            <div className="space-y-6">
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Product Title" className="w-full bg-gray-50 p-5 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-orange-500 outline-none" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Selling Price" className="w-full bg-gray-50 p-5 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-orange-500 outline-none" />
                <input type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="Inventory Stock" className="w-full bg-gray-50 p-5 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-orange-500 outline-none" />
              </div>

              <select name="category" value={form.category} onChange={handleChange} className="w-full bg-gray-50 p-5 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-orange-500 outline-none">
                <option value="">Choose Category</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>

              <textarea name="description" value={form.description} onChange={handleChange} rows={6} className="w-full bg-gray-50 p-6 rounded-[1.5rem] font-bold border-2 border-transparent focus:border-orange-500 outline-none" placeholder="Product Narrative..." />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-100/50">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 text-center">Media (Max 5)</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {form.image.map((file, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden border group">
                  <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" alt="" />
                  <button type="button" onClick={() => removeImage(index)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100"><X size={12} /></button>
                </div>
              ))}
              {form.image.length < 5 && (
                <div className="relative aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center bg-gray-50 hover:border-orange-500 cursor-pointer">
                  <input type="file" multiple onChange={handleImageChange} className="absolute inset-0 opacity-0" accept="image/*" />
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-[8px] font-bold uppercase text-gray-400 mt-2">Add Photo</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-black p-10 rounded-[2.5rem] space-y-8">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-[11px] font-black uppercase text-gray-300">Featured</span>
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="w-6 h-6 rounded bg-gray-800 text-orange-500" />
            </label>
            <select name="isActive" value={form.isActive} onChange={handleChange} className="w-full bg-gray-800 text-white p-4 rounded-xl font-bold uppercase text-xs">
              <option value="true">Live</option>
              <option value="false">Draft</option>
            </select>
            <button type="submit" disabled={loading} className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              {loading ? "SAVING..." : "Finalize Launch"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}