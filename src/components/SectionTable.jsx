function formatCell(value, fieldKey) {
  if (value === null || value === undefined) return ''
  if (fieldKey === 'N size' || fieldKey === 'SQ N(Unw)' || fieldKey === 'SQ N') {
    return Math.round(value).toLocaleString()
  }
  if (fieldKey === 'CE5' || fieldKey === 'CE8') {
    return value.toFixed(1) + '%'
  }
  return parseFloat(value).toFixed(2)
}

function SectionTable({ title, rows, months, headerColor = 'bg-blue-700', getValue, loading }) {
  return (
    <div className="mb-6">
      <div className={`${headerColor} text-white text-sm font-bold px-4 py-2 rounded-t flex items-center gap-2`}>
        {title}
        {loading && (
          <span className="text-xs font-normal opacity-75 animate-pulse">กำลังโหลด...</span>
        )}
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
                <tr
                  key={row.key}
                  className={isMetric ? 'bg-blue-50 font-semibold' : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="border border-gray-300 px-3 py-2 text-gray-700 font-mono text-xs whitespace-nowrap">
                    {row.label}
                  </td>
                  <td className="border border-gray-300 px-3 py-2 text-gray-600">
                    {row.description}
                  </td>
                  {months.map(m => {
                    const val = getValue ? getValue(m, row.key) : null
                    return (
                      <td key={m} className={`border border-gray-300 px-3 py-2 text-center ${val !== null ? 'text-gray-800 font-medium' : 'text-gray-300'}`}>
                        {loading ? (
                          <span className="text-gray-200 animate-pulse">—</span>
                        ) : (
                          formatCell(val, row.key)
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
