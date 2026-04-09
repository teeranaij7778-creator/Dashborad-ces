import { networkSummaryRows, months4 } from '../data.js'

function NetworkSummaryTab() {
  return (
    <div>
      <div className="bg-indigo-700 text-white text-sm font-bold px-4 py-2 rounded-t mb-0">
        CX Dashboard: Network (Summary)
      </div>
      <div className="bg-indigo-50 border border-indigo-200 px-4 py-2 text-xs text-indigo-700 mb-4">
        Driver: Perception — Network Satisfaction | Customers impacted Jan-26 to Dec-26
      </div>

      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-3 py-2 text-left text-gray-600 font-semibold">Metric</th>
              <th className="border border-gray-300 px-3 py-2 text-left text-gray-600 font-semibold">Category</th>
              {months4.map(m => (
                <th key={m} className="border border-gray-300 px-3 py-2 text-center w-24 text-gray-600 font-semibold whitespace-nowrap">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {networkSummaryRows.map((row, idx) => (
              <tr key={row.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-3 py-2 text-gray-700 font-medium">{row.label}</td>
                <td className="border border-gray-300 px-3 py-2 text-gray-500 text-xs">{row.description}</td>
                {months4.map(m => (
                  <td key={m} className="border border-gray-300 px-3 py-2 text-center text-gray-400">{''}</td>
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
