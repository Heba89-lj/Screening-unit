
// const views = {
//       docs: document.getElementById("view-docs"),
//       booking: document.getElementById("view-booking"),
//       ekrar: document.getElementById("view-ekrar")
//     };
//     const msgEl = document.getElementById("bookingMsg");

//     function showMsg(text) {
//       msgEl.textContent = text;
//       msgEl.style.display = text ? "block" : "none";
//     }

//     function hasCompletedBooking() {
//       try {
//         const raw = sessionStorage.getItem(STORAGE_KEY);
//         if (!raw) return false;
//         const parsed = JSON.parse(raw);
//         return Boolean(parsed && parsed.bookingCompleted === true && parsed.bookingNumber && parsed.bookingDate);
//       } catch (_) {
//         return false;
//       }
//     }

//     function showView(name) {
//       if (name === "ekrar" && !hasCompletedBooking()) {
//         showMsg("يجب أولاً إتمام الحجز والضغط على (حفظ والانتقال إلى الإقرار) قبل فتح الإقرار.");
//         name = "booking";
//       }
//       Object.entries(views).forEach(([k, el]) => el.classList.toggle("hidden", k !== name));
//       document.querySelectorAll(".step-btn").forEach(btn => {
//         btn.classList.toggle("active", btn.dataset.view === name);
//       });
//       if (name === "ekrar") renderEkrar();
//     }

//     function getNextWorkingDate(now = new Date()) {
//       const d = new Date(now);
//       if (d.getHours() >= 13) d.setDate(d.getDate() + 1);
//       while (d.getDay() !== 0 && d.getDay() !== 2) {
//         d.setDate(d.getDate() + 1);
//       }
//       const yyyy = d.getFullYear();
//       const mm = String(d.getMonth() + 1).padStart(2, "0");
//       const dd = String(d.getDate()).padStart(2, "0");
//       return `${yyyy}-${mm}-${dd}`;
//     }

//     function getDefendantName() {
//       const fullNameEl = document.getElementById("fullNameQuad");
//       const fullName = fullNameEl ? fullNameEl.value.trim() : "";
//       return fullName || "غير محدد";
//     }

//     function getSubjectText() {
//       const el = document.getElementById("amountInput");
//       const val = el ? formatAmountValue(el.value) : "";
//       return val || "غير محدد";
//     }

//     function getWatermarkLabel(bookingData) {
//       const data = bookingData || JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
//       const bookingNo = (data.bookingNumber || document.getElementById("ekrarBookingNo")?.value || "").trim();
//       const bookingDate = (data.bookingDate || document.getElementById("ekrarBookingDate")?.value || "").trim();
//       const defendantName = getDefendantName();
//       const subjectText = getSubjectText();
//       return `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية | رقم الحجز: ${bookingNo} | تاريخ الحجز: ${bookingDate} | ${defendantName} | ${subjectText}`;
//     }

//     function refreshWatermark() {
//       const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
//       buildWatermark(getWatermarkLabel(data));
//     }

//     function buildWatermark(label) {
//       const layer = document.getElementById("watermarkLayer");
//       layer.innerHTML = "";
//       for (let i = 0; i < 6; i++) {
//         const div = document.createElement("div");
//         div.className = "watermark-item";
//         div.textContent = label;
//         layer.appendChild(div);
//       }
//     }

//     function ensureDefaultBooking() {
//       if (!sessionStorage.getItem(STORAGE_KEY)) {
//         const defaultBooking = {
//           type: "طلب جديد",
//           nationalId: "",
//           phone: "",
//           bookingCompleted: false,
//           bookingNumber: "EKR-" + String(Math.floor(100000 + Math.random() * 900000)),
//           bookingDate: getNextWorkingDate()
//         };
//         sessionStorage.setItem(STORAGE_KEY, JSON.stringify(defaultBooking));
//       }
//     }

//     async function renderEkrar() {
//       ensureDefaultBooking();
//       let data = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
//       document.getElementById("ekrarBookingNo").value = data.bookingNumber;
//       document.getElementById("ekrarBookingDate").value = data.bookingDate;
//       refreshWatermark();

//       if (SHEETS_CONFIG.spreadsheetId && SHEETS_CONFIG.spreadsheetId !== "SPREADSHEET_ID_HERE") {
//         try {
//           const synced = await loadBookingFromSheets(data);
//           if (synced && (synced.bookingNumber || synced.bookingDate)) {
//             data = {
//               ...data,
//               bookingNumber: synced.bookingNumber || data.bookingNumber,
//               bookingDate: synced.bookingDate || data.bookingDate,
//               rowIndex: synced.rowIndex || data.rowIndex
//             };
//             sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
//             document.getElementById("ekrarBookingNo").value = data.bookingNumber;
//             document.getElementById("ekrarBookingDate").value = data.bookingDate;
//             refreshWatermark();
//           }
//         } catch (err) {
//           console.warn("تعذر مزامنة بيانات الإقرار من الشيت:", err);
//         }
//       }
//     }

//     function syncEkrarStepAvailability() {
//       const btn = document.querySelector('.step-btn[data-view="ekrar"]');
//       if (!btn) return;
//       const unlocked = hasCompletedBooking();
//       btn.setAttribute("aria-disabled", String(!unlocked));
//       btn.style.opacity = unlocked ? "1" : "0.65";
//     }

//     ensureDefaultBooking();
//     syncEkrarStepAvailability();
//     showView("docs");

//     document.querySelectorAll(".step-btn").forEach(btn => {
//       btn.addEventListener("click", () => {
//         showMsg("");
//         showView(btn.dataset.view);
//         syncEkrarStepAvailability();
//       });
//     });

//     document.getElementById("goNewBookingBtn").addEventListener("click", () => {
//       sessionStorage.removeItem(STORAGE_KEY);
//       sessionStorage.removeItem("requestType");
//       sessionStorage.removeItem("serviceType");
//       sessionStorage.removeItem("lastBooking");
//       sessionStorage.setItem("forcedRequestType", "طلب جديد");
//       sessionStorage.setItem("bookingFlow", "ekrar");
//       document.getElementById("nidInput").value = "";
//       document.getElementById("phoneInput").value = "";
//       showMsg("");
//       showView("booking");
//     });

