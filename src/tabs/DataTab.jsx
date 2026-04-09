import { useState } from 'react'
import { regions, dataRows, months5 } from '../data.js'
import SectionTable from '../components/SectionTable.jsx'
import { useCESData } from '../hooks/useCESData.jsx'

function RegionTabs({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {regions.map(r => (
        <button
          key={r}
          onClick={() => onChange(r)}
          className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
            active === r
              ? 'bg-[#9DC41A] text-white shadow'
              : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-100'
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  )
}

function DataTab() {
  const [region, setRegion] = useState('Total')
  const { getValue, loading, error } = useCESData()

  return (
    <div>
      <RegionTabs active={region} onChange={setRegion} />
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded text-sm">
          โหลดข้อมูลไม่สำเร็จ: {error}
        </div>
      )}
      <SectionTable
        title={`Data — ${region}`}
        rows={dataRows}
        months={months5}
        loading={loading}
        headerColor="from-[#4a7a10] to-[#3a6000]"
        getValue={(month, fieldKey) => getValue(month, fieldKey, region)}
      />
    </div>
  )
}

export default DataTab
