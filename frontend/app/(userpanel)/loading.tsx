 
 export default function UserLoading() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[999]">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-gray-100 border-t-black rounded-full animate-spin"></div>
      <span className="text-[10px] font-black tracking-[0.3em] uppercase">Loading Experience.........</span>
    </div>
  </div>
  )
}
 
