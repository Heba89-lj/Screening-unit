// const STORAGE_KEY = "ekrar_new_booking_v1";

// // إعدادات Google Cloud Sheets API v4 (يُفضّل تمرير التوكن عبر Proxy/Backend لحماية مفاتيح Service Account)
//     const SHEETS_CONFIG = {
//       spreadsheetId: "SPREADSHEET_ID_HERE",
//       sheetName: "reservations",
//       accessToken: "",          // OAuth2 Access Token (لو متاح من Backend/GIS)
//       apiKey: "",               // اختياري للقراءة فقط على شيت عام
//       proxyEndpoint: ""         // اختياري: رابط Cloudflare Worker / Node Proxy يدير التسجيل والقراءة
//     };

//     function sheetsHeaders() {
//       const h = { "Content-Type": "application/json" };
//       if (SHEETS_CONFIG.accessToken) {
//         h["Authorization"] = `Bearer ${SHEETS_CONFIG.accessToken}`;
//       }
//       return h;
//     }

//     function sheetsRangeUrl(rangeA1, queryParams = "") {
//       const encodedRange = encodeURIComponent(`${SHEETS_CONFIG.sheetName}!${rangeA1}`);
//       const base = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(SHEETS_CONFIG.spreadsheetId)}/values/${encodedRange}`;
//       const sep = queryParams ? (base.includes("?") ? "&" : "?") : "";
//       const keyPart = (!SHEETS_CONFIG.accessToken && SHEETS_CONFIG.apiKey)
//         ? `${base.includes("?") || sep ? "&" : "?"}key=${encodeURIComponent(SHEETS_CONFIG.apiKey)}`
//         : "";
//       return `${base}${sep}${queryParams}${keyPart}`;
//     }

//     function computeNextQueueNumber(colAValues) {
//       let maxNum = 0;
//       for (const row of (colAValues || [])) {
//         const raw = String((row && row[0]) || "").trim();
//         const match = raw.match(/(\d+)$/);
//         if (match) {
//           const n = parseInt(match[1], 10);
//           if (!Number.isNaN(n) && n > maxNum) maxNum = n;
//         }
//       }
//       return String(maxNum + 1);
//     }

//     async function fetchReservationsRows(rangeA1 = "A:G") {
//       if (SHEETS_CONFIG.proxyEndpoint) {
//         const res = await fetch(`${SHEETS_CONFIG.proxyEndpoint}?action=read&sheet=${encodeURIComponent(SHEETS_CONFIG.sheetName)}&range=${encodeURIComponent(rangeA1)}`);
//         if (!res.ok) throw new Error("فشل قراءة بيانات الشيت عبر Proxy");
//         const data = await res.json();
//         return data.values || [];
//       }
//       const res = await fetch(sheetsRangeUrl(rangeA1), { headers: sheetsHeaders() });
//       if (!res.ok) throw new Error(`فشل قراءة الشيت (${res.status})`);
//       const data = await res.json();
//       return data.values || [];
//     }

//     async function saveBookingToSheets({ nid, phone, bookingDate }) {
//       const rows = await fetchReservationsRows("A:A");
//       const queueNumber = computeNextQueueNumber(rows);

//       // الأعمدة المطلوبة: A=الدور, B=الرقم القومي, C=الهاتف, D=تاريخ الحجز, E="", F="", G="طلب جديد"
//       const rowValues = [queueNumber, nid, phone, bookingDate, "", "", "طلب جديد"];

//       if (SHEETS_CONFIG.proxyEndpoint) {
//         const res = await fetch(SHEETS_CONFIG.proxyEndpoint, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             action: "append",
//             sheet: SHEETS_CONFIG.sheetName,
//             range: "A:G",
//             values: [rowValues]
//           })
//         });
//         if (!res.ok) throw new Error("فشل تسجيل الحجز في الشيت عبر Proxy");
//         const out = await res.json();
//         return {
//           bookingNumber: out.bookingNumber || queueNumber,
//           bookingDate: out.bookingDate || bookingDate,
//           rowIndex: out.rowIndex || null
//         };
//       }

//       const appendUrl = sheetsRangeUrl("A:G:append", "valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS");
//       const res = await fetch(appendUrl, {
//         method: "POST",
//         headers: sheetsHeaders(),
//         body: JSON.stringify({
//           majorDimension: "ROWS",
//           values: [rowValues]
//         })
//       });
//       if (!res.ok) {
//         const errText = await res.text().catch(() => "");
//         throw new Error(`تعذر الحفظ في Google Sheets (${res.status}) ${errText}`);
//       }
//       const result = await res.json();
//       const updatedRange = (result.updates && result.updates.updatedRange) || "";
//       const rowMatch = updatedRange.match(/!A(\d+):/);
//       return {
//         bookingNumber: queueNumber,
//         bookingDate,
//         rowIndex: rowMatch ? parseInt(rowMatch[1], 10) : null
//       };
//     }

//     async function loadBookingFromSheets(bookingData) {
//       if (!bookingData) return null;
//       const rows = await fetchReservationsRows("A:G");
//       if (!rows.length) return null;

//       let matchedRow = null;
//       let matchedIndex = -1;

//       if (bookingData.rowIndex && rows[bookingData.rowIndex - 1]) {
//         matchedRow = rows[bookingData.rowIndex - 1];
//         matchedIndex = bookingData.rowIndex;
//       } else if (bookingData.bookingNumber) {
//         const idx = rows.findIndex(r => String((r && r[0]) || "").trim() === String(bookingData.bookingNumber).trim());
//         if (idx !== -1) {
//           matchedRow = rows[idx];
//           matchedIndex = idx + 1;
//         }
//       }

//       if (!matchedRow) return null;
//       return {
//         bookingNumber: String(matchedRow[0] || "").trim(),
//         bookingDate: String(matchedRow[3] || "").trim(),
//         rowIndex: matchedIndex
//       };
//     }