//     document.getElementById("bookingForm").addEventListener("submit", async (e) => {
//       e.preventDefault();
//       const nid = document.getElementById("nidInput").value.trim();
//       const phone = document.getElementById("phoneInput").value.trim();
//       const submitBtn = e.target.querySelector('button[type="submit"]');

//       if (!/^\d{14}$/.test(nid)) {
//         showMsg("الرقم القومي للمتهم يجب أن يتكون من 14 رقماً.");
//         return;
//       }
//       if (!/^01[0125]\d{8}$/.test(phone)) {
//         showMsg("أدخل رقم هاتف مصري صحيحاً مكوناً من 11 رقماً.");
//         return;
//       }

//       const bookingDate = getNextWorkingDate();
//       let bookingNumber = "EKR-" + String(Math.floor(100000 + Math.random() * 900000));
//       let rowIndex = null;

//       if (SHEETS_CONFIG.spreadsheetId && SHEETS_CONFIG.spreadsheetId !== "SPREADSHEET_ID_HERE") {
//         try {
//           if (submitBtn) submitBtn.disabled = true;
//           showMsg("جاري تسجيل الحجز في شيت reservations...");
//           const saved = await saveBookingToSheets({ nid, phone, bookingDate });
//           bookingNumber = saved.bookingNumber;
//           rowIndex = saved.rowIndex;
//         } catch (err) {
//           showMsg(err.message || "حدث خطأ أثناء التسجيل في Google Sheets.");
//           if (submitBtn) submitBtn.disabled = false;
//           return;
//         } finally {
//           if (submitBtn) submitBtn.disabled = false;
//         }
//       }

//       const booking = {
//         type: "طلب جديد",
//         nationalId: nid,
//         phone,
//         bookingCompleted: true,
//         bookingNumber,
//         bookingDate: bookingDate,
//         rowIndex
//       };
//       sessionStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
//       syncEkrarStepAvailability();
//       showMsg("");
//       showView("ekrar");
//     });

//     const caseNumber = document.getElementById("caseNumber");
//     caseNumber.addEventListener("input", function () {
//       this.style.height = "auto";
//       this.style.height = this.scrollHeight + "px";
//     });

//     function normalizeArabicText(val) {
//       return val
//         .replace(/[أإآا]/g, "ا")
//         .replace(/ى/g, "ي")
//         .replace(/ة/g, "ه")
//         .replace(/\s+/g, " ")
//         .trim();
//     }

//     function isNoValue(val) {
//       const n = normalizeArabicText(val);
//       return n === "لا يوجد" || n === "لايوجد";
//     }

//     const taxInput = document.getElementById("taxInput");
//     taxInput.addEventListener("input", (e) => {
//       const raw = e.target.value;
//       const normalized = normalizeArabicText(raw);
//       if (normalized === "لا" || normalized === "لا ي" || normalized === "لا يو" || normalized === "لا يوج" || normalized === "لا يوجد" || isNoValue(raw)) {
//         if (isNoValue(raw)) e.target.value = "لا يوجد";
//         return;
//       }
//       const digitsOnly = normalizeDigits(raw).replace(/\D/g, "");
//       if (!digitsOnly) {
//         e.target.value = raw;
//         return;
//       }
//       const val = digitsOnly.slice(0, 9);
//       let formatted = "";
//       for (let i = 0; i < val.length; i++) {
//         if (i > 0 && i % 3 === 0) formatted += "-";
//         formatted += val[i];
//       }
//       e.target.value = formatted;
//     });
//     taxInput.addEventListener("blur", () => {
//       if (isNoValue(taxInput.value)) taxInput.value = "لا يوجد";
//     });

//     const spouseInput = document.getElementById("spouseQuad");
//     const spouseLbl = document.getElementById("spouseLbl");
//     const fullNameInput = document.getElementById("fullNameQuad");

//     const FEMALE_FIRST_NAMES = new Set([
//       "فاطمه", "عائشه", "زينب", "مريم", "ساره", "نورهان", "اية", "ايه", "اسماء", "اميره",
//       "ايمان", "هبه", "دعاء", "شيماء", "رانيا", "سمر", "منه", "منى", "نهى", "ندى", "ياسمين",
//       "دينا", "رشا", "مروه", "سلمى", "هدى", "هناء", "عبير", "نجلاء", "سحر", "غاده", "وفاء",
//       "اماني", "الهام", "سوسن", "سميره", "كريمه", "نعمه", "عزه", "ماجده", "جيهان", "حنان",
//       "نوال", "جميله", "صباح", "ليلى", "لبنى", "شيرين", "رحاب", "امل", "سناء", "ابتسام",
//       "نادية", "ناديه", "ميرفت", "فايزه", "سهير", "كاميليا", "روان", "ملك", "جنى", "حبيبه",
//       "رقيه", "خديجه", "هاجر", "صفاء", "ايناس", "مي", "مى", "يارا", "لمياء", "علا", "عليا"
//     ]);

//     function isFemaleQuadName(val) {
//       const normalized = normalizeArabicText(val || "");
//       const parts = normalized.split(/\s+/).filter(Boolean);
//       if (parts.length < 4) return false;
//       const first = parts[0];
//       if (FEMALE_FIRST_NAMES.has(first)) return true;
//       if (first.endsWith("ه") && !["حمزه", "اسامه", "معاويه", "عكرمه", "طلحه", "حذيفه", "عطيه", "علاء"].includes(first)) {
//         return true;
//       }
//       return false;
//     }

//     function getSpouseLabelText() {
//       return isFemaleQuadName(fullNameInput.value) ? '⮱ اسم الزوج "رباعي" /' : '⮱ اسم الزوجة "رباعي" /';
//     }

//     function syncSpouseLabel() {
//       if (!spouseLbl) return;
//       const nextLbl = getSpouseLabelText();
//       spouseLbl.textContent = nextLbl;
//       if (spouseInput) {
//         spouseInput.placeholder = isFemaleQuadName(fullNameInput.value)
//           ? "اسم الزوج الرباعي أو لا يوجد"
//           : "الاسم الرباعي أو لا يوجد";
//       }
//     }

//     fullNameInput.addEventListener("input", () => {
//       syncSpouseLabel();
//       refreshWatermark();
//     });
//     fullNameInput.addEventListener("blur", () => {
//       syncSpouseLabel();
//       refreshWatermark();
//     });

//     const kids = document.getElementById("kids");
//     let kidsAutoFilledFromSpouse = false;

//     function syncKidsWithSpouse() {
//       if (isNoValue(spouseInput.value)) {
//         spouseInput.value = "لا يوجد";
//         kids.value = "لا يوجد";
//         kidsAutoFilledFromSpouse = true;
//       } else if (kidsAutoFilledFromSpouse && isNoValue(kids.value)) {
//         kids.value = "";
//         kidsAutoFilledFromSpouse = false;
//       }
//     }

//     spouseInput.addEventListener("input", syncKidsWithSpouse);
//     spouseInput.addEventListener("blur", syncKidsWithSpouse);

//     kids.addEventListener("input", function () {
//       if (!isNoValue(this.value)) {
//         kidsAutoFilledFromSpouse = false;
//       }
//       if (this.value.endsWith(" ")) {
//         this.value = this.value.slice(0, -1) + " - ";
//       }
//       if (this.value.endsWith(" -")) {
//         this.value = this.value.slice(0, -2);
//       }
//     });

//     function normalizeDigits(val) {
//       return val.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
//     }

//     function formatAmountValue(val) {
//       return normalizeDigits(val || "").trim().replace(/\s+/g, " ");
//     }

//     const amountInput = document.getElementById("amountInput");
//     amountInput.addEventListener("input", refreshWatermark);
//     amountInput.addEventListener("blur", refreshWatermark);
//     const addressInput = document.getElementById("addressInput");
//     const addressHint = document.getElementById("addressHint");
//     function parseAddressParts(val) {
//       const clean = (val || "").replace(/[،,/\|]+/g, "-").trim();
//       if (!clean) return [];
//       const dashParts = clean.split("-").map(s => s.trim()).filter(Boolean);
//       if (dashParts.length >= 3) return dashParts;
//       return clean.split(/\s+/).filter(Boolean);
//     }
//     function isValidAddressFormat(val) {
//       return parseAddressParts(val).length >= 3;
//     }
//     function formatAddressValue(val) {
//       const clean = (val || "").replace(/[،,/\|]+/g, "-").trim();
//       if (!clean) return "";
//       if (clean.includes("-")) {
//         return clean.split("-").map(s => s.trim()).filter(Boolean).join(" - ");
//       }
//       const words = clean.split(/\s+/).filter(Boolean);
//       if (words.length >= 3) {
//         return `${words[0]} - ${words[1]} - ${words.slice(2).join(" ")}`;
//       }
//       return clean;
//     }
//     addressInput.addEventListener("input", () => {
//       const v = addressInput.value.trim();
//       addressHint.classList.toggle("show", Boolean(v) && !isValidAddressFormat(v));
//     });
//     addressInput.addEventListener("blur", () => {
//       if (addressInput.value.trim()) {
//         addressInput.value = formatAddressValue(addressInput.value);
//       }
//     });

//     const workInput = document.getElementById("workInput");
//     const workHint = document.getElementById("workHint");
//     function hasWorkAndAddress(val) {
//       const parts = val.trim().split(/\s+/).filter(Boolean);
//       return parts.length >= 2;
//     }
//     workInput.addEventListener("input", () => {
//       const v = workInput.value.trim();
//       workHint.classList.toggle("show", Boolean(v) && !hasWorkAndAddress(v));
//     });

//     function validateEkrarForm() {
//       const formControls = document.querySelectorAll("#content input:not([readonly]), #content textarea");
//       let allFilled = true;

//       formControls.forEach(el => {
//         el.style.border = "";
//         el.style.borderBottom = "1.5px solid #444";
//       });
//       addressHint.classList.remove("show");
//       workHint.classList.remove("show");

//       formControls.forEach(el => {
//         if (el.value.trim() === "") {
//           el.style.border = "2px solid red";
//           allFilled = false;
//         }
//       });

//       if (!isValidAddressFormat(addressInput.value)) {
//         addressInput.style.border = "2px solid red";
//         addressHint.classList.add("show");
//         allFilled = false;
//         alert("يجب كتابة محل الإقامة بصيغة: المنطقة - القسم - المحافظة");
//         return false;
//       }
//       addressInput.value = formatAddressValue(addressInput.value);

//       if (!hasWorkAndAddress(workInput.value)) {
//         workInput.style.border = "2px solid red";
//         workHint.classList.add("show");
//         allFilled = false;
//         alert("يجب كتابة العمل ثم العنوان");
//         return false;
//       }

//       const amountRaw = amountInput.value.trim();
//       if (amountRaw) {
//         amountInput.value = formatAmountValue(amountRaw);
//       }

//       syncKidsWithSpouse();

//       function countArabicNameUnits(val) {
//         const tokens = (val || "")
//           .replace(/[،,/\|]+/g, " ")
//           .trim()
//           .split(/\s+/)
//           .filter(Boolean);
//         const prefixes = new Set(["عبد", "ابو", "أبو", "أبا", "ابا", "أبي", "ابي"]);
//         const units = [];
//         for (let i = 0; i < tokens.length; i++) {
//           const tok = tokens[i];
//           const normTok = normalizeArabicText(tok);
//           if (prefixes.has(tok) || prefixes.has(normTok)) {
//             if (i + 1 < tokens.length) {
//               units.push(`${tok} ${tokens[i + 1]}`);
//               i++;
//             } else {
//               units.push(tok);
//             }
//           } else {
//             units.push(tok);
//           }
//         }
//         return units.length;
//       }

//       const strictQuadFields = [
//         { el: document.getElementById("petitionerQuad"), label: "الاسم" },
//         { el: document.getElementById("fullNameQuad"), label: "الاسم الرباعي" },
//         { el: document.getElementById("motherQuad"), label: "اسم الوالدة" }
//       ];

//       for (const field of strictQuadFields) {
//         const wordCount = countArabicNameUnits(field.el.value);
//         if (wordCount < 4) {
//           field.el.style.border = "2px solid red";
//           allFilled = false;
//           alert(`من فضلك، حقل "${field.label}" يجب أن يكون رباعي (أربع كلمات على الأقل)`);
//           return false;
//         }
//       }

