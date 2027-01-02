

// import crypto from "crypto";

// const OLD_SHEET_ID = process.env.SHEET_ID;
// const BOOKING_SHEET_ID = process.env.BOOKING_SHEET_ID;
// const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// const SERVICE_EMAIL = process.env.CLIENT_EMAIL;
// const PRIVATE_KEY = process.env.RESERVATION_API_KEY;

// const DAILY_TOTAL_LIMIT = 30;
// const NEW_REQUEST_LIMIT = 10;
// const OTHER_SERVICES_LIMIT = 10;
// const AUTOMATED_LIMIT = 10;
// const BOOKING_ENABLED = true;

// function normalize(value = "") {
//   const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
//   const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

//   return String(value)
//     .replace(/[٠-٩]/g, d => arabicDigits.indexOf(d))
//     .replace(/[۰-۹]/g, d => persianDigits.indexOf(d))
//     .replace(/\s/g, "")
//     .trim();
// }

// function getEgyptToday() {
//   const parts = new Intl.DateTimeFormat("en-CA", {
//     timeZone: "Africa/Cairo",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit"
//   }).formatToParts(new Date());

//   const get = type => parts.find(p => p.type === type).value;

//   return `${get("year")}-${get("month")}-${get("day")}`;
// }
// function isAfterBookingDeadline() {
//   const now = new Date();

//   const egyptTime = new Date(
//     now.toLocaleString("en-US", {
//       timeZone: "Africa/Cairo"
//     })
//   );

//   return egyptTime.getHours() >= 13;
// }

// function getDateInfo(dateString) {
//   const [year, month, day] = dateString.split("-").map(Number);

//   const date = new Date(Date.UTC(year, month - 1, day));

//   const names = [
//     "الأحد",
//     "الاثنين",
//     "الثلاثاء",
//     "الأربعاء",
//     "الخميس",
//     "الجمعة",
//     "السبت"
//   ];

//   return {
//     date: dateString,
//     dayName: names[date.getUTCDay()],
//     day: date.getUTCDay()
//   };
// }

// function nextDate(dateString, offset) {
//   const [year, month, day] = dateString.split("-").map(Number);

//   const date = new Date(Date.UTC(year, month - 1, day + offset));

//   return date.toISOString().slice(0, 10);
// }

// async function getGoogleAccessToken() {
//   const privateKey = PRIVATE_KEY.replace(/\\n/g, "\n");

//   const now = Math.floor(Date.now() / 1000);

//   const header = {
//     alg: "RS256",
//     typ: "JWT"
//   };

//   const payload = {
//     iss: SERVICE_EMAIL,
//     scope: "https://www.googleapis.com/auth/spreadsheets",
//     aud: "https://oauth2.googleapis.com/token",
//     iat: now,
//     exp: now + 3600
//   };

//   const base64url = value =>
//     Buffer.from(JSON.stringify(value)).toString("base64url");

//   const unsigned = base64url(header) + "." + base64url(payload);

//   const signature = crypto
//     .sign("RSA-SHA256", Buffer.from(unsigned), privateKey)
//     .toString("base64url");

//   const assertion = unsigned + "." + signature;

//   const response = await fetch("https://oauth2.googleapis.com/token", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded"
//     },
//     body: new URLSearchParams({
//       grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
//       assertion
//     })
//   });

//   const data = await response.json();

//   if (!response.ok || !data.access_token) {
//     throw new Error("تعذر الحصول على صلاحية Google");
//   }

//   return data.access_token;
// }

// async function readBookingSheet(token) {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:H")}`;

//   const response = await fetch(url, {
//     headers: {
//       Authorization: `Bearer ${token}`
//     }
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error("تعذر قراءة شيت الحجوزات");
//   }

//   return data.values?.slice(1) || [];
// }

// // async function findInspectionNumber(nationalId) {
// //   const url =
// //     `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:O")}?key=${GOOGLE_API_KEY}`;

// //   const response = await fetch(url);
// //   const data = await response.json();

// //   if (!response.ok || data.error) {
// //     throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
// //   }

// //   const rows = data.values?.slice(1) || [];
// //   const searchId = normalize(nationalId).toUpperCase();

// //   const match = rows.find(row => {
// //     const cell = normalize(row[2] || "")
// //       .replace(/جوازسفر/g, "")
// //       .toUpperCase();

