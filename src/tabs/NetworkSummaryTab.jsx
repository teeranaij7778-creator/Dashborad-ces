import { networkSummaryRows, months4 } from '../data.js'

function NetworkSummaryTab() {
  return (
    <div>
      <div className="bg-gradient-to-r from-[#5a7a10] to-[#4a6a00] text-white text-sm font-bold px-4 py-2.5 rounded-t">
        CX Dashboard: Network (Summary)
      </div>
      <div className="bg-[#9DC41A]/10 border border-[#9DC41A]/30 px-4 py-2 text-xs text-[#4a6a00] mb-4 rounded-b">
        Driver: Perception — Network Satisfaction | Customers impacted Jan-26 to Dec-26
      </div>

      <div className="overflow-x-auto mb-6 rounded-xl border border-gray-200 shadow-sm">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="border-r border-gray-200 px-3 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider">Metric</th>
              <th className="border-r border-gray-200 px-3 py-2.5 text-left text-gray-600 font-semibold text-xs uppercase tracking-wider">Category</th>
              {months4.map(m => (
                <th key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2.5 text-center w-24 text-gray-600 font-semibold text-xs uppercase tracking-wider whitespace-nowrap">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {networkSummaryRows.map((row, idx) => (
              <tr key={row.key} className={idx % 2 === 0 ? 'bg-white border-b border-gray-100' : 'bg-gray-50/50 border-b border-gray-100'}>
                <td className="border-r border-gray-200 px-3 py-2 text-gray-700 font-medium font-mono text-xs">{row.label}</td>
                <td className="border-r border-gray-200 px-3 py-2 text-gray-500 text-xs">{row.description}</td>
                {months4.map(m => (
                  <td key={m} className="border-r border-gray-200 last:border-r-0 px-3 py-2 text-center text-gray-300">{''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-gray-400 space-y-1 mt-4 border-t pt-3">
        <p><span className="font-semibold">P.S.</span></p>
        <p>- %Dissatisfaction excludes responses such as &apos;Don&apos;t Know&apos;, &apos;Not applicable&apos;, and &apos;Refused to answer&apos;</p>
        <p>- %Dissatisfaction was calculated based on respondents who rated 1-2 in the overall satisfaction question.</p>
      </div>
    </div>
  )
}

export default NetworkSummaryTab