//       const spouseVal = spouseInput.value.trim();
//       if (!isNoValue(spouseVal)) {
//         const spouseWords = countArabicNameUnits(spouseVal);
//         if (spouseWords < 4) {
//           spouseInput.style.border = "2px solid red";
//           allFilled = false;
//           const spouseFieldName = isFemaleQuadName(fullNameInput.value) ? "اسم الزوج" : "اسم الزوجة";
//           alert(`من فضلك، حقل "${spouseFieldName}" يجب أن يكون رباعي (أربع كلمات على الأقل) أو "لا يوجد"`);
//           return false;
//         }
//       }

//       const taxVal = taxInput.value.trim();
//       if (!isNoValue(taxVal)) {
//         const digitsOnly = normalizeDigits(taxVal).replace(/\D/g, "");
//         if (digitsOnly.length !== 9) {
//           taxInput.style.border = "2px solid red";
//           allFilled = false;
//           alert('رقم البطاقة الضريبية يجب أن يكون 9 أرقام مفصولة بـ "-" (3-3-3) أو "لا يوجد"');
//           return false;
//         }
//       }

//       if (!allFilled) {
//         alert("من فضلك استكمل جميع الخانات المطلوبة قبل المتابعة.");
//         return false;
//       }
//       return true;
//     }

//     function buildStandaloneSavedHtml(bookingData) {
//       const getVal = (id) => {
//         const el = document.getElementById(id);
//         return el ? el.value : "";
//       };
//       const esc = (s) => String(s || "")
//         .replace(/&/g, "&amp;")
//         .replace(/</g, "&lt;")
//         .replace(/>/g, "&gt;")
//         .replace(/"/g, "&quot;");

//       const bookingNo = esc(bookingData.bookingNumber || getVal("ekrarBookingNo"));
//       const bookingDate = esc(bookingData.bookingDate || getVal("ekrarBookingDate"));
//       const defendantName = esc(getDefendantName());
//       const subjectText = esc(getSubjectText());
//       const wmText = `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية<br>رقم الحجز: ${bookingNo} • تاريخ الحجز: ${bookingDate}<br>${defendantName} • ${subjectText}`;
//       const watermarkHtml = Array.from({ length: 6 }, () => `<div class="wm-item">${wmText}</div>`).join("");
//       const petitioner = esc(getVal("petitionerQuad"));
//       const caseNo = esc(getVal("caseNumber")).replace(/\n/g, "<br>");
//       const amount = esc(formatAmountValue(getVal("amountInput")));
//       const fullName = esc(getVal("fullNameQuad"));
//       const address = esc(formatAddressValue(getVal("addressInput")));
//       const work = esc(getVal("workInput"));
//       const mother = esc(getVal("motherQuad"));
//       const spouse = esc(getVal("spouseQuad"));
//       const kidsVal = esc(getVal("kids"));
//       const taxRaw = getVal("taxInput");
//       const taxVal = esc(isNoValue(taxRaw) ? "لا يوجد" : taxRaw);

//       return `<!DOCTYPE html>
// <html lang="ar" dir="rtl">
// <head>
//   <meta charset="UTF-8" />
//   <title>إقرار_${bookingNo}</title>
//   <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
//   <style>
//     body { font-family: "Cairo", sans-serif; background: #f1f5f9; margin: 0; padding: 24px; color: #000; }
//     .sheet { position: relative; overflow: hidden; max-width: 780px; margin: 0 auto; background: #fff; padding: 32px 28px; border-radius: 12px; box-shadow: 0 6px 24px rgba(0,0,0,0.12); }
//     .wm-layer { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(2, 1fr); align-items: center; justify-items: center; pointer-events: none; user-select: none; opacity: 0.06; z-index: 0; }
//     .wm-item { font-size: 16px; font-weight: 800; color: #003366; transform: rotate(-24deg); white-space: normal; text-align: center; line-height: 1.5; max-width: 92%; }
//     .sheet-inner { position: relative; z-index: 1; }
//     .meta { display: flex; justify-content: space-between; gap: 16px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 14px; font-weight: 700; color: #003366; margin-bottom: 18px; }
//     h1 { text-align: center; color: #003366; margin: 0 0 18px; }
//     .row { display: flex; gap: 10px; align-items: baseline; margin: 12px 0; font-size: 16px; }
//     .lbl { font-weight: 700; min-width: 210px; }
//     .val { flex: 1; border-bottom: 1px solid #333; padding: 4px 6px; }
//     .sig { margin-top: 32px; text-align: left; font-weight: 700; font-size: 18px; }
//   </style>
// </head>
// <body>
//   <div class="sheet">
//     <div class="wm-layer">${watermarkHtml}</div>
//     <div class="sheet-inner">
//     <div class="meta">
//       <div>رقم الحجز: ${bookingNo}</div>
//       <div>تاريخ الحجز: ${bookingDate}</div>
//     </div>
//     <h1>إقــــــــــــــرار</h1>
//     <p><strong>السيد</strong> رئيس نيابة الشئون الاقتصادية بالاسكندرية</p>
//     <p style="text-align:center;">تحية طيبة وبعد...</p>
//     <div class="row"><span class="lbl">مقدمه لسيادتكم /</span><span class="val">${petitioner}</span></div>
//     <div class="row"><span class="lbl">في القضية رقم /</span><span class="val">${caseNo}</span></div>
//     <div class="row"><span class="lbl">موضوع الطلب /</span><span class="val">${amount}</span></div>
//     <div class="row"><span class="lbl">⮱ الإســم "رباعي" /</span><span class="val">${fullName}</span></div>
//     <div class="row"><span class="lbl">⮱ محل الإقامة /</span><span class="val">${address}</span></div>
//     <div class="row"><span class="lbl">⮱ العمل وعنوانه /</span><span class="val">${work}</span></div>
//     <div class="row"><span class="lbl">⮱ اسم الوالدة "رباعي" /</span><span class="val">${mother}</span></div>
//     <div class="row"><span class="lbl">${esc(getSpouseLabelText())}</span><span class="val">${spouse}</span></div>
//     <div class="row"><span class="lbl">⮱ اسم الأبناء /</span><span class="val">${kidsVal}</span></div>
//     <div class="row"><span class="lbl">⮱ رقم البطاقة الضريبية /</span><span class="val">${taxVal}</span></div>
//     <p class="sig">✍ المقر بما فيه</p>
//     </div>
//   </div>
// </body>
// </html>`;
//     }

