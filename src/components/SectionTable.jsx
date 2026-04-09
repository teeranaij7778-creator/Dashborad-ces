const METRIC_KEYS = new Set([
  'N size', 'CE5', 'CE8', 'CE10', 'SQ Overall', 'SQ N', 'SQ IVR', 'SQ N(Unw)',
])

function formatCell(value, fieldKey) {
  if (value === null || value === undefined) return null
  if (fieldKey === 'N size' || fieldKey === 'SQ N(Unw)' || fieldKey === 'SQ N') {
    return Math.round(value).toLocaleString()
  }
  if (fieldKey === 'CE5' || fieldKey === 'CE8') {
    return value.toFixed(1) + '%'
  }
  return parseFloat(value).toFixed(2)
}

function SectionTable({ title, rows, months, headerColor = 'from-[#5a7a10] to-[#4a6a00]', getValue, loading }) {
  return (
    <div className="rounded-xl overflow-hidden mb-6 border border-gray-200 shadow-sm">

      {/* Section title */}
      <div className={`bg-gradient-to-r ${headerColor} px-5 py-3 flex items-center justify-between`}>
        <span className="font-bold text-sm tracking-wide text-white">{title}</span>
        {loading && (
          <span className="text-xs font-normal text-white/70 animate-pulse bg-white/20 px-2 py-0.5 rounded">
            กำลังโหลด...
          </span>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-2.5 text-left w-28 text-gray-600 font-semibold text-xs uppercase tracking-wider border-r border-gray-200">
                รายการ
              </th>
              <th className="px-4 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider border-r border-gray-200">
                คำอธิบาย
              </th>
              {months.map(m => (
                <th key={m}
                  className="px-3 py-2.5 text-center w-24 text-gray-600 font-semibold text-xs uppercase tracking-wider whitespace-nowrap border-r border-gray-200 last:border-r-0">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const isMetric = METRIC_KEYS.has(row.key) || !row.description
              const baseRow = isMetric
                ? 'bg-[#9DC41A]/10 border-b border-[#9DC41A]/20 font-semibold'
                : idx % 2 === 0
                  ? 'bg-white border-b border-gray-100 hover:bg-[#9DC41A]/5'
                  : 'bg-gray-50/50 border-b border-gray-100 hover:bg-[#9DC41A]/5'

              return (
                <tr key={row.key} className={`${baseRow} transition-colors duration-100`}>
                  <td className={`px-4 py-2 font-mono text-xs whitespace-nowrap border-r border-gray-200
                                  ${isMetric ? 'text-[#4a6a00]' : 'text-gray-600'}`}>
                    {row.label}
                  </td>
                  <td className="px-4 py-2 text-gray-500 text-xs border-r border-gray-200">
                    {row.description}
                  </td>
                  {months.map(m => {
                    const raw = getValue ? getValue(m, row.key) : null
                    const formatted = formatCell(raw, row.key)
                    return (
                      <td key={m} className="px-3 py-2 text-right border-r border-gray-200 last:border-r-0">
                        {loading ? (
                          <span className="font-mono text-sm text-gray-300 animate-pulse">···</span>
                        ) : formatted !== null ? (
                          <span className={`font-mono text-sm font-semibold ${isMetric ? 'text-[#4a6a00]' : 'text-gray-700'}`}>
                            {formatted}
                          </span>
                        ) : (
                          <span className="text-gray-300 text-sm">—</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default SectionTable
