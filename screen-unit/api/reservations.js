
import crypto from "crypto";

const OLD_SHEET_ID = process.env.SHEET_ID;
const BOOKING_SHEET_ID = process.env.BOOKING_SHEET_ID;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

const SERVICE_EMAIL = process.env.CLIENT_EMAIL;
const PRIVATE_KEY = process.env.RESERVATION_API_KEY;

const DAILY_TOTAL_LIMIT = 20;
const NEW_REQUEST_LIMIT = 5;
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
    `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}`;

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

// async function findInspectionNumber(nationalId) {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/Sheet1?key=${GOOGLE_API_KEY}`;

//   const response = await fetch(url);
//   const data = await response.json();

//   if (!response.ok || data.error) {
//     throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
//   }

//   const rows = data.values?.slice(1) || [];

//   const match = rows.find(row =>
//     normalize(row[2] || "") === normalize(nationalId)
//   );

//   return match ? String(match[0] || "") : "";
// }
async function findInspectionNumber(nationalId) {
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:O")}?key=${GOOGLE_API_KEY}`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
  }

  const rows = data.values?.slice(1) || [];

  const match = rows.find(row =>
    normalize(row[2] || "") === normalize(nationalId)
  );

  return match ? String(match[14] || "").trim() : "";
}
async function saveBooking(token, booking) {
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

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
        booking.requestType
      ]]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("تعذر حفظ الحجز في Google Sheets");
  }

  return data;
}

// function chooseBookingDate(rows, requestType) {
//   const today = getEgyptToday();
//   const limit = LIMITS[requestType];

//   for (let offset = 0; offset < 30; offset++) {
//     const date = nextDate(today, offset);
//     const info = getDateInfo(date);

//     if (info.day !== 0 && info.day !== 2) {
//       continue;
//     }

//     const sameDay = rows.filter(row =>
//       String(row[3] || "").trim() === date &&
//       String(row[6] || "").trim() === requestType
//     );

//     if (sameDay.length < limit) {
//       return {
//         ...info,
//         queueNumber: sameDay.length + 1
//       };
//     }
//   }

