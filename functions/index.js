/* eslint-disable */
const functions = require("firebase-functions/v1");
const admin = require("firebase-admin");
const xlsx = require("xlsx");
const path = require("path");
const os = require("os");
const fs = require("fs");

admin.initializeApp();
const db = admin.firestore();

// ทำงานอัตโนมัติเมื่อมีไฟล์ใหม่ขึ้น Storage
exports.processExcelUpload = functions
  .region("asia-southeast1")
  .runWith({ memory: "1GB", timeoutSeconds: 300 })
  .storage.object()
  .onFinalize(async (object) => {
    const filePath = object.name;

    // ตรวจสอบให้แน่ใจว่าทำงานเฉพาะไฟล์ที่อยู่ใน uploads/excel/ เท่านั้น
    if (!filePath.startsWith("uploads/excel/")) {
      console.log("ข้าม: ไม่ใช่ไฟล์ที่อัปโหลดจาก Dashboard");
      return null;
    }

    // path คาดหวัง: uploads/excel/{projectId}/{filename}
    const parts = filePath.split("/");
    if (parts.length < 4) {
      console.log("ข้าม: ไม่มี Project ID ใน Path");
      return null;
    }
    const projectId = parts[2];

    const bucket = admin.storage().bucket(object.bucket);
    const tempFilePath = path.join(os.tmpdir(), path.basename(filePath));

    try {
      // 1. ดาวน์โหลดไฟล์ Excel มาไว้ใน Temp ของ Cloud Function
      await bucket.file(filePath).download({ destination: tempFilePath });
      console.log(`ดาวน์โหลดไฟล์ ${filePath} สำเร็จ กำลังเริ่มอ่านข้อมูล...`);

      // 2. แปลงข้อมูล Excel ด้วยไลบรารี xlsx
      const workbook = xlsx.readFile(tempFilePath);
      const allFormattedData = [];

      for (const sheetName of workbook.SheetNames) {
        const worksheet = workbook.Sheets[sheetName];
        const rows = xlsx.utils.sheet_to_json(worksheet, { defval: null });

        if (!rows || rows.length === 0) continue;

        for (const row of rows) {
          let obj = {};
          let hasData = false;
          let respondentId = null;

          for (const key in row) {
            const cleanKey = String(key).trim();
            if (!cleanKey || cleanKey.startsWith("__EMPTY")) continue;

            let val = row[key];
            if (val !== null && val !== "") hasData = true;

            if (
              cleanKey.toUpperCase() === "RESPONDENT_ID" &&
              val !== null &&
              val !== undefined
            ) {
              respondentId = String(val).trim().replace(/\//g, "_");
            }

            const safeKey = cleanKey.replace(/[\.\/\[\]]/g, "_");
            obj[safeKey] = val;
          }

          if (!hasData) continue;
          if (respondentId && respondentId !== "-" && respondentId !== "NULL") {
            obj._id = respondentId;
          }

          // เพิ่ม sheetName เพื่อระบุว่าข้อมูลมาจาก Sheet ไหน
          obj._sheetName = sheetName;
          allFormattedData.push(obj);
        }

        // หน่วง Event Loop เพื่อไม่ให้ตัด Connection กลาง
        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      if (allFormattedData.length === 0) {
        console.log("ไม่มีข้อมูลที่จะอัปโหลด");
        fs.unlinkSync(tempFilePath);
        return null;
      }

      // 3. Batch Write เข้า Firestore ทีละ 250 records
      const CHUNK_SIZE = 250;
      const chunks = [];
      for (let i = 0; i < allFormattedData.length; i += CHUNK_SIZE) {
        chunks.push(allFormattedData.slice(i, i + CHUNK_SIZE));
      }

      let uploadedCount = 0;
      for (const chunk of chunks) {
        const batch = db.batch();
        chunk.forEach((item) => {
          const baseId = item._id || db.collection("ces_responses").doc().id;
          const docId = `${projectId}_${baseId}`;
          const itemToSave = { ...item, projectId };
          delete itemToSave._id;

          // ลบ undefined ออก
          Object.keys(itemToSave).forEach(
            (k) => itemToSave[k] === undefined && delete itemToSave[k]
          );

          const docRef = db.collection("ces_responses").doc(docId);
          batch.set(docRef, itemToSave, { merge: true });
        });
        await batch.commit();
        uploadedCount += chunk.length;

        // หน่วง 200ms ระหว่างรอบ เพื่อไม่ให้ชน Firestore Write Limit
        await new Promise((resolve) => setTimeout(resolve, 200));
      }

      console.log(`✅ อัปโหลด ${uploadedCount} records จาก project "${projectId}" สำเร็จ!`);
    } catch (error) {
      console.error("เกิดข้อผิดพลาดในการประมวลผล Excel:", error);
    } finally {
      // 4. ลบไฟล์ Temp หลังทำงานเสร็จ
      if (fs.existsSync(tempFilePath)) {
        fs.unlinkSync(tempFilePath);
      }
    }

    return null;
  });
