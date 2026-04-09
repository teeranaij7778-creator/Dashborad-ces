import { retailShopScoreRows, retailShopNSizeRows, months5CC } from '../data.js'

function ShopTable({ title, rows, baselineLabel }) {
  return (
    <div className="mb-6">
      <div className="bg-orange-700 text-white text-sm font-bold px-4 py-2 rounded-t">
        {title}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-3 py-2 text-left text-gray-600 font-semibold">รายการ</th>
              <th className="border border-gray-300 px-3 py-2 text-center w-28 text-gray-600 font-semibold whitespace-nowrap">
                {baselineLabel}
              </th>
              {months5CC.map(m => (
                <th key={m} className="border border-gray-300 px-3 py-2 text-center w-24 text-gray-600 font-semibold whitespace-nowrap">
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
                    ? 'bg-orange-50 font-semibold'
                    : idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                }
              >
                <td className={`border border-gray-300 px-3 py-2 text-gray-700 ${row.indent ? 'pl-8' : ''}`}>
                  {row.label}
                </td>
                <td className="border border-gray-300 px-3 py-2 text-center text-gray-700 font-medium">
                  {row.baseline}
                </td>
                {months5CC.map(m => (
                  <td key={m} className="border border-gray-300 px-3 py-2 text-center text-gray-400">{''}</td>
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
      <div className="bg-orange-50 border border-orange-200 px-4 py-2 text-xs text-orange-700 rounded mb-4">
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
