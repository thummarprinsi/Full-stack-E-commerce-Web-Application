"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Edit3, Trash2, RotateCcw, Plus, Package, Eye, EyeOff } from "lucide-react";
import api from "@/services/api";

type Product = {
  _id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  isActive: boolean;
  isDeleted: boolean;
  image?: string;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchProducts = async () => {
    try {
      const res = await api.get("/admin/products");
      setProducts(res.data.data || res.data);
    } catch {
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (id: string) => {
    try {
      await api.put(`/products/restore/${id}`, {});
      toast.success("Product restored!");
      fetchProducts();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Restore failed");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Move this product to archive?")) return;
    try {
      await api.patch(`/products/${id}`, {});
      toast.success("Product archived");
      fetchProducts();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <div className="p-20 text-center font-black animate-pulse text-gray-400">LOADING INVENTORY...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter text-gray-900 flex items-center gap-3">
            <Package className="text-orange-600" /> Inventory
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-1">Manage your product catalog</p>
        </div>
        <button
          onClick={() => router.push("/admin/products/add")}
          className="flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition shadow-lg active:scale-95"
        >
          <Plus size={16} /> Add New Product
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] font-black uppercase text-gray-400 border-b border-gray-100">
                <th className="p-6">Product Details</th>
                <th className="p-6 text-center">Price</th>
                <th className="p-6 text-center">Category</th>
                <th className="p-6 text-center">Stock</th>
                <th className="p-6 text-center">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((p) => (
                <tr key={p._id} className={`group hover:bg-gray-50/80 transition ${p.isDeleted ? "opacity-60 bg-gray-50/30" : ""}`}>
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gray-100 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0">
                        {p.image ? (
                          <img src={p.image[0]} alt="" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400 font-bold">NO IMG</div>
                        )}
                      </div>
                      <div>
                        <p className="font-black text-gray-900 uppercase tracking-tighter leading-tight">{p.name}</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase mt-1 tracking-wider">{p.isDeleted ? "Archived" : "Public"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6 text-center font-black text-gray-900 italic">₹{p.price}</td>
                  <td className="p-6 text-center">
                    <span className="text-[10px] font-black uppercase px-3 py-1 bg-gray-100 rounded-lg text-gray-600">{p.category}</span>
                  </td>
                  <td className="p-6 text-center font-bold text-sm text-gray-700">{p.stock}</td>
                  <td className="p-6 text-center">
                    <div className="flex justify-center">
                      {!p.isActive || p.stock === 0 ? (
                        <span className="flex items-center gap-1.5 px-3 py-1 text-[9px] font-black uppercase rounded-full bg-red-100 text-red-600">
                          <EyeOff size={10} /> Inactive
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 px-3 py-1 text-[9px] font-black uppercase rounded-full bg-emerald-100 text-emerald-600">
                          <Eye size={10} /> Active
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      {!p.isDeleted ? (
                        <>
                          <button onClick={() => router.push(`/admin/products/edit/${p._id}`)} className="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition shadow-sm">
                            <Edit3 size={16} />
                          </button>
                          <button onClick={() => handleDelete(p._id)} className="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition shadow-sm">
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : (
                        <button onClick={() => handleRestore(p._id)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest hover:bg-black transition">
                          <RotateCcw size={14} /> Restore
                        </button>
                      )}
                    </div>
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