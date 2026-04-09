import { useState } from 'react'
import {
  callCenterMobileRows,
  callCenterChatbotRows,
  shopBySegmentCategories,
  shopBySegmentMetrics,
  months5CC,
  months4,
} from '../data.js'

function SimpleTable({ title, rows, months, headerColor = 'bg-rose-700' }) {
  return (
    <div className="mb-6">
      <div className={`${headerColor} text-white text-sm font-bold px-4 py-2 rounded-t`}>
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-3 py-2 text-left w-24 text-gray-600 font-semibold">รายการ</th>
              <th className="border border-gray-300 px-3 py-2 text-left text-gray-600 font-semibold">คำอธิบาย</th>
              {months.map(m => (
                <th key={m} className="border border-gray-300 px-3 py-2 text-center w-24 text-gray-600 font-semibold whitespace-nowrap">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const isMetric = !row.description
              return (
                <tr key={row.key} className={isMetric ? 'bg-rose-50 font-semibold' : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="border border-gray-300 px-3 py-2 text-gray-700 font-mono text-xs whitespace-nowrap">{row.label}</td>
                  <td className="border border-gray-300 px-3 py-2 text-gray-600 text-xs">{row.description}</td>
                  {months.map(m => (
                    <td key={m} className="border border-gray-300 px-3 py-2 text-center text-gray-400">{''}</td>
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
    <div className="mb-6">
      <div className="bg-rose-800 text-white text-sm font-bold px-4 py-2 rounded-t">
        Shop by Segment
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-3 py-2 text-left text-gray-600 font-semibold">Category</th>
              <th className="border border-gray-300 px-3 py-2 text-left text-gray-600 font-semibold">Metric</th>
              {months4.map(m => (
                <th key={m} className="border border-gray-300 px-3 py-2 text-center w-24 text-gray-600 font-semibold whitespace-nowrap">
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
                  className={ci % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="border border-gray-300 px-3 py-2 text-gray-700 font-medium">
                    {mi === 0 ? cat : ''}
                  </td>
                  <td className="border border-gray-300 px-3 py-2 text-gray-600 font-mono text-xs">
                    {metric}
                  </td>
                  {months4.map(m => (
                    <td key={m} className="border border-gray-300 px-3 py-2 text-center text-gray-400">{''}</td>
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
                ? 'bg-rose-700 text-white shadow'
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
