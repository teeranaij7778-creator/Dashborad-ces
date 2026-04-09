import { useState, useRef } from 'react'
import { storage } from '../firebase.js'
import { ref, uploadBytesResumable } from 'firebase/storage'
import { Upload, FileSpreadsheet, CheckCircle, XCircle, Loader, Database } from 'lucide-react'
import { useCESData } from '../hooks/useCESData.jsx'

function DebugPanel() {
  const { groups, loading, error } = useCESData()
  const [showFields, setShowFields] = useState(false)
  const projectIds = Object.keys(groups)
  const totalDocs  = projectIds.reduce((s, k) => s + groups[k].length, 0)

  // รวม field names จากทุก record ของ projectId แรก เรียง A-Z
  const allFields = (() => {
    const firstPid = projectIds[0]
    if (!firstPid || !groups[firstPid]) return []
    const fieldSet = new Set()
    groups[firstPid].forEach(r => Object.keys(r).forEach(k => {
      if (!k.startsWith('_') && k !== 'projectId') fieldSet.add(k)
    }))
    return [...fieldSet].sort()
  })()

  // นับ record ต่อ SV3 value
  const sv3Counts = (() => {
    const firstPid = projectIds[0]
    if (!firstPid || !groups[firstPid]) return {}
    const counts = {}
    groups[firstPid].forEach(r => {
      const v = r['SV3'] ?? r['sv3'] ?? 'N/A'
      counts[v] = (counts[v] || 0) + 1
    })
    return counts
  })()

  return (
    <div className="mt-8 border border-gray-200 rounded-lg p-4 bg-gray-50">
      <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-700">
        <Database size={16} /> สถานะ Firestore
      </div>
      {loading && <p className="text-sm text-gray-400 animate-pulse">กำลังโหลด...</p>}
      {error   && <p className="text-sm text-red-500">Error: {error}</p>}
      {!loading && !error && (
        <div className="space-y-3 text-sm">
          <p><span className="font-medium">Total docs:</span> {totalDocs.toLocaleString()}</p>
          <div>
            <span className="font-medium">ProjectIDs:</span>{' '}
            {projectIds.length === 0
              ? <span className="text-gray-400">ไม่พบข้อมูล</span>
              : projectIds.map(pid => (
                  <span key={pid} className="inline-block bg-[#9DC41A]/15 text-[#4a6a00] text-xs px-2 py-0.5 rounded mr-1">
                    {pid} ({groups[pid].length})
                  </span>
                ))
            }
          </div>
          {Object.keys(sv3Counts).length > 0 && (
            <div>
              <span className="font-medium">SV3 breakdown ({projectIds[0]}):</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {Object.entries(sv3Counts).sort((a,b) => Number(a[0]) - Number(b[0])).map(([val, cnt]) => (
                  <span key={val} className="inline-block bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-mono">
                    SV3={val}: {cnt}
                  </span>
                ))}
              </div>
            </div>
          )}
          {allFields.length > 0 && (
            <div>
              <button
                onClick={() => setShowFields(v => !v)}
                className="text-[#6a8a10] text-xs underline"
              >
                {showFields ? 'ซ่อน' : 'แสดง'} field names ทั้งหมด ({allFields.length} fields)
              </button>
              {showFields && (
                <div className="mt-2 p-3 bg-white border border-gray-200 rounded max-h-60 overflow-y-auto">
                  <div className="flex flex-wrap gap-1">
                    {allFields.map(f => (
                      <span key={f} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded font-mono">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function AdminTab() {
  const [projectId, setProjectId] = useState('')
  const [file, setFile]           = useState(null)
  const [dragging, setDragging]   = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress]   = useState(0)
  const [status, setStatus]       = useState(null) // 'success' | 'error' | null
  const [statusMsg, setStatusMsg] = useState('')
  const fileInputRef = useRef()

  const isValidFile = f => f && (f.name.endsWith('.xlsx') || f.name.endsWith('.xls'))

  const handleDrop = e => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (isValidFile(f)) setFile(f)
  }

  const handleFileChange = e => {
    const f = e.target.files[0]
    if (isValidFile(f)) setFile(f)
    e.target.value = ''
  }

  const handleUpload = () => {
    if (!file || !projectId.trim() || uploading) return

    setUploading(true)
    setProgress(0)
    setStatus(null)

    const storagePath = `uploads/excel/${projectId.trim()}/${file.name}`
    const storageRef  = ref(storage, storagePath)
    const uploadTask  = uploadBytesResumable(storageRef, file)

    uploadTask.on(
      'state_changed',
      snapshot => {
        const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
        setProgress(pct)
      },
      error => {
        setStatus('error')
        setStatusMsg(error.message)
        setUploading(false)
      },
      () => {
        setStatus('success')
        setStatusMsg(`อัปโหลด "${file.name}" สำเร็จแล้ว ระบบกำลังประมวลผลข้อมูลเข้า Database...`)
        setUploading(false)
        setFile(null)
        setProjectId('')
      }
    )
  }

  const canUpload = file && projectId.trim() && !uploading

  return (
    <div className="max-w-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-1">อัปโหลดข้อมูล Excel</h2>
      <p className="text-sm text-gray-500 mb-6">
        อัปโหลดไฟล์ Raw Data (.xlsx) ระบบจะนำเข้าข้อมูลเข้า Firebase Database โดยอัตโนมัติ
      </p>

      {/* Project ID */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Project ID <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={projectId}
          onChange={e => setProjectId(e.target.value)}
          placeholder="เช่น ces-2026-1, ces-jan-2026"
          disabled={uploading}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-[#9DC41A] disabled:bg-gray-100"
        />
        <p className="text-xs text-gray-400 mt-1">ใช้แยกชุดข้อมูลแต่ละครั้ง</p>
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onClick={() => !uploading && fileInputRef.current.click()}
        className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer select-none mb-5 ${
          uploading
            ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
            : dragging
            ? 'border-[#9DC41A] bg-[#9DC41A]/5'
            : file
            ? 'border-[#9DC41A] bg-[#9DC41A]/5'
            : 'border-gray-300 hover:border-[#9DC41A] hover:bg-[#9DC41A]/5'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          className="hidden"
          onChange={handleFileChange}
        />
        {file ? (
          <div className="flex flex-col items-center gap-2">
            <FileSpreadsheet className="text-green-600" size={36} />
            <p className="text-green-700 font-medium text-sm">{file.name}</p>
            <p className="text-gray-400 text-xs">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
            {!uploading && (
              <button
                onClick={e => { e.stopPropagation(); setFile(null) }}
                className="text-xs text-red-500 hover:underline mt-1"
              >
                เอาออก
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <Upload size={36} />
            <p className="text-sm">วางไฟล์ที่นี่ หรือ <span className="text-[#6a8a10] font-medium">คลิกเพื่อเลือก</span></p>
            <p className="text-xs">รองรับ .xlsx และ .xls เท่านั้น</p>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {uploading && (
        <div className="mb-5">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span className="flex items-center gap-1"><Loader size={12} className="animate-spin" /> กำลังอัปโหลด...</span>
            <span>{progress}%</span>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div
              className="bg-[#9DC41A] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Status Message */}
      {status === 'success' && (
        <div className="mb-5 flex items-start gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
          <CheckCircle size={18} className="mt-0.5 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}
      {status === 'error' && (
        <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          <XCircle size={18} className="mt-0.5 shrink-0" />
          <span>เกิดข้อผิดพลาด: {statusMsg}</span>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!canUpload}
        className="px-8 py-2.5 bg-[#9DC41A] text-white rounded-lg text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#8ab015] transition-colors"
      >
        {uploading ? 'กำลังอัปโหลด...' : 'อัปโหลดไฟล์'}
      </button>

      <DebugPanel />
    </div>
  )
}

export default AdminTab