// //     if (/^\d{14}$/.test(searchId)) {
// //       const ids = cell.match(/\d{14}/g) || [];
// //       return ids.includes(searchId);
// //     }

// //     return cell.includes(searchId);
// //   });

// //   return match ? String(match[14] || "").trim() : "";
// // }
// async function findInspectionNumber(nationalId, requestedInspectionNumber = "") {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:O")}?key=${GOOGLE_API_KEY}`;

//   const response = await fetch(url);
//   const data = await response.json();

//   if (!response.ok || data.error) {
//     throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
//   }

//   const rows = data.values?.slice(1) || [];
//   const searchId = normalize(nationalId).toUpperCase();
//   const cleanSearchId = searchId.replace(/[-_]/g, "");
//   const cleanInspection = normalize(requestedInspectionNumber);

//   const match = rows.find(row => {
//     const cell = normalize(row[2] || "")
//       .replace(/جوازسفر/g, "")
//       .toUpperCase();
//     const rowInspection = normalize(row[14] || "");

//     // 1) لو رقم الفحص موجود ومطابق، نقبل الصف مباشرة
//     if (cleanInspection && rowInspection === cleanInspection) {
//       return true;
//     }

//     // 2) لو رقم قومي واحد 14 رقم
//     if (/^\d{14}$/.test(searchId)) {
//       const ids = cell.match(/\d{14}/g) || [];
//       return ids.includes(searchId);
//     }

//     // 3) مطابقة النص كما هو أو بدون شرط
//     const cleanCell = cell.replace(/[-_]/g, "");
//     return cell.includes(searchId) || cleanCell.includes(cleanSearchId);
//   });

//   return match ? String(match[14] || "").trim() : "";
// }

// async function saveBooking(token, booking) {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:H")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

//   const response = await fetch(url, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       values: [[
//         booking.queueNumber,
//         booking.nationalId,
//         booking.phoneNumber,
//         booking.date,
//         "مؤكد",
//         booking.inspectionNumber,
//         booking.requestType,
//         booking.serviceType
//       ]]
//     })
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error("تعذر حفظ الحجز في Google Sheets");
//   }

//   return data;
// }


// function chooseBookingDate(rows, requestType, serviceType) {
//   // const today = getEgyptToday();
//   let today = getEgyptToday();

//   if (isAfterBookingDeadline()) {
//     today = nextDate(today, 1);
//   }
//   for (let offset = 0; offset < 30; offset++) {
//     const date = nextDate(today, offset);
//     const info = getDateInfo(date);

//     if (info.day !== 0 && info.day !== 2) {
//       continue;
//     }

//     const sameDay = rows.filter(row => {
//   const cellDate = row[3];

//   let bookingDate = "";

//   if (!isNaN(Number(cellDate)) && cellDate !== "") {
//     const d = new Date(Date.UTC(1899, 11, 30) + Number(cellDate) * 86400000);
//     bookingDate = d.toISOString().slice(0, 10);
//   } else {
//     bookingDate = String(cellDate || "").trim();
//   }

//   return bookingDate === date;
// });
//     if (sameDay.length >= DAILY_TOTAL_LIMIT) {
//       continue;
//     }

  
// const newRequests = sameDay.filter(row =>
//   String(row[6] || "").trim() === "طلب جديد"
// ).length;

// // عدد الطلبات المميكنة
// const automatedRequests = sameDay.filter(row =>
//   String(row[7] || "").trim() === "طلب مميكن"
// ).length;

// // عدد باقي الخدمات
// const otherServices = sameDay.filter(row =>
//   ["إرفاق", "استفسار", "أخرى"].includes(
//     String(row[7] || "").trim()
//   )
// ).length;
// if (
//   (requestType === "طلب جديد" &&
//     newRequests >= NEW_REQUEST_LIMIT) ||

//   (requestType === "طلب سابق" &&
//     ["إرفاق", "استفسار", "أخرى"].includes(serviceType) &&
//     otherServices >= OTHER_SERVICES_LIMIT) ||

