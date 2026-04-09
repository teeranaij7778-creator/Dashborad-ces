import { Link } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import AdminTab from '../tabs/AdminTab.jsx'

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white shadow-md border-b-4 border-[#9DC41A]">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-semibold
                       text-[#6a8a10] hover:text-white
                       bg-[#9DC41A]/10 hover:bg-[#9DC41A]
                       px-3 py-1.5 rounded-lg border border-[#9DC41A]/30
                       transition-all duration-150"
          >
            <ArrowLeft size={14} />
            กลับ Dashboard
          </Link>

          <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
            <img
              src="/ais-logo.jpg"
              alt="AIS"
              className="h-8 w-auto object-contain"
              onError={e => { e.target.style.display = 'none' }}
            />
            <div>
              <h1 className="text-gray-800 text-base font-bold leading-tight">Admin Panel</h1>
              <p className="text-[#6a8a10] text-xs">Upload &amp; manage CES data</p>
            </div>
            <ShieldCheck size={18} className="text-[#9DC41A] ml-1" />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <AdminTab />
        </div>
      </main>
    </div>
  )
}
