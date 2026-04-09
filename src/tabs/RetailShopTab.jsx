import { retailShopScoreRows, retailShopNSizeRows, months5CC } from '../data.js'

function ShopTable({ title, rows, baselineLabel }) {
  return (
    <div className="mb-6 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="bg-gradient-to-r from-[#5a7a10] to-[#4a6a00] text-white text-sm font-bold px-4 py-2.5">
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="border-r border-gray-200 px-3 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider">รายการ</th>
              <th className="border-r border-gray-200 px-3 py-2.5 text-center w-28 text-gray-600 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                {baselineLabel}
              </th>
              {months5CC.map(m => (
                <th key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2.5 text-center w-24 text-gray-600 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={row.key}
                className={
                  !row.indent
                    ? 'bg-[#9DC41A]/10 border-b border-[#9DC41A]/20 font-semibold'
                    : idx % 2 === 0 ? 'bg-white border-b border-gray-100' : 'bg-gray-50/50 border-b border-gray-100'
                }
              >
                <td className={`border-r border-gray-200 px-3 py-2 text-gray-700 text-xs ${row.indent ? 'pl-8' : ''}`}>
                  {row.label}
                </td>
                <td className="border-r border-gray-200 px-3 py-2 text-center text-gray-700 font-medium font-mono text-xs">
                  {row.baseline}
                </td>
                {months5CC.map(m => (
                  <td key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2 text-center text-gray-300">{''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function RetailShopTab() {
  return (
    <div>
      <div className="bg-[#9DC41A]/10 border border-[#9DC41A]/30 px-4 py-2 text-xs text-[#4a6a00] rounded mb-4">
        Average of Q13T, Q14C, Q14I, Q14G1, and Q14J &nbsp;|&nbsp; Excluded SN = 1178 Shop Flagship Siam Center
      </div>
      <ShopTable
        title="Score"
        rows={retailShopScoreRows}
        baselineLabel="Baseline 2023"
      />
      <ShopTable
        title="N size"
        rows={retailShopNSizeRows}
        baselineLabel="2023"
      />
    </div>
  )
}

export default RetailShopTab