//   (requestType === "طلب سابق" &&
//     serviceType === "طلب مميكن" &&
//     automatedRequests + newRequests >=
//       AUTOMATED_LIMIT + NEW_REQUEST_LIMIT)
// ) {
//   continue;
// }
// return {
//   ...info,
//   queueNumber: sameDay.length + 1
// };
//   }
//   throw new Error("لا توجد مواعيد حجز متاحة حاليًا");
// }
// export default async function handler(req, res) {
//   if (req.method !== "POST") {
//     return res.status(405).json({
//       ok: false,
//       message: "Method Not Allowed"
//     });
//   }
//  if (!BOOKING_ENABLED) {
//     return res.status(503).json({
//       ok: false,
//       message: "نعتذر، الحجز متوقف مؤقتًا. برجاء المحاولة لاحقًا."
//     });
//   }
//   try {
//     if (
//       !OLD_SHEET_ID ||
//       !BOOKING_SHEET_ID ||
//       !GOOGLE_API_KEY ||
//       !SERVICE_EMAIL ||
//       !PRIVATE_KEY
//     ) {
//       return res.status(500).json({
//         ok: false,
//         message: "إعدادات الاتصال غير مكتملة"
//       });
//     }

//     // const {
//     //   nationalId,
//     //   phoneNumber,
//     //   requestType,
//     //   serviceType
//     // } = req.body || {};

//     // const id = normalize(nationalId);
//     // const phone = normalize(phoneNumber);
// const {
//   nationalId,
//   phoneNumber,
//   requestType,
//   serviceType,
//   inspectionNumber: bodyInspectionNumber
// } = req.body || {};

// const rawNationalId = String(nationalId || "").trim();
// const id = normalize(nationalId);
// const phone = normalize(phoneNumber);

//     // if (!/^\d{14}$/.test(id)) {
//     //   return res.status(400).json({
//     //     ok: false,
//     //     message: "الرقم القومي يجب أن يتكون من 14 رقمًا"
//     //   });
//     // }
// // if (
// //   req.body.source !== "momiknRequest" &&
// //   !/^\d{14}$/.test(id)
// // ) {
// //   return res.status(400).json({
// //     ok: false,
// //     message: "الرقم القومي يجب أن يتكون من 14 رقمًا"
// //   });
// // }
// //     if (
// //   req.body.source !== "momiknRequest" &&
// //   !/^\d{14}$/.test(id) &&
// //   !(/^[A-Z0-9]+$/.test(id) && /[A-Z]/.test(id))
// // ) {
// //   return res.status(400).json({
// //     ok: false,
// //     message: "برجاء إدخال رقم قومي صحيح أو رقم جواز سفر صحيح."
// //   });
// // }
//     if (
//   req.body.source !== "momiknRequest" &&
//   !/^\d{14}$/.test(id) &&
//   !(/^[A-Z0-9\u0600-\u06FF]+$/.test(id) && /[A-Z\u0600-\u06FF]/.test(id))
// ) {
//   return res.status(400).json({
//     ok: false,
//     message: "برجاء إدخال رقم قومي صحيح أو رقم جواز سفر صحيح."
//   });
// }

//     if (!/^01[0125]\d{8}$/.test(phone)) {
//       return res.status(400).json({
//         ok: false,
//         message: "رقم الهاتف غير صحيح"
//       });
//     }

//     if (!["طلب جديد", "طلب سابق"].includes(requestType)) {
//       return res.status(400).json({
//         ok: false,
//         message: "نوع الطلب غير صحيح"
//       });
//     }

//     const allowedServices = [
//       "طلب مميكن",
//       "إرفاق",
//       "استفسار",
//       "أخرى"
//     ];

//     if (
//       requestType === "طلب سابق" &&
//       !allowedServices.includes(serviceType)
//     ) {
//       return res.status(400).json({
//         ok: false,
//         message: "برجاء اختيار نوع الخدمة"
//       });
//     }

//     let inspectionNumber = "";

//     // if (requestType === "طلب سابق") {
//     //   inspectionNumber = await findInspectionNumber(id);

//     //   if (!inspectionNumber) {
//     //     return res.status(404).json({
//     //       ok: false,
//     //       message: "الرقم القومي غير موجود ضمن الطلبات السابقة"
//     //     });
//     //   }
//     // }
// if (requestType === "طلب سابق") {
//   inspectionNumber = await findInspectionNumber(id, bodyInspectionNumber);