//     document.getElementById("printBtn").innerHTML = '<i class="fa-solid fa-floppy-disk"></i> حفظ نسخة الإقرار';
//     document.getElementById("printBtn").addEventListener("click", () => {
//       if (!validateEkrarForm()) return;
//       if (isNoValue(taxInput.value)) taxInput.value = "لا يوجد";
//       const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
//       const htmlStr = buildStandaloneSavedHtml(data);
//       const blob = new Blob([htmlStr], { type: "text/html;charset=utf-8" });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `إقرار_${data.bookingNumber || "طلب"}.html`;
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//       setTimeout(() => URL.revokeObjectURL(url), 1000);
//     });

//     document.getElementById("resetFlowBtn").addEventListener("click", () => {
//       sessionStorage.removeItem(STORAGE_KEY);
//       syncEkrarStepAvailability();
//       showView("docs");
//     });


// (function attachBookingButtonFallback() {
//   const bookingForm = document.getElementById("bookingForm");
//   if (!bookingForm) return;
//   const actionBtn = bookingForm.querySelector("button[type=\"submit\"], button, [data-action=\"save-booking\"]");
//   if (actionBtn && actionBtn.dataset.boundBookingFallback !== "1") {
//     actionBtn.dataset.boundBookingFallback = "1";
//     actionBtn.addEventListener("click", (e) => {
//       if (actionBtn.type !== "submit") {
//         e.preventDefault();
//         if (typeof bookingForm.requestSubmit === "function") {
//           bookingForm.requestSubmit();
//         } else {
//           bookingForm.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
//         }
//       }
//     });
//   }
// })();



const STORAGE_KEY = "ekrar_new_booking_v1";

const views = {
  docs: document.getElementById("view-docs"),
  booking: document.getElementById("view-booking"),
  ekrar: document.getElementById("view-ekrar")
};

const msgEl = document.getElementById("bookingMsg");

function showMsg(text) {
  msgEl.textContent = text;
  msgEl.style.display = text ? "block" : "none";
}

function hasCompletedBooking() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(
      parsed &&
      parsed.bookingCompleted === true &&
      parsed.bookingNumber &&
      parsed.bookingDate
    );
  } catch (_) {
    return false;
  }
}

function showView(name) {
  if (name === "ekrar" && !hasCompletedBooking()) {
    showMsg("يجب أولاً إتمام الحجز والضغط على (حفظ والانتقال إلى الإقرار) قبل فتح الإقرار.");
    name = "booking";
  }

  Object.entries(views).forEach(([k, el]) => {
    el.classList.toggle("hidden", k !== name);
  });

  document.querySelectorAll(".step-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === name);
  });

  if (name === "ekrar") renderEkrar();
}

function getNextWorkingDate(now = new Date()) {
  const d = new Date(now);

  if (d.getHours() >= 13) {
    d.setDate(d.getDate() + 1);
  }

  while (d.getDay() !== 0 && d.getDay() !== 2) {
    d.setDate(d.getDate() + 1);
  }

  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

function getDefendantName() {
  const fullNameEl = document.getElementById("fullNameQuad");
  const fullName = fullNameEl ? fullNameEl.value.trim() : "";
  return fullName || "غير محدد";
}

function getSubjectText() {
  const el = document.getElementById("amountInput");
  const val = el ? formatAmountValue(el.value) : "";
  return val || "غير محدد";
}

function getWatermarkLabel(bookingData) {
  const data = bookingData || JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");

  const bookingNo = (
    data.bookingNumber ||
    document.getElementById("ekrarBookingNo")?.value ||
    ""
  ).trim();

  const bookingDate = (
    data.bookingDate ||
    document.getElementById("ekrarBookingDate")?.value ||
    ""
  ).trim();

  const defendantName = getDefendantName();
  const subjectText = getSubjectText();

  return `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية | رقم الحجز: ${bookingNo} | تاريخ الحجز: ${bookingDate} | ${defendantName} | ${subjectText}`;
}

function refreshWatermark() {
  const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  buildWatermark(getWatermarkLabel(data));
}

function buildWatermark(label) {
  const layer = document.getElementById("watermarkLayer");
  layer.innerHTML = "";

  for (let i = 0; i < 6; i++) {
    const div = document.createElement("div");
    div.className = "watermark-item";
    div.textContent = label;
    layer.appendChild(div);
  }
}

function renderEkrar() {
  if (!hasCompletedBooking()) {
    showMsg("يجب إتمام الحجز أولاً.");
    showView("booking");
    return;
  }

  let data;

  try {
    data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch (_) {
    showMsg("تعذر قراءة بيانات الحجز. من فضلك أعد الحجز.");
    showView("booking");
    return;
  }

  document.getElementById("ekrarBookingNo").value = data.bookingNumber || "";
  document.getElementById("ekrarBookingDate").value = data.bookingDate || "";

  refreshWatermark();
}

function syncEkrarStepAvailability() {
  const btn = document.querySelector('.step-btn[data-view="ekrar"]');

  if (!btn) return;

  const unlocked = hasCompletedBooking();

  btn.setAttribute("aria-disabled", String(!unlocked));
  btn.style.opacity = unlocked ? "1" : "0.65";
}

syncEkrarStepAvailability();
showView("docs");

document.querySelectorAll(".step-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    showMsg("");
    showView(btn.dataset.view);
    syncEkrarStepAvailability();
  });
});

document.getElementById("goNewBookingBtn").addEventListener("click", () => {
  sessionStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem("requestType");
  sessionStorage.removeItem("serviceType");
  sessionStorage.removeItem("lastBooking");

  sessionStorage.setItem("forcedRequestType", "طلب جديد");
  sessionStorage.setItem("bookingFlow", "ekrar");

  document.getElementById("nidInput").value = "";
  document.getElementById("phoneInput").value = "";

  showMsg("");
  showView("booking");
});


// ======================================
// تسجيل الحجز من خلال API السيرفر
// ======================================

document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nid = document.getElementById("nidInput").value.trim();
  const phone = document.getElementById("phoneInput").value.trim();

  const submitBtn = e.target.querySelector('button[type="submit"]');

 const isNationalId = /^\d{14}$/.test(nid);
const isPassport = /^[A-Z0-9]+$/i.test(nid) && /[A-Z]/i.test(nid);

