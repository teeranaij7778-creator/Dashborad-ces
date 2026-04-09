import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Phone, Wifi, BarChart2, Smartphone, ShoppingBag, Headphones, Settings,
} from 'lucide-react'
import VoiceTab          from './tabs/VoiceTab.jsx'
import DataTab           from './tabs/DataTab.jsx'
import NetworkSummaryTab from './tabs/NetworkSummaryTab.jsx'
import MyAISTab          from './tabs/MyAISTab.jsx'
import RetailShopTab     from './tabs/RetailShopTab.jsx'
import CallCenterTab     from './tabs/CallCenterTab.jsx'

const TABS = [
  { id: 'voice',      label: 'Voice',           icon: Phone },
  { id: 'data',       label: 'Data',            icon: Wifi },
  { id: 'network',    label: 'Network Summary', icon: BarChart2 },
  { id: 'myais',      label: 'My AIS',          icon: Smartphone },
  { id: 'retail',     label: 'Retail Shop',     icon: ShoppingBag },
  { id: 'callcenter', label: 'Call Center',     icon: Headphones },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('voice')

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Header ── */}
      <header className="sticky top-0 z-30 bg-white shadow-md border-b-4 border-[#9DC41A]">
        <div className="max-w-screen-xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-4">
            <img
              src="/ais-logo.jpg"
              alt="AIS"
              className="h-10 w-auto object-contain"
            />
            <div className="border-l-2 border-[#9DC41A]/40 pl-4">
              <h1 className="text-gray-800 text-base font-bold leading-tight tracking-wide">
                Dashboard CES
              </h1>
              <p className="text-[#6a8a10] text-xs leading-tight font-medium">
                Customer Experience Score — Mobile Monthly
              </p>
            </div>
          </div>

          {/* Admin link */}
          <Link
            to="/admin"
            className="flex items-center gap-1.5 text-xs font-semibold
                       text-white bg-[#9DC41A] hover:bg-[#8ab015]
                       px-4 py-2 rounded-lg shadow-sm
                       transition-all duration-150"
          >
            <Settings size={13} />
            Admin
          </Link>
        </div>
      </header>

      {/* ── Tab Bar ── */}
      <nav className="sticky top-[68px] z-20 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium
                              whitespace-nowrap transition-all duration-150
                              border-b-2 focus:outline-none
                              ${active
                                ? 'border-[#9DC41A] text-[#6a8a10] bg-[#9DC41A]/5'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                              }`}
                >
                  <Icon size={15} className={active ? 'text-[#9DC41A]' : 'text-gray-400'} />
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* ── Content ── */}
      <main className="max-w-screen-xl mx-auto px-6 py-8">
        {activeTab === 'voice'      && <VoiceTab />}
        {activeTab === 'data'       && <DataTab />}
        {activeTab === 'network'    && <NetworkSummaryTab />}
        {activeTab === 'myais'      && <MyAISTab />}
        {activeTab === 'retail'     && <RetailShopTab />}
        {activeTab === 'callcenter' && <CallCenterTab />}
      </main>
    </div>
  )
}