//   if (!inspectionNumber) {
//     return res.status(404).json({
//       ok: false,
//       message: "الرقم القومي غير موجود ضمن الطلبات السابقة"
//     });
//   }
// }
  
//     const token = await getGoogleAccessToken();
//       const rows = await readBookingSheet(token);
//     // تحديد يوم الحجز أولاً
// const slot = chooseBookingDate(rows, requestType, serviceType);

// منع تكرار نفس الرقم في نفس يوم الموعد
// const alreadyBooked = rows.some(row => {
//   // const savedId = String(row[1] || "").trim().toUpperCase();
//   const savedId = normalize(row[1] || "").toUpperCase();
// // ...
// return savedId === id.toUpperCase() && bookingDate === slot.date;

//   const savedDate = String(row[3] || "").trim();

//   let bookingDate = savedDate;

//   if (!isNaN(Number(savedDate)) && savedDate !== "") {
//     const d = new Date(
//       Date.UTC(1899, 11, 30) +
//       Number(savedDate) * 86400000
//     );

//     bookingDate = d.toISOString().slice(0, 10);
//   }

//   return savedId === id && bookingDate === slot.date;
// });

// if (alreadyBooked) {
//   return res.status(409).json({
//     ok: false,
//     message: "هذا الرقم سبق له الحجز في هذا اليوم، لا يمكن حجز أكثر من موعد في اليوم نفسه."
//   });
// }
// //     const alreadyBooked = rows.some(row => {
// //   const savedId = normalize(row[1] || "").toUpperCase();

// //   const savedDate = String(row[3] || "").trim();

// //   let bookingDate = savedDate;

// //   if (!isNaN(Number(savedDate)) && savedDate !== "") {
// //     const d = new Date(
// //       Date.UTC(1899, 11, 30) +
// //       Number(savedDate) * 86400000
// //     );

// //     bookingDate = d.toISOString().slice(0, 10);
// //   }

// //   return (
// //     savedId === normalize(id).toUpperCase() &&
// //     bookingDate === slot.date
// //   );
// // });
//       console.log("BOOKING ROWS:", JSON.stringify(rows));


//       const slot = chooseBookingDate(rows, requestType, serviceType);

//       const booking = {
//         queueNumber: slot.queueNumber,
//         // nationalId: id,
//           nationalId: rawNationalId, // يتحفظ زي ما هو من الشيت
//         phoneNumber: phone,
//         date: slot.date,
//         dayName: slot.dayName,
//         requestType,
//         inspectionNumber,
//         serviceType: requestType === "طلب سابق" ? serviceType : ""
//       };

//       await saveBooking(token, booking);

//       return res.status(200).json({
//         ok: true,
//         ...booking
//       });

   

//   } catch (error) {
//     console.error("Reservation API error:", error);

//     return res.status(500).json({
//       ok: false,
//       message: error.message || "حدث خطأ أثناء الحجز"
//     });
//   }
// }
import crypto from "crypto";

const OLD_SHEET_ID = process.env.SHEET_ID;
const BOOKING_SHEET_ID = process.env.BOOKING_SHEET_ID;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

const SERVICE_EMAIL = process.env.CLIENT_EMAIL;
const PRIVATE_KEY = process.env.RESERVATION_API_KEY;

const DAILY_TOTAL_LIMIT = 30;
const NEW_REQUEST_LIMIT = 10;
const OTHER_SERVICES_LIMIT = 10;
const AUTOMATED_LIMIT = 10;
const BOOKING_ENABLED = true;

function normalize(value = "") {
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

  return String(value)
    .replace(/[٠-٩]/g, d => arabicDigits.indexOf(d))
    .replace(/[۰-۹]/g, d => persianDigits.indexOf(d))
    .replace(/\s/g, "")
    .trim();
}

function getEgyptToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const get = type => parts.find(p => p.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function isAfterBookingDeadline() {
  const now = new Date();

  const egyptTime = new Date(
    now.toLocaleString("en-US", {
      timeZone: "Africa/Cairo"
    })
  );

  return egyptTime.getHours() >= 13;
}

function getDateInfo(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));

  const names = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت"
  ];

  return {
    date: dateString,
    dayName: names[date.getUTCDay()],
    day: date.getUTCDay()
  };
}

function nextDate(dateString, offset) {
  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day + offset));

  return date.toISOString().slice(0, 10);
}

