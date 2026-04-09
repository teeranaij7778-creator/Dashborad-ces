import { useState, useEffect, createContext, useContext } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase.js'
import { FIELD_MAP } from '../data.js'

export const REGION_FIELD = 'SV3'

// SV3 value → region name mapping
const REGION_SV3_MAP = {
  'East':       1,
  'CENTRAL':    2,
  'North':      3,
  'North East': 4,
  'South':      5,
  'BMA':        6,  // CB = Central Bangkok
}

// ---------- Context ----------
const CESContext = createContext(null)

export function CESDataProvider({ children }) {
  const [groups, setGroups]   = useState({})  // { projectId: [records] }
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    getDocs(collection(db, 'ces_responses'))
      .then(snapshot => {
        console.log('[CES] total docs fetched:', snapshot.size)
        const g = {}
        snapshot.forEach(doc => {
          const d = doc.data()
          // normalize: ces-2 → 2026-2, ces-3 → 2026-3
          const rawPid = d.projectId || 'unknown'
          const match  = rawPid.match(/ces-(\d+)/i)
          const pid    = match ? `2026-${match[1]}` : rawPid
          if (!g[pid]) g[pid] = []
          g[pid].push(d)
        })
        console.log('[CES] projectIds found:', Object.keys(g))
        // แสดง field names ของ record แรก เพื่อ debug
        const firstPid = Object.keys(g)[0]
        if (firstPid && g[firstPid][0]) {
          console.log('[CES] sample fields:', Object.keys(g[firstPid][0]))
        }
        setGroups(g)
      })
      .catch(err => {
        console.error('[CES] fetch error:', err)
        setError(err.message)
      })
      .finally(() => setLoading(false))
  }, [])

  /**
   * คำนวณค่าสำหรับ 1 cell
   * @param {string} projectId   - month key เช่น "2026-1"
   * @param {string} fieldKey    - ชื่อ row เช่น "Q5AA", "N size", "CE5"
   * @param {string} regionValue - "Total" หรือ ชื่อ region
   */
  function getValue(projectId, fieldKey, regionValue = 'Total') {
    let records = groups[projectId] || []

    if (regionValue && regionValue !== 'Total') {
      const sv3Val = REGION_SV3_MAP[regionValue]
      if (sv3Val !== undefined) {
        records = records.filter(r => {
          // ลอง field name หลายแบบ กัน case ที่ชื่อต่างกัน
          const rv = r['SV3'] ?? r['sv3'] ?? r['Sv3']
          return Number(rv) === sv3Val || String(rv) === String(sv3Val)
        })
      }
    }

    if (records.length === 0) return null

    // N size = จำนวน records
    if (fieldKey === 'N size' || fieldKey === 'SQ N(Unw)' || fieldKey === 'SQ N') {
      return records.length
    }

    // CE5 = % Top Box (rating = 5) ของ SQ Overall
    // CE5, CE8, CE10 ยังไม่คำนวณ — รอสูตรจากทีม
    if (fieldKey === 'CE5' || fieldKey === 'CE8' || fieldKey === 'CE10') return null

    // ทุก field อื่น = AVG
    // ลำดับ: FIELD_MAP → exact key → replace space/dot ด้วย _
    const mappedKey = FIELD_MAP[fieldKey] || fieldKey
    const altKey    = mappedKey.replace(/[\s\.]/g, '_')
    const vals = records
      .map(r => parseFloat(r[mappedKey] ?? r[altKey]))
      .filter(v => !isNaN(v))

    if (!vals.length) return null
    return vals.reduce((a, b) => a + b, 0) / vals.length
  }

  return (
    <CESContext.Provider value={{ groups, getValue, loading, error }}>
      {children}
    </CESContext.Provider>
  )
}

// ---------- Hook ----------
export function useCESData() {
  const ctx = useContext(CESContext)
  if (!ctx) throw new Error('useCESData must be used inside <CESDataProvider>')
  return ctx
}
