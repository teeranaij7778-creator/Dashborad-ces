// ===== FIELD MAP =====
// template key → ชื่อ field จริงใน Firestore
// เพิ่มเมื่อชื่อไม่ตรงกัน
export const FIELD_MAP = {
  // Data section
  'Q5_02A':  'Q5_02AA',   // ความง่ายในการเชื่อมต่อ → field จริง Q5_02AA
}

// ===== SHARED =====
export const months5 = ['2026-1', '2026-2', '2026-3', '2026-4', '2026-5']
export const months4 = ['Jan-26', 'Feb-26', 'Mar-26', 'Apr-26']
export const months5CC = ['Jan-26', 'Feb-26', 'Mar-26', 'Apr-26', 'May-26']

// ===== TAB 1: VOICE =====
export const regions = ['Total', 'BMA', 'CENTRAL', 'East', 'North', 'North East', 'South']

export const voiceRows = [
  { key: 'N size',     label: 'N size',      description: '' },
  { key: 'CE5',        label: 'CE5',          description: '' },
  { key: 'CE8',        label: 'CE8',          description: '' },
  { key: 'CE10',       label: 'CE10',         description: '' },
  { key: 'SQ Overall', label: 'SQ Overall',   description: '' },
  { key: 'Q5AA',       label: 'Q5AA',         description: 'ความพึงพอใจโดยรวมต่อคุณภาพสัญญาณการโทรของ เอไอเอส' },
  { key: 'Q5A',        label: 'Q5A',          description: 'โทรติดง่าย รวดเร็ว' },
  { key: 'Q5B',        label: 'Q5B',          description: 'คุณภาพเสียงชัดเจน' },
  { key: 'Q5C1',       label: 'Q5C1',         description: 'ความครอบคลุมของสัญญาณในการโทร' },
  { key: 'Q5E',        label: 'Q5E',          description: 'สามารถโทรได้ต่อเนื่องสายไม่หลุดง่าย' },
]

// ===== TAB 2: DATA =====
export const dataRows = [
  { key: 'N size',     label: 'N size',       description: '' },
  { key: 'CE5',        label: 'CE5',           description: '' },
  { key: 'CE8',        label: 'CE8',           description: '' },
  { key: 'CE10',       label: 'CE10',          description: '' },
  { key: 'SQ N(Unw)', label: 'SQ N(Unw)',      description: '' },
  { key: 'SQ Overall', label: 'SQ Overall',    description: '' },
  { key: 'Q5_02AA',    label: 'Q5_02AA',       description: 'ความพึงพอใจโดยรวมต่อบริการอินเทอร์เน็ต บนเครือข่ายเอไอเอส' },
  { key: 'Q5_02A',     label: 'Q5_02A',        description: 'ความง่ายในการเชื่อมต่ออินเตอร์เน็ทของเอไอเอส' },
  { key: 'Q5_02B',     label: 'Q5_02B',        description: 'ความครอบคลุมของพื้นที่ให้บริการอินเทอร์เน็ต' },
  { key: 'Q5_02C',     label: 'Q5_02C',        description: 'การใช้งานได้ต่อเนื่องไม่ค้าง หรือหลุด' },
  { key: 'Q5_02D',     label: 'Q5_02D',        description: 'ความรวดเร็วในการรับ ส่งข้อมูลผ่าน อินเทอร์เน็ต ของเอไอเอส' },
]

// ===== TAB 3: NETWORK SUMMARY =====
export const networkSummaryRows = [
  { key: 'dissatisfied_voice', label: '%Dissatisfied Customers - Voice', description: 'Rating Scale ≤ 2 of 5' },
  { key: 'dissatisfied_data',  label: '%Dissatisfied Customers - Data',  description: 'Rating Scale ≤ 2 of 5' },
]

// ===== TAB 4: MY AIS =====
export const myAISSubSections = [
  'Total My AIS (Unweight)',
  'My AIS - Top-up (Prepaid)',
  'My AIS - Payment (Postpaid)',
  'My AIS - Point & Privileges (Postpaid)',
  'My AIS - Point & Privileges (Prepaid)',
  'My AIS - Sale Data Pack (Postpaid)',
  'My AIS - Sale Data Pack (Prepaid)',
]