function parseSheetDate(cellDate) {
  const raw = String(cellDate ?? "").trim();
  if (!raw) return "";

  if (!isNaN(Number(raw))) {
    const d = new Date(Date.UTC(1899, 11, 30) + Number(raw) * 86400000);
    return d.toISOString().slice(0, 10);
  }

  return raw;
}

async function getGoogleAccessToken() {
  const privateKey = PRIVATE_KEY.replace(/\\n/g, "\n");

  const now = Math.floor(Date.now() / 1000);

  const header = {
    alg: "RS256",
    typ: "JWT"
  };

  const payload = {
    iss: SERVICE_EMAIL,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  };

  const base64url = value =>
    Buffer.from(JSON.stringify(value)).toString("base64url");

  const unsigned = base64url(header) + "." + base64url(payload);

  const signature = crypto
    .sign("RSA-SHA256", Buffer.from(unsigned), privateKey)
    .toString("base64url");

  const assertion = unsigned + "." + signature;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });

  const data = await response.json();

  if (!response.ok || !data.access_token) {
    throw new Error("تعذر الحصول على صلاحية Google");
  }

  return data.access_token;
}

async function readBookingSheet(token) {
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:H")}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("تعذر قراءة شيت الحجوزات");
  }

  return data.values?.slice(1) || [];
}

async function findInspectionNumber(nationalId, requestedInspectionNumber = "") {
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:O")}?key=${GOOGLE_API_KEY}`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
  }

  const rows = data.values?.slice(1) || [];
  const searchId = normalize(nationalId).toUpperCase();
  const cleanSearchId = searchId.replace(/[-_]/g, "");
  const cleanInspection = normalize(requestedInspectionNumber).toUpperCase();

  const match = rows.find(row => {
    const cell = normalize(row[2] || "")
      .replace(/جوازسفر/g, "")
      .toUpperCase();
    const rowInspection = normalize(row[14] || "").toUpperCase();

    // 1) لو رقم الفحص موجود ومطابق، نقبل الصف مباشرة
    if (cleanInspection && rowInspection === cleanInspection) {
      return true;
    }

    // 2) لو رقم قومي واحد 14 رقم
    if (/^\d{14}$/.test(searchId)) {
      const ids = cell.match(/\d{14}/g) || [];
      return ids.includes(searchId);
    }

    // 3) مطابقة النص كما هو أو بدون شرط
    const cleanCell = cell.replace(/[-_]/g, "");
    return (
      (searchId && cell.includes(searchId)) ||
      (cleanSearchId && cleanCell.includes(cleanSearchId))
    );
  });

  return match ? String(match[14] || "").trim() : "";
}

async function saveBooking(token, booking, registrationDate) {
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:I")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      values: [[
        booking.queueNumber,
        booking.nationalId,
        booking.phoneNumber,
        booking.date,
        "مؤكد",
        booking.inspectionNumber,
        booking.requestType,
        booking.serviceType,
        registrationDate
      ]]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("تعذر حفظ الحجز في Google Sheets");
  }

  return data;
}

