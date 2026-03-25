import { Loader2 } from "lucide-react";

export default function AdminLoading() {
  return (

<div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-2" />
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Verifying Admin Access...</p>
      </div>
    )
}