export const myAISRows = [
  { key: 'N size',     label: 'N size',      description: '' },
  { key: 'CE5',        label: 'CE5',          description: '' },
  { key: 'CE8',        label: 'CE8',          description: '' },
  { key: 'CE10',       label: 'CE10',         description: '' },
  { key: 'SQ N',       label: 'SQ N',         description: '' },
  { key: 'SQ Overall', label: 'SQ Overall',   description: '' },
  { key: 'Q28_5AA',    label: 'Q28_5AA',      description: '' },
  { key: 'Q28_5F',     label: 'Q28_5F',       description: '' },
  { key: 'Q28_5AB',    label: 'Q28_5AB',      description: '' },
  { key: 'Q28_5AC',    label: 'Q28_5AC',      description: '' },
  { key: 'Q28_5B1',    label: 'Q28_5B1',      description: '' },
  { key: 'Q28_5C1',    label: 'Q28_5C1',      description: '' },
  { key: 'Q28_5E',     label: 'Q28_5E',       description: '' },
  { key: 'Q28_5G',     label: 'Q28_5G',       description: '' },
  { key: 'Q28_5H',     label: 'Q28_5H',       description: '' },
  { key: 'Q28_5I',     label: 'Q28_5I',       description: '' },
  { key: 'Q28_5J',     label: 'Q28_5J',       description: '' },
  { key: 'Q28_5K',     label: 'Q28_5K',       description: '' },
]

// ===== TAB 5: RETAIL SHOP =====
export const retailShopScoreRows = [
  { key: '4.1',     label: '4.1 Overall',        baseline: '4.72', indent: false },
  { key: '4.2',     label: '4.2 AIS Shop',        baseline: '4.71', indent: false },
  { key: '4.2.BKK', label: '  - BKK',             baseline: '4.69', indent: true },
  { key: '4.2.UPC', label: '  - UPC',             baseline: '4.73', indent: true },
  { key: '4.3',     label: '4.3 Serenade Club',   baseline: '4.74', indent: false },
  { key: '4.3.BKK', label: '  - BKK',             baseline: '4.73', indent: true },
  { key: '4.3.UPC', label: '  - UPC',             baseline: '4.77', indent: true },
]

export const retailShopNSizeRows = [
  { key: '4.1',     label: '4.1 Overall',        baseline: '7368', indent: false },
  { key: '4.2',     label: '4.2 AIS Shop',        baseline: '6148', indent: false },
  { key: '4.2.BKK', label: '  - BKK',             baseline: '2893', indent: true },
  { key: '4.2.UPC', label: '  - UPC',             baseline: '3255', indent: true },
  { key: '4.3',     label: '4.3 Serenade Club',   baseline: '1220', indent: false },
  { key: '4.3.BKK', label: '  - BKK',             baseline: '780',  indent: true },
  { key: '4.3.UPC', label: '  - UPC',             baseline: '440',  indent: true },
]

// ===== TAB 6: CALL CENTER =====
export const callCenterMobileRows = [
  { key: 'N-size',   label: 'N-size',    description: '' },
  { key: 'SQ Overall', label: 'SQ Overall', description: '' },
  { key: 'SQ IVR',   label: 'SQ IVR',    description: '' },
  { key: 'Q16',      label: 'Q16',       description: 'Overall satisfaction with Call Center service' },
  { key: 'Q17B1',    label: 'Q17B1',     description: 'Whenever call into call center, IVR is simple to use and convenient' },
  { key: 'Q17C2',    label: 'Q17C2',     description: 'The IVR system is equipped with appropriate procedures' },
  { key: 'Q17C3',    label: 'Q17C3',     description: 'Language on IVR is easy to understand' },
  { key: 'Q17D',     label: 'Q17D',      description: 'Appropriateness of time it took to get the representative on the line' },
  { key: 'Q18A',     label: 'Q18A',      description: 'Overall satisfaction with the representative that you dealt with' },
  { key: 'Q18C',     label: 'Q18C',      description: 'Representative treated you with politeness and friendliness' },
  { key: 'Q18C2',    label: 'Q18C2',     description: 'Willingness to listen and understanding of representative to your need' },
  { key: 'Q18D',     label: 'Q18D',      description: 'Representative made you feel like a valued customer of AIS' },
  { key: 'Q18G1',    label: 'Q18G1',     description: 'Ability of the representative to provide information or support you appropriately' },
  { key: 'Q18J',     label: 'Q18J',      description: "Representative took ownership of your problem/request" },
  { key: 'Q18O',     label: 'Q18O',      description: 'Time it took to get your request completed' },
]

export const callCenterChatbotRows = [
  { key: 'N-size',    label: 'N-size',    description: '' },
  { key: 'SQ Overall', label: 'SQ Overall', description: '' },
  { key: 'Q24A',      label: 'Q24A',      description: 'Overall satisfaction with Aunjai chatbot' },
  { key: 'Q24B',      label: 'Q24B',      description: 'Helped you to do the transaction conveniently and quickly' },
  { key: 'Q24C',      label: 'Q24C',      description: 'Provided service matches with needs' },
  { key: 'Q24D',      label: 'Q24D',      description: 'Used easy to understand language' },
]

export const shopBySegmentCategories = ['Overall', 'Serenade', 'Mass', 'Prepaid', 'Postpaid']
export const shopBySegmentMetrics = ['CE5-NSIZE', 'CE8-NSIZE', 'CE10-NSIZE', 'CE5-MEAN', 'CE8-MEAN', 'CE10-MEAN']