if (!isNationalId && !isPassport) {
  showMsg("برجاء إدخال رقم قومي صحيح أو رقم جواز سفر صحيح.");
  return;
}

  if (!/^01[0125]\d{8}$/.test(phone)) {
    showMsg("أدخل رقم هاتف مصري صحيحاً مكوناً من 11 رقماً.");
    return;
  }

  try {
    if (submitBtn) submitBtn.disabled = true;

    showMsg("جاري تسجيل الحجز...");

    const response = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nationalId: nid,
        phoneNumber: phone,
        requestType: "طلب جديد"
      })
    });

    let result;

    try {
      result = await response.json();
    } catch (_) {
      throw new Error("تعذر قراءة رد السيرفر. حاول مرة أخرى.");
    }

    if (!response.ok || !result || result.ok !== true) {
      throw new Error(
        (result && (result.message || result.error)) ||
        "لم يتم تسجيل الحجز. حاول مرة أخرى."
      );
    }

    const bookingNumber = result.queueNumber;
    const bookingDate = result.date || result.bookingDate;

    if (
      bookingNumber === undefined ||
      bookingNumber === null ||
      !bookingDate
    ) {
      throw new Error(
        "تم استلام رد غير مكتمل من السيرفر؛ لم يتم فتح الإقرار."
      );
    }

    const booking = {
      type: "طلب جديد",
      nationalId: result.nationalId || nid,
      phone: result.phoneNumber || phone,
      bookingCompleted: true,
      bookingNumber: String(bookingNumber),
      bookingDate: String(bookingDate),
      dayName: result.dayName || ""
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(booking));

    syncEkrarStepAvailability();
    showMsg("");
    showView("ekrar");

  } catch (err) {
    showMsg(err.message || "حدث خطأ أثناء تسجيل الحجز.");

  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});


// ======================================
// بقية وظائف الإقرار
// ======================================

const caseNumber = document.getElementById("caseNumber");

caseNumber.addEventListener("input", function () {
  this.style.height = "auto";
  this.style.height = this.scrollHeight + "px";
});