function chooseBookingDate(rows, requestType, serviceType) {
  let today = getEgyptToday();

  if (isAfterBookingDeadline()) {
    today = nextDate(today, 1);
  }

  for (let offset = 0; offset < 30; offset++) {
    const date = nextDate(today, offset);
    const info = getDateInfo(date);

    if (info.day !== 0 && info.day !== 2) {
      continue;
    }

    const sameDay = rows.filter(row => parseSheetDate(row[3]) === date);

    if (sameDay.length >= DAILY_TOTAL_LIMIT) {
      continue;
    }

    const newRequests = sameDay.filter(row =>
      String(row[6] || "").trim() === "طلب جديد"
    ).length;

    const automatedRequests = sameDay.filter(row =>
      String(row[7] || "").trim() === "طلب مميكن"
    ).length;

    const otherServices = sameDay.filter(row =>
      ["إرفاق", "استفسار", "أخرى"].includes(
        String(row[7] || "").trim()
      )
    ).length;

    if (
      (requestType === "طلب جديد" &&
        newRequests >= NEW_REQUEST_LIMIT) ||
      (requestType === "طلب سابق" &&
        ["إرفاق", "استفسار", "أخرى"].includes(serviceType) &&
        otherServices >= OTHER_SERVICES_LIMIT) ||
      (requestType === "طلب سابق" &&
        serviceType === "طلب مميكن" &&
        automatedRequests + newRequests >=
          AUTOMATED_LIMIT + NEW_REQUEST_LIMIT)
    ) {
      continue;
    }

    return {
      ...info,
      queueNumber: sameDay.length + 1
    };
  }

  throw new Error("لا توجد مواعيد حجز متاحة حاليًا");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      message: "Method Not Allowed"
    });
  }

  if (!BOOKING_ENABLED) {
    return res.status(503).json({
      ok: false,
      message: "نعتذر، الحجز متوقف مؤقتًا. برجاء المحاولة لاحقًا."
    });
  }

  try {
    if (
      !OLD_SHEET_ID ||
      !BOOKING_SHEET_ID ||
      !GOOGLE_API_KEY ||
      !SERVICE_EMAIL ||
      !PRIVATE_KEY
    ) {
      return res.status(500).json({
        ok: false,
        message: "إعدادات الاتصال غير مكتملة"
      });
    }

    const {
      nationalId,
      phoneNumber,
      requestType,
      serviceType,
      inspectionNumber: bodyInspectionNumber
    } = req.body || {};

    const rawNationalId = String(nationalId ?? "").trim();
    const normalizedId = normalize(rawNationalId).toUpperCase();
    const phone = normalize(phoneNumber);

    if (!rawNationalId) {
      return res.status(400).json({
        ok: false,
        message: "برجاء إدخال الرقم القومي أو رقم الجواز"
      });
    }

    if (!/^01[0125]\d{8}$/.test(phone)) {
      return res.status(400).json({
        ok: false,
        message: "رقم الهاتف غير صحيح"
      });
    }

    if (!["طلب جديد", "طلب سابق"].includes(requestType)) {
      return res.status(400).json({
        ok: false,
        message: "نوع الطلب غير صحيح"
      });
    }

    const allowedServices = [
      "طلب مميكن",
      "إرفاق",
      "استفسار",
      "أخرى"
    ];

    if (
      requestType === "طلب سابق" &&
      !allowedServices.includes(serviceType)
    ) {
      return res.status(400).json({
        ok: false,
        message: "برجاء اختيار نوع الخدمة"
      });
    }

    let inspectionNumber = "";

    if (requestType === "طلب سابق") {
      inspectionNumber = await findInspectionNumber(rawNationalId, bodyInspectionNumber);

      if (!inspectionNumber) {
        return res.status(404).json({
          ok: false,
          message: "الرقم القومي غير موجود ضمن الطلبات السابقة"
        });
      }
    }

    const token = await getGoogleAccessToken();
    const rows = await readBookingSheet(token);

    // تحديد يوم الحجز مرة واحدة
    const slot = chooseBookingDate(rows, requestType, serviceType);

    // منع تكرار نفس الرقم في نفس يوم الموعد المحدد
    const existingBooking = rows.find(row => {
      const savedId = normalize(row[1] || "").toUpperCase();
      const bookingDate = parseSheetDate(row[3]);

      return savedId === normalizedId && bookingDate === slot.date;
    });

    if (existingBooking) {
      const existingQueue = String(existingBooking[0] || "").trim() || "غير محدد";
      const existingDate = parseSheetDate(existingBooking[3]) || slot.date;

      return res.status(409).json({
        ok: false,
        message: `الرقم القومي مسجل في يوم ${existingDate} برقم دور ${existingQueue}.`
      });
    }

    console.log("BOOKING ROWS:", JSON.stringify(rows));

    const booking = {
      queueNumber: slot.queueNumber,
      nationalId: rawNationalId,
      phoneNumber: phone,
      date: slot.date,
      dayName: slot.dayName,
      requestType,
      inspectionNumber,
      serviceType: requestType === "طلب سابق" ? serviceType : ""
    };

    const registrationDate = getEgyptToday();
    await saveBooking(token, booking, registrationDate);

    return res.status(200).json({
      ok: true,
      ...booking
    });
  } catch (error) {
    console.error("Reservation API error:", error);

    return res.status(500).json({
      ok: false,
      message: error.message || "حدث خطأ أثناء الحجز"
    });
  }
}
