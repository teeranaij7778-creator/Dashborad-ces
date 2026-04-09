import { useState } from 'react'
import VoiceTab from './tabs/VoiceTab.jsx'
import DataTab from './tabs/DataTab.jsx'
import NetworkSummaryTab from './tabs/NetworkSummaryTab.jsx'
import MyAISTab from './tabs/MyAISTab.jsx'
import RetailShopTab from './tabs/RetailShopTab.jsx'
import CallCenterTab from './tabs/CallCenterTab.jsx'
import AdminTab from './tabs/AdminTab.jsx'

const TABS = [
  { id: 'voice',          label: 'Voice' },
  { id: 'data',           label: 'Data' },
  { id: 'network',        label: 'Network Summary' },
  { id: 'myais',          label: 'My AIS' },
  { id: 'retail',         label: 'Retail Shop' },
  { id: 'callcenter',     label: 'Call Center' },
  { id: 'admin',          label: 'Admin' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('voice')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-4 shadow">
        <h1 className="text-xl font-bold">Dashboard CES</h1>
        <p className="text-blue-300 text-sm mt-0.5">Customer Experience Score — Mobile Monthly</p>
      </div>

      {/* Main Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? `border-blue-700 text-blue-700`
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-6 py-6">
        {activeTab === 'voice'      && <VoiceTab />}
        {activeTab === 'data'       && <DataTab />}
        {activeTab === 'network'    && <NetworkSummaryTab />}
        {activeTab === 'myais'      && <MyAISTab />}
        {activeTab === 'retail'     && <RetailShopTab />}
        {activeTab === 'callcenter' && <CallCenterTab />}
        {activeTab === 'admin'      && <AdminTab />}
      </div>
    </div>
  )
}