function normalizeArabicText(val) {
  return val
    .replace(/[أإآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

function isNoValue(val) {
  const n = normalizeArabicText(val);
  return n === "لا يوجد" || n === "لايوجد";
}

const taxInput = document.getElementById("taxInput");

taxInput.addEventListener("input", (e) => {
  const raw = e.target.value;
  const normalized = normalizeArabicText(raw);

  if (
    normalized === "لا" ||
    normalized === "لا ي" ||
    normalized === "لا يو" ||
    normalized === "لا يوج" ||
    normalized === "لا يوجد" ||
    isNoValue(raw)
  ) {
    if (isNoValue(raw)) e.target.value = "لا يوجد";
    return;
  }

  const digitsOnly = normalizeDigits(raw).replace(/\D/g, "");

  if (!digitsOnly) {
    e.target.value = raw;
    return;
  }

  const val = digitsOnly.slice(0, 9);

  let formatted = "";

  for (let i = 0; i < val.length; i++) {
    if (i > 0 && i % 3 === 0) formatted += "-";
    formatted += val[i];
  }

  e.target.value = formatted;
});

taxInput.addEventListener("blur", () => {
  if (isNoValue(taxInput.value)) {
    taxInput.value = "لا يوجد";
  }
});

const spouseInput = document.getElementById("spouseQuad");
const spouseLbl = document.getElementById("spouseLbl");
const fullNameInput = document.getElementById("fullNameQuad");

const FEMALE_FIRST_NAMES = new Set([
  "فاطمه", "عائشه", "زينب", "مريم", "ساره", "نورهان", "اية", "ايه", "اسماء", "اميره",
  "ايمان", "هبه", "دعاء", "شيماء", "رانيا", "سمر", "منه", "منى", "نهى", "ندى", "ياسمين",
  "دينا", "رشا", "مروه", "سلمى", "هدى", "هناء", "عبير", "نجلاء", "سحر", "غاده", "وفاء",
  "اماني", "الهام", "سوسن", "سميره", "كريمه", "نعمه", "عزه", "ماجده", "جيهان", "حنان",
  "نوال", "جميله", "صباح", "ليلى", "لبنى", "شيرين", "رحاب", "امل", "سناء", "ابتسام",
  "نادية", "ناديه", "ميرفت", "فايزه", "سهير", "كاميليا", "روان", "ملك", "جنى", "حبيبه",
  "رقيه", "خديجه", "هاجر", "صفاء", "ايناس", "مي", "مى", "يارا", "لمياء", "علا", "عليا"
]);

function isFemaleQuadName(val) {
  const normalized = normalizeArabicText(val || "");
  const parts = normalized.split(/\s+/).filter(Boolean);

  if (parts.length < 4) return false;

  const first = parts[0];

  if (FEMALE_FIRST_NAMES.has(first)) return true;

  if (
    first.endsWith("ه") &&
    !["حمزه", "اسامه", "معاويه", "عكرمه", "طلحه", "حذيفه", "عطيه", "علاء"].includes(first)
  ) {
    return true;
  }

  return false;
}

function getSpouseLabelText() {
  return isFemaleQuadName(fullNameInput.value)
    ? '⮱ اسم الزوج "رباعي" /'
    : '⮱ اسم الزوجة "رباعي" /';
}

function syncSpouseLabel() {
  if (!spouseLbl) return;

  const nextLbl = getSpouseLabelText();
  spouseLbl.textContent = nextLbl;

  if (spouseInput) {
    spouseInput.placeholder = isFemaleQuadName(fullNameInput.value)
      ? "اسم الزوج الرباعي أو لا يوجد"
      : "الاسم الرباعي أو لا يوجد";
  }
}

fullNameInput.addEventListener("input", () => {
  syncSpouseLabel();
  refreshWatermark();
});

fullNameInput.addEventListener("blur", () => {
  syncSpouseLabel();
  refreshWatermark();
});

const kids = document.getElementById("kids");
let kidsAutoFilledFromSpouse = false;

function syncKidsWithSpouse() {
  if (isNoValue(spouseInput.value)) {
    spouseInput.value = "لا يوجد";
    kids.value = "لا يوجد";
    kidsAutoFilledFromSpouse = true;

  } else if (kidsAutoFilledFromSpouse && isNoValue(kids.value)) {
    kids.value = "";
    kidsAutoFilledFromSpouse = false;
  }
}

spouseInput.addEventListener("input", syncKidsWithSpouse);
spouseInput.addEventListener("blur", syncKidsWithSpouse);

kids.addEventListener("input", function () {
  if (!isNoValue(this.value)) {
    kidsAutoFilledFromSpouse = false;
  }

  if (this.value.endsWith(" ")) {
    this.value = this.value.slice(0, -1) + " - ";
  }

  if (this.value.endsWith(" -")) {
    this.value = this.value.slice(0, -2);
  }
});

function normalizeDigits(val) {
  return val.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
}

function formatAmountValue(val) {
  return normalizeDigits(val || "").trim().replace(/\s+/g, " ");
}

const amountInput = document.getElementById("amountInput");

amountInput.addEventListener("input", refreshWatermark);
amountInput.addEventListener("blur", refreshWatermark);

const addressInput = document.getElementById("addressInput");
const addressHint = document.getElementById("addressHint");

function parseAddressParts(val) {
  const clean = (val || "").replace(/[،,/\|]+/g, "-").trim();

  if (!clean) return [];

  const dashParts = clean.split("-").map(s => s.trim()).filter(Boolean);

  if (dashParts.length >= 3) return dashParts;

  return clean.split(/\s+/).filter(Boolean);
}

function isValidAddressFormat(val) {
  return parseAddressParts(val).length >= 3;
}

function formatAddressValue(val) {
  const clean = (val || "").replace(/[،,/\|]+/g, "-").trim();

  if (!clean) return "";

  if (clean.includes("-")) {
    return clean
      .split("-")
      .map(s => s.trim())
      .filter(Boolean)
      .join(" - ");
  }

  const words = clean.split(/\s+/).filter(Boolean);

  if (words.length >= 3) {
    return `${words[0]} - ${words[1]} - ${words.slice(2).join(" ")}`;
  }

  return clean;
}

addressInput.addEventListener("input", () => {
  const v = addressInput.value.trim();
  addressHint.classList.toggle("show", Boolean(v) && !isValidAddressFormat(v));
});

addressInput.addEventListener("blur", () => {
  if (addressInput.value.trim()) {
    addressInput.value = formatAddressValue(addressInput.value);
  }
});

const workInput = document.getElementById("workInput");
const workHint = document.getElementById("workHint");

function hasWorkAndAddress(val) {
  const parts = val.trim().split(/\s+/).filter(Boolean);
  return parts.length >= 2;
}

workInput.addEventListener("input", () => {
  const v = workInput.value.trim();
  workHint.classList.toggle("show", Boolean(v) && !hasWorkAndAddress(v));
});

function validateEkrarForm() {
  const formControls = document.querySelectorAll(
    "#content input:not([readonly]), #content textarea"
  );

  let allFilled = true;

  formControls.forEach(el => {
    el.style.border = "";
    el.style.borderBottom = "1.5px solid #444";
  });

  addressHint.classList.remove("show");
  workHint.classList.remove("show");

  formControls.forEach(el => {
    if (el.value.trim() === "") {
      el.style.border = "2px solid red";
      allFilled = false;
    }
  });

  if (!isValidAddressFormat(addressInput.value)) {
    addressInput.style.border = "2px solid red";
    addressHint.classList.add("show");
    allFilled = false;

    alert("يجب كتابة محل الإقامة بصيغة: المنطقة - القسم - المحافظة");
    return false;
  }

  addressInput.value = formatAddressValue(addressInput.value);

  if (!hasWorkAndAddress(workInput.value)) {
    workInput.style.border = "2px solid red";
    workHint.classList.add("show");
    allFilled = false;

    alert("يجب كتابة العمل ثم العنوان");
    return false;
  }

  const amountRaw = amountInput.value.trim();

  if (amountRaw) {
    amountInput.value = formatAmountValue(amountRaw);
  }

  syncKidsWithSpouse();

  function countArabicNameUnits(val) {
    const tokens = (val || "")
      .replace(/[،,/\|]+/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const prefixes = new Set(["عبد", "ابو", "أبو", "أبا", "ابا", "أبي", "ابي"]);
    const units = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const normTok = normalizeArabicText(tok);

      if (prefixes.has(tok) || prefixes.has(normTok)) {
        if (i + 1 < tokens.length) {
          units.push(`${tok} ${tokens[i + 1]}`);
          i++;
        } else {
          units.push(tok);
        }

      } else {
        units.push(tok);
      }
    }

    return units.length;
  }

  const strictQuadFields = [
    { el: document.getElementById("petitionerQuad"), label: "الاسم" },
    { el: document.getElementById("fullNameQuad"), label: "الاسم الرباعي" },
    { el: document.getElementById("motherQuad"), label: "اسم الوالدة" }
  ];

  for (const field of strictQuadFields) {
    const wordCount = countArabicNameUnits(field.el.value);

    if (wordCount < 4) {
      field.el.style.border = "2px solid red";
      allFilled = false;

      alert(`من فضلك، حقل "${field.label}" يجب أن يكون رباعي (أربع كلمات على الأقل)`);
      return false;
    }
  }

  const spouseVal = spouseInput.value.trim();

  if (!isNoValue(spouseVal)) {
    const spouseWords = countArabicNameUnits(spouseVal);

    if (spouseWords < 4) {
      spouseInput.style.border = "2px solid red";
      allFilled = false;

      const spouseFieldName = isFemaleQuadName(fullNameInput.value)
        ? "اسم الزوج"
        : "اسم الزوجة";

      alert(
        `من فضلك، حقل "${spouseFieldName}" يجب أن يكون رباعي (أربع كلمات على الأقل) أو "لا يوجد"`
      );

      return false;
    }
  }

  const taxVal = taxInput.value.trim();

  if (!isNoValue(taxVal)) {
    const digitsOnly = normalizeDigits(taxVal).replace(/\D/g, "");

    if (digitsOnly.length !== 9) {
      taxInput.style.border = "2px solid red";
      allFilled = false;

      alert('رقم البطاقة الضريبية يجب أن يكون 9 أرقام مفصولة بـ "-" (3-3-3) أو "لا يوجد"');
      return false;
    }
  }

  if (!allFilled) {
    alert("من فضلك استكمل جميع الخانات المطلوبة قبل المتابعة.");
    return false;
  }

  return true;
}


// ======================================
// إنشاء نسخة الإقرار المستقلة
// ======================================

function buildStandaloneSavedHtml(bookingData) {
  const getVal = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : "";
  };

  const esc = (s) => String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const bookingNo = esc(bookingData.bookingNumber || getVal("ekrarBookingNo"));
  const bookingDate = esc(bookingData.bookingDate || getVal("ekrarBookingDate"));

  const defendantName = esc(getDefendantName());
  const subjectText = esc(getSubjectText());

  const wmText = `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية<br>رقم الحجز: ${bookingNo} • تاريخ الحجز: ${bookingDate}<br>${defendantName} • ${subjectText}`;

  const watermarkHtml = Array.from(
    { length: 6 },
    () => `<div class="wm-item">${wmText}</div>`
  ).join("");

  const petitioner = esc(getVal("petitionerQuad"));
  const caseNo = esc(getVal("caseNumber")).replace(/\n/g, "<br>");
  const amount = esc(formatAmountValue(getVal("amountInput")));
  const fullName = esc(getVal("fullNameQuad"));
  const address = esc(formatAddressValue(getVal("addressInput")));
  const work = esc(getVal("workInput"));
  const mother = esc(getVal("motherQuad"));
  const spouse = esc(getVal("spouseQuad"));
  const kidsVal = esc(getVal("kids"));

  const taxRaw = getVal("taxInput");
  const taxVal = esc(isNoValue(taxRaw) ? "لا يوجد" : taxRaw);

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>إقرار_${bookingNo}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    body { font-family: "Cairo", sans-serif; background: #f1f5f9; margin: 0; padding: 24px; color: #000; }
    .sheet { position: relative; overflow: hidden; max-width: 780px; margin: 0 auto; background: #fff; padding: 32px 28px; border-radius: 12px; box-shadow: 0 6px 24px rgba(0,0,0,0.12); }
    .wm-layer { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(2, 1fr); align-items: center; justify-items: center; pointer-events: none; user-select: none; opacity: 0.06; z-index: 0; }
    .wm-item { font-size: 16px; font-weight: 800; color: #003366; transform: rotate(-24deg); white-space: normal; text-align: center; line-height: 1.5; max-width: 92%; }
    .sheet-inner { position: relative; z-index: 1; }
    .meta { display: flex; justify-content: space-between; gap: 16px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 14px; font-weight: 700; color: #003366; margin-bottom: 18px; }
    h1 { text-align: center; color: #003366; margin: 0 0 18px; }
    .row { display: flex; gap: 10px; align-items: baseline; margin: 12px 0; font-size: 16px; }
    .lbl { font-weight: 700; min-width: 210px; }
    .val { flex: 1; border-bottom: 1px solid #333; padding: 4px 6px; }
    .sig { margin-top: 32px; text-align: left; font-weight: 700; font-size: 18px; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="wm-layer">${watermarkHtml}</div>
    <div class="sheet-inner">
    <div class="meta">
      <div>رقم الحجز: ${bookingNo}</div>
      <div>تاريخ الحجز: ${bookingDate}</div>
    </div>
    <h1>إقــــــــــــــرار</h1>
    <p><strong>السيد</strong> رئيس نيابة الشئون الاقتصادية بالاسكندرية</p>
    <p style="text-align:center;">تحية طيبة وبعد...</p>
    <div class="row"><span class="lbl">مقدمه لسيادتكم /</span><span class="val">${petitioner}</span></div>
    <div class="row"><span class="lbl">في القضية رقم /</span><span class="val">${caseNo}</span></div>
    <div class="row"><span class="lbl">موضوع الطلب /</span><span class="val">${amount}</span></div>
    <div class="row"><span class="lbl">⮱ الإســم "رباعي" /</span><span class="val">${fullName}</span></div>
    <div class="row"><span class="lbl">⮱ محل الإقامة /</span><span class="val">${address}</span></div>
    <div class="row"><span class="lbl">⮱ العمل وعنوانه /</span><span class="val">${work}</span></div>
    <div class="row"><span class="lbl">⮱ اسم الوالدة "رباعي" /</span><span class="val">${mother}</span></div>
    <div class="row"><span class="lbl">${esc(getSpouseLabelText())}</span><span class="val">${spouse}</span></div>
    <div class="row"><span class="lbl">⮱ اسم الأبناء /</span><span class="val">${kidsVal}</span></div>
    <div class="row"><span class="lbl">⮱ رقم البطاقة الضريبية /</span><span class="val">${taxVal}</span></div>
    <p class="sig">✍ المقر بما فيه</p>
    </div>
  </div>
</body>
</html>`;
}


// ======================================
// حفظ نسخة الإقرار
// ======================================

document.getElementById("printBtn").innerHTML =
  '<i class="fa-solid fa-floppy-disk"></i> حفظ نسخة الإقرار';

document.getElementById("printBtn").addEventListener("click", () => {
  if (!validateEkrarForm()) return;

  if (isNoValue(taxInput.value)) {
    taxInput.value = "لا يوجد";
  }

  const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  const htmlStr = buildStandaloneSavedHtml(data);

  const blob = new Blob([htmlStr], {
    type: "text/html;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `إقرار_${data.bookingNumber || "طلب"}.html`;

  document.body.appendChild(a);
  a.click();
  a.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
});


// ======================================
// إعادة ضبط خطوات الصفحة
// ======================================

document.getElementById("resetFlowBtn").addEventListener("click", () => {
  sessionStorage.removeItem(STORAGE_KEY);
  syncEkrarStepAvailability();
  showView("docs");
});


// ======================================
// التأكد من عمل زر الحجز
// ======================================

(function attachBookingButtonFallback() {
  const bookingForm = document.getElementById("bookingForm");

  if (!bookingForm) return;

  const actionBtn = bookingForm.querySelector(
    'button[type="submit"], button, [data-action="save-booking"]'
  );

  if (
    actionBtn &&
    actionBtn.dataset.boundBookingFallback !== "1"
  ) {
    actionBtn.dataset.boundBookingFallback = "1";

    actionBtn.addEventListener("click", (e) => {
      if (actionBtn.type !== "submit") {
        e.preventDefault();

        if (typeof bookingForm.requestSubmit === "function") {
          bookingForm.requestSubmit();
        } else {
          bookingForm.dispatchEvent(
            new Event("submit", {
              cancelable: true,
              bubbles: true
            })
          );
        }
      }
    });
  }
})();