//   throw new Error("لا توجد مواعيد حجز متاحة حاليًا");
// }
function chooseBookingDate(rows, requestType) {
  // const today = getEgyptToday();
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

    const sameDay = rows.filter(row => {
  const cellDate = row[3];

  let bookingDate = "";

  if (!isNaN(Number(cellDate)) && cellDate !== "") {
    const d = new Date(Date.UTC(1899, 11, 30) + Number(cellDate) * 86400000);
    bookingDate = d.toISOString().slice(0, 10);
  } else {
    bookingDate = String(cellDate || "").trim();
  }

  return bookingDate === date;
});
    // إجمالي الحجوزات في اليوم
    if (sameDay.length >= DAILY_TOTAL_LIMIT) {
      continue;
    }

    // عدد الطلبات الجديدة في اليوم
    const newRequests = sameDay.filter(row =>
      String(row[6] || "").trim() === "طلب جديد"
    ).length;

    // منع تجاوز 5 طلبات جديدة
    if (
      requestType === "طلب جديد" &&
      newRequests >= NEW_REQUEST_LIMIT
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
// ********القفل****************
// const REDIS_URL = process.env.KV_REST_API_URL;
// const REDIS_TOKEN = process.env.KV_REST_API_TOKEN;

// const LOCK_KEY = "screening-booking-lock";
// const LOCK_TTL = 300000;

// async function redisCommand(command) {
//   const response = await fetch(REDIS_URL, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${REDIS_TOKEN}`,
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(command)
//   });

//   const data = await response.json();

//   if (!response.ok || data.error) {
//     throw new Error("تعذر الاتصال بنظام تأمين الحجز");
//   }

//   return data.result;
// }

// async function acquireBookingLock() {
//   const lockToken = crypto.randomUUID();

//   for (let attempt = 0; attempt < 20; attempt++) {
//     const result = await redisCommand([
//       "SET",
//       LOCK_KEY,
//       lockToken,
//       "NX",
//       "PX",
//       LOCK_TTL
//     ]);

//     if (result === "OK") {
//       return lockToken;
//     }

//     await new Promise(resolve => setTimeout(resolve, 400));
//   }

//   throw new Error("يوجد حجز آخر جارٍ تنفيذه، حاول مرة أخرى");
// }

// async function releaseBookingLock(lockToken) {
//   const script = `
//     if redis.call("GET", KEYS[1]) == ARGV[1] then
//       return redis.call("DEL", KEYS[1])
//     else
//       return 0
//     end
//   `;

//   await redisCommand([
//     "EVAL",
//     script,
//     "1",
//     LOCK_KEY,
//     lockToken
//   ]);
// }
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      message: "Method Not Allowed"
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
      requestType
    } = req.body || {};

    const id = normalize(nationalId);
    const phone = normalize(phoneNumber);

    if (!/^\d{14}$/.test(id)) {
      return res.status(400).json({
        ok: false,
        message: "الرقم القومي يجب أن يتكون من 14 رقمًا"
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

    let inspectionNumber = "";

    if (requestType === "طلب سابق") {
      inspectionNumber = await findInspectionNumber(id);

      if (!inspectionNumber) {
        return res.status(404).json({
          ok: false,
          message: "الرقم القومي غير موجود ضمن الطلبات السابقة"
        });
      }
    }

    // const token = await getGoogleAccessToken();

    // const rows = await readBookingSheet(token);


    // const slot = chooseBookingDate(rows, requestType);

    // const booking = {
    //   queueNumber: slot.queueNumber,
    //   nationalId: id,
    //   phoneNumber: phone,
    //   date: slot.date,
    //   dayName: slot.dayName,
    //   requestType,
    //   inspectionNumber
    // };

    // await saveBooking(token, booking);
    const token = await getGoogleAccessToken();

    // if (!REDIS_URL || !REDIS_TOKEN) {
    //   throw new Error("إعدادات تأمين الحجز غير مكتملة");
    // }

    // const lockToken = await acquireBookingLock();

    
      const rows = await readBookingSheet(token);

      console.log("BOOKING ROWS:", JSON.stringify(rows));

      const slot = chooseBookingDate(rows, requestType);

      const booking = {
        queueNumber: slot.queueNumber,
        nationalId: id,
        phoneNumber: phone,
        date: slot.date,
        dayName: slot.dayName,
        requestType,
        inspectionNumber
      };

      await saveBooking(token, booking);

      return res.status(200).json({
        ok: true,
        ...booking
      });

    // } finally {
    //   await releaseBookingLock(lockToken);
    // }
    // return res.status(200).json({
    //   ok: true,
    //   ...booking
    // });

  } catch (error) {
    console.error("Reservation API error:", error);

    return res.status(500).json({
      ok: false,
      message: error.message || "حدث خطأ أثناء الحجز"
    });
  }
}

// import crypto from "crypto";

// const OLD_SHEET_ID = process.env.SHEET_ID;
// const BOOKING_SHEET_ID = process.env.BOOKING_SHEET_ID;
// const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// const SERVICE_EMAIL = process.env.CLIENT_EMAIL;
// const PRIVATE_KEY = process.env.RESERVATION_API_KEY;


// const DAILY_TOTAL_LIMIT = 20;
// const NEW_REQUEST_LIMIT = 5;
// function normalize(value = "") {
//   const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
//   const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

//   return String(value)
//     .replace(/[٠-٩]/g, d => arabicDigits.indexOf(d))
//     .replace(/[۰-۹]/g, d => persianDigits.indexOf(d))
//     .replace(/\s/g, "")
//     .trim();
// }

// // function getEgyptToday() {
// //   const parts = new Intl.DateTimeFormat("en-CA", {
// //     timeZone: "Africa/Cairo",
// //     year: "numeric",
// //     month: "2-digit",
// //     day: "2-digit"
// //   }).formatToParts(new Date());

// //   const get = type => parts.find(p => p.type === type).value;

// //   return `${get("year")}-${get("month")}-${get("day")}`;
// // }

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
// function isAfterBookingDeadline() {
//   const parts = new Intl.DateTimeFormat("en-GB", {
//     timeZone: "Africa/Cairo",
//     weekday: "short",
//     hour: "2-digit",
//     hourCycle: "h23"
//   }).formatToParts(new Date());

//   const get = type => parts.find(p => p.type === type).value;

//   const weekday = get("weekday");
//   const hour = Number(get("hour"));

//   return (
//     (weekday === "Sun" || weekday === "Tue") &&
//     hour >= 13
//   );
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
//     `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}`;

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


// async function findInspectionNumber(nationalId) {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:O")}?key=${GOOGLE_API_KEY}`;

//   const response = await fetch(url);
//   const data = await response.json();

//   if (!response.ok || data.error) {
//     throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
//   }

//   const rows = data.values?.slice(1) || [];

//   const match = rows.find(row =>
//     normalize(row[2] || "") === normalize(nationalId)
//   );

//   return match ? String(match[14] || "").trim() : "";
// }
// async function saveBooking(token, booking) {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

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
//         booking.requestType
//       ]]
//     })
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error("تعذر حفظ الحجز في Google Sheets");
//   }

//   return data;
// }


// function chooseBookingDate(rows, requestType) {
//   // const today = getEgyptToday();
// let today = getEgyptToday();

// if (isAfterBookingDeadline()) {
//   today = nextDate(today, 1);
// }
//   for (let offset = 0; offset < 30; offset++) {
//     const date = nextDate(today, offset);
//     const info = getDateInfo(date);

//     if (info.day !== 0 && info.day !== 2) {
//       continue;
//     }

//     const sameDay = rows.filter(row =>
//       String(row[3] || "").trim() === date
//     );

//     // إجمالي الحجوزات في اليوم
//     if (sameDay.length >= DAILY_TOTAL_LIMIT) {
//       continue;
//     }

//     // عدد الطلبات الجديدة في اليوم
//     const newRequests = sameDay.filter(row =>
//       String(row[6] || "").trim() === "طلب جديد"
//     ).length;

//     // منع تجاوز 5 طلبات جديدة
//     if (
//       requestType === "طلب جديد" &&
//       newRequests >= NEW_REQUEST_LIMIT
//     ) {
//       continue;
//     }

//     return {
//       ...info,
//       queueNumber: sameDay.length + 1
//     };
//   }

//   throw new Error("لا توجد مواعيد حجز متاحة حاليًا");
// }
// const REDIS_URL = process.env.KV_REST_API_URL;
// const REDIS_TOKEN = process.env.KV_REST_API_TOKEN;

// const LOCK_KEY = "screening-booking-lock";
// const LOCK_TTL = 300000;

// async function redisCommand(command) {
//   const response = await fetch(REDIS_URL, {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${REDIS_TOKEN}`,
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(command)
//   });

//   const data = await response.json();

//   if (!response.ok || data.error) {
//     throw new Error("تعذر الاتصال بنظام تأمين الحجز");
//   }

//   return data.result;
// }

// async function acquireBookingLock() {
//   const lockToken = crypto.randomUUID();

//   for (let attempt = 0; attempt < 20; attempt++) {
//     const result = await redisCommand([
//       "SET",
//       LOCK_KEY,
//       lockToken,
//       "NX",
//       "PX",
//       LOCK_TTL
//     ]);

//     if (result === "OK") {
//       return lockToken;
//     }

//     await new Promise(resolve => setTimeout(resolve, 400));
//   }

//   throw new Error("يوجد حجز آخر جارٍ تنفيذه، حاول مرة أخرى");
// }

// async function releaseBookingLock(lockToken) {
//   const script = `
//     if redis.call("GET", KEYS[1]) == ARGV[1] then
//       return redis.call("DEL", KEYS[1])
//     else
//       return 0
//     end
//   `;

//   await redisCommand([
//     "EVAL",
//     script,
//     "1",
//     LOCK_KEY,
//     lockToken
//   ]);
// }
// export default async function handler(req, res) {
//   if (req.method !== "POST") {
//     return res.status(405).json({
//       ok: false,
//       message: "Method Not Allowed"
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

//     const {
//       nationalId,
//       phoneNumber,
//       requestType
//     } = req.body || {};

//     const id = normalize(nationalId);
//     const phone = normalize(phoneNumber);

//     if (!/^\d{14}$/.test(id)) {
//       return res.status(400).json({
//         ok: false,
//         message: "الرقم القومي يجب أن يتكون من 14 رقمًا"
//       });
//     }

//     if (!/^01[0125]\d{8}$/.test(phone)) {
//       return res.status(400).json({
//         ok: false,
//         message: "رقم الهاتف غير صحيح"
//       });
//     }

//     // if (!LIMITS[requestType]) {
//     if (!["طلب جديد", "طلب سابق"].includes(requestType)) {
//       return res.status(400).json({
//         ok: false,
//         message: "نوع الطلب غير صحيح"
//       });
//     }

//     let inspectionNumber = "";

//     if (requestType === "طلب سابق") {
//       inspectionNumber = await findInspectionNumber(id);

//       if (!inspectionNumber) {
//         return res.status(404).json({
//           ok: false,
//           message: "الرقم القومي غير موجود ضمن الطلبات السابقة"
//         });
//       }
//     }

// //     const token = await getGoogleAccessToken();

// //     const rows = await readBookingSheet(token);
// // console.log("BOOKING ROWS:", JSON.stringify(rows));
// //     const slot = chooseBookingDate(rows, requestType);

// //     const booking = {
// //       queueNumber: slot.queueNumber,
// //       nationalId: id,
// //       phoneNumber: phone,
// //       date: slot.date,
// //       dayName: slot.dayName,
// //       requestType,
// //       inspectionNumber
// //     };

// //     await saveBooking(token, booking);
// const token = await getGoogleAccessToken();

// if (!REDIS_URL || !REDIS_TOKEN) {
//   throw new Error("إعدادات تأمين الحجز غير مكتملة");
// }

// const lockToken = await acquireBookingLock();

// try {
//   const rows = await readBookingSheet(token);

//   console.log("BOOKING ROWS:", JSON.stringify(rows));

//   const slot = chooseBookingDate(rows, requestType);

//   const booking = {
//     queueNumber: slot.queueNumber,
//     nationalId: id,
//     phoneNumber: phone,
//     date: slot.date,
//     dayName: slot.dayName,
//     requestType,
//     inspectionNumber
//   };

//   await saveBooking(token, booking);

//   return res.status(200).json({
//     ok: true,
//     ...booking
//   });

// } finally {
//   await releaseBookingLock(lockToken);
// }
    

//   } catch (error) {
//     console.error("Reservation API error:", error);

//     return res.status(500).json({
//       ok: false,
//       message: error.message || "حدث خطأ أثناء الحجز"
//     });
//   }
// }


// import crypto from "crypto";

// const OLD_SHEET_ID = process.env.SHEET_ID;
// const BOOKING_SHEET_ID = process.env.BOOKING_SHEET_ID;
// const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// const SERVICE_EMAIL = process.env.CLIENT_EMAIL;
// const PRIVATE_KEY = process.env.RESERVATION_API_KEY;

// // const LIMITS = {
// //   "طلب جديد": 5,
// //   "طلب سابق": 10
// // };
// const DAILY_TOTAL_LIMIT = 20;
// const NEW_REQUEST_LIMIT = 5;
// function normalize(value = "") {
//   const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
//   const persianDigits = "۰۱۲۳۴۵۶۷۸۹";

//   return String(value)
//     .replace(/[٠-٩]/g, d => arabicDigits.indexOf(d))
//     .replace(/[۰-۹]/g, d => persianDigits.indexOf(d))
//     .replace(/\s/g, "")
//     .trim();
// }

// // function getEgyptToday() {
// //   const parts = new Intl.DateTimeFormat("en-CA", {
// //     timeZone: "Africa/Cairo",
// //     year: "numeric",
// //     month: "2-digit",
// //     day: "2-digit"
// //   }).formatToParts(new Date());

// //   const get = type => parts.find(p => p.type === type).value;

// //   return ${get("year")}-${get("month")}-${get("day")};
// // }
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
// // function isAfterBookingDeadline() {
// //   const now = new Date();

// //   const egyptTime = new Date(
// //     now.toLocaleString("en-US", {
// //       timeZone: "Africa/Cairo"
// //     })
// //   );

// //   return egyptTime.getHours() >= 13;
// // }
// function isAfterBookingDeadline() {
//   const parts = new Intl.DateTimeFormat("en-GB", {
//     timeZone: "Africa/Cairo",
//     weekday: "short",
//     hour: "2-digit",
//     hourCycle: "h23"
//   }).formatToParts(new Date());

//   const get = type => parts.find(p => p.type === type).value;

//   const weekday = get("weekday");
//   const hour = Number(get("hour"));

//   return (
//     (weekday === "Sun" || weekday === "Tue") &&
//     hour >= 13
//   );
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
//     `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}`;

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


// async function findInspectionNumber(nationalId) {
//   const url =
//     `https://sheets.googleapis.com/v4/spreadsheets/${OLD_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:O")}?key=${GOOGLE_API_KEY}`;

//   const response = await fetch(url);
//   const data = await response.json();

//   if (!response.ok || data.error) {
//     throw new Error("تعذر الوصول إلى شيت البيانات القديمة");
//   }

//   const rows = data.values?.slice(1) || [];

//   const match = rows.find(row =>
//     normalize(row[2] || "") === normalize(nationalId)
//   );

//   return match ? String(match[14] || "").trim() : "";
// }
// async function saveBooking(token, booking) {
//   // const url =
//   //   `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS;
// const url =
//  `https://sheets.googleapis.com/v4/spreadsheets/${BOOKING_SHEET_ID}/values/${encodeURIComponent("Sheet1!A:G")}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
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
//         booking.requestType
//       ]]
//     })
//   });

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error("تعذر حفظ الحجز في Google Sheets");
//   }

//   return data;
// }


// function chooseBookingDate(rows, requestType) {
//   // const today = getEgyptToday();
// let today = getEgyptToday();

// if (isAfterBookingDeadline()) {
//   today = nextDate(today, 1);
// }
//   for (let offset = 0; offset < 30; offset++) {
//     const date = nextDate(today, offset);
//     const info = getDateInfo(date);

//     if (info.day !== 0 && info.day !== 2) {
//       continue;
//     }

//     const sameDay = rows.filter(row =>
//       String(row[3] || "").trim() === date
//     );

//     // إجمالي الحجوزات في اليوم
//     if (sameDay.length >= DAILY_TOTAL_LIMIT) {
//       continue;
//     }

//     // عدد الطلبات الجديدة في اليوم
//     const newRequests = sameDay.filter(row =>
//       String(row[6] || "").trim() === "طلب جديد"
//     ).length;

//     // منع تجاوز 5 طلبات جديدة
//     if (
//       requestType === "طلب جديد" &&
//       newRequests >= NEW_REQUEST_LIMIT
//     ) {
//       continue;
//     }

//     return {
//       ...info,
//       queueNumber: sameDay.length + 1
//     };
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

//     const {
//       nationalId,
//       phoneNumber,
//       requestType
//     } = req.body || {};

//     const id = normalize(nationalId);
//     const phone = normalize(phoneNumber);

//     if (!/^\d{14}$/.test(id)) {
//       return res.status(400).json({
//         ok: false,
//         message: "الرقم القومي يجب أن يتكون من 14 رقمًا"
//       });
//     }

//     if (!/^01[0125]\d{8}$/.test(phone)) {
//       return res.status(400).json({
//         ok: false,
//         message: "رقم الهاتف غير صحيح"
//       });
//     }

//     // if (!LIMITS[requestType]) {
//     if (!["طلب جديد", "طلب سابق"].includes(requestType)) {
//       return res.status(400).json({
//         ok: false,
//         message: "نوع الطلب غير صحيح"
//       });
//     }

//     let inspectionNumber = "";

//     if (requestType === "طلب سابق") {
//       inspectionNumber = await findInspectionNumber(id);

//       if (!inspectionNumber) {
//         return res.status(404).json({
//           ok: false,
//           message: "الرقم القومي غير موجود ضمن الطلبات السابقة"
//         });
//       }
//     }

//     const token = await getGoogleAccessToken();

//     const rows = await readBookingSheet(token);
// console.log("BOOKING ROWS:", JSON.stringify(rows));
//     const slot = chooseBookingDate(rows, requestType);

//     const booking = {
//       queueNumber: slot.queueNumber,
//       nationalId: id,
//       phoneNumber: phone,
//       date: slot.date,
//       dayName: slot.dayName,
//       requestType,
//       inspectionNumber
//     };

//     await saveBooking(token, booking);

//     return res.status(200).json({
//       ok: true,
//       ...booking
//     });

//   } catch (error) {
//     console.error("Reservation API error:", error);

//     return res.status(500).json({
//       ok: false,
//       message: error.message || "حدث خطأ أثناء الحجز"
//     });
//   }
// }
