import { useState } from 'react'
import { myAISSubSections, myAISRows, months5 } from '../data.js'
import SectionTable from '../components/SectionTable.jsx'

function MyAISTab() {
  const [subSection, setSubSection] = useState(myAISSubSections[0])

  return (
    <div>
      {/* Sub-section selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {myAISSubSections.map(s => (
          <button
            key={s}
            onClick={() => setSubSection(s)}
            className={`px-3 py-2 rounded text-xs font-medium transition-colors ${
              subSection === s
                ? 'bg-[#9DC41A] text-white shadow'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-100'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <SectionTable
        title={`My AIS — ${subSection}`}
        rows={myAISRows}
        months={months5}
        headerColor="from-[#5a7a10] to-[#4a6a00]"
      />
    </div>
  )
}

export default MyAISTab
