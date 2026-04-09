import { useState } from 'react'
import {
  callCenterMobileRows,
  callCenterChatbotRows,
  shopBySegmentCategories,
  shopBySegmentMetrics,
  months5CC,
  months4,
} from '../data.js'

function SimpleTable({ title, rows, months }) {
  return (
    <div className="mb-6 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="bg-gradient-to-r from-[#5a7a10] to-[#4a6a00] text-white text-sm font-bold px-4 py-2.5">
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="border-r border-gray-200 px-3 py-2.5 text-left w-24 text-gray-600 font-semibold text-xs uppercase tracking-wider">รายการ</th>
              <th className="border-r border-gray-200 px-3 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider">คำอธิบาย</th>
              {months.map(m => (
                <th key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2.5 text-center w-24 text-gray-600 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const isMetric = !row.description
              return (
                <tr key={row.key} className={isMetric
                  ? 'bg-[#9DC41A]/10 border-b border-[#9DC41A]/20 font-semibold'
                  : idx % 2 === 0 ? 'bg-white border-b border-gray-100' : 'bg-gray-50/50 border-b border-gray-100'
                }>
                  <td className={`border-r border-gray-200 px-3 py-2 font-mono text-xs whitespace-nowrap ${isMetric ? 'text-[#4a6a00]' : 'text-gray-600'}`}>{row.label}</td>
                  <td className="border-r border-gray-200 px-3 py-2 text-gray-500 text-xs">{row.description}</td>
                  {months.map(m => (
                    <td key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2 text-center text-gray-300">{''}</td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ShopBySegmentTable() {
  return (
    <div className="mb-6 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="bg-gradient-to-r from-[#4a6a00] to-[#3a5500] text-white text-sm font-bold px-4 py-2.5">
        Shop by Segment
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="border-r border-gray-200 px-3 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider">Category</th>
              <th className="border-r border-gray-200 px-3 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider">Metric</th>
              {months4.map(m => (
                <th key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2.5 text-center w-24 text-gray-600 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shopBySegmentCategories.map((cat, ci) =>
              shopBySegmentMetrics.map((metric, mi) => (
                <tr
                  key={`${cat}-${metric}`}
                  className={ci % 2 === 0 ? 'bg-white border-b border-gray-100' : 'bg-gray-50/50 border-b border-gray-100'}
                >
                  <td className="border-r border-gray-200 px-3 py-2 text-gray-700 font-medium text-xs">
                    {mi === 0 ? cat : ''}
                  </td>
                  <td className="border-r border-gray-200 px-3 py-2 text-gray-600 font-mono text-xs">
                    {metric}
                  </td>
                  {months4.map(m => (
                    <td key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2 text-center text-gray-300">{''}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const subTabs = ['Mobile', 'Chatbot Aunjai', 'Shop by Segment']

function CallCenterTab() {
  const [sub, setSub] = useState('Mobile')

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {subTabs.map(s => (
          <button
            key={s}
            onClick={() => setSub(s)}
            className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
              sub === s
                ? 'bg-[#9DC41A] text-white shadow'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-100'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {sub === 'Mobile' && (
        <SimpleTable title="Call Center — Mobile" rows={callCenterMobileRows} months={months5CC} />
      )}
      {sub === 'Chatbot Aunjai' && (
        <SimpleTable title="Chatbot Aunjai" rows={callCenterChatbotRows} months={months5CC} />
      )}
      {sub === 'Shop by Segment' && <ShopBySegmentTable />}
    </div>
  )
}

export default CallCenterTab
