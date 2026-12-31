// /* =========================================
//    1) العناصر الأساسية
// ========================================= */

// const nid = document.getElementById("nid");
// const colO = document.getElementById("colO");
// const mPhone = document.getElementById("mPhone");
// const agentPhone = document.getElementById("agentPhone");
// const reqType = document.getElementById("reqType");
// const srvType = document.getElementById("srvType");
// const phone = document.getElementById("phone");

// /* =========================================
//    2) تحويل الأرقام
// ========================================= */

// const toLatinDigits = (v = "") =>
//   String(v).replace(/[٠-٩]/g, d =>
//     String("٠١٢٣٤٥٦٧٨٩".indexOf(d))
//   );

// const toArabicDigits = (v = "") =>
//   String(v).replace(/[0-9]/g, d =>
//     "٠١٢٣٤٥٦٧٨٩"[Number(d)]
//   );

// /* =========================================
//    3) استقبال بيانات صفحة الاستفسار
// ========================================= */

// const params = new URLSearchParams(window.location.search);

// const applicantData = {
//   nationalId: params.get("nationalId") || params.get("id") || "",
//   inspectionNumber: params.get("mix") || params.get("number") || "",
//   selfName: params.get("selfName") || params.get("applicant") || "",
//   caseNumber: params.get("caseNumber") || ""
// };

// // تعبئة بيانات الخطوة الأولى
// nid.value = toArabicDigits(applicantData.nationalId);
// colO.value = toArabicDigits(applicantData.inspectionNumber);
// reqType.value = "طلب سابق";
// srvType.value = "طلب مميكن";

// /* =========================================
//    4) منع تعديل البيانات القادمة من الاستفسار
// ========================================= */

// [nid, colO, reqType, srvType, mPhone, agentPhone].forEach(el => {
//   if (!el) return;

//   ["keydown", "paste", "cut", "drop", "beforeinput"].forEach(ev => {
//     el.addEventListener(ev, e => e.preventDefault());
//   });
// });

// // رقم الموبايل
// phone.addEventListener("input", () => {
//   const digits = toLatinDigits(phone.value)
//     .replace(/\D/g, "")
//     .slice(0, 11);

//   phone.value = toArabicDigits(digits);
// });

// /* =========================================
//    5) العلامة المائية
// ========================================= */

// function updatePreviewWatermark() {
//   const mixVal =
//     document.getElementById("mMix")?.value ||
//     colO?.value ||
//     "-";

//   const nidVal =
//     document.getElementById("mNid")?.value ||
//     nid?.value ||
//     "-";

//   const nameVal = applicantData.selfName || "-";

//   const l2 = document.getElementById("wmLine2");
//   const l3 = document.getElementById("wmLine3");

//   if (l2) {
//     l2.textContent = `رقم الفحص: ${mixVal} | الرقم القومي: ${nidVal}`;
//   }

//   if (l3) {
//     l3.textContent = `الاسم: ${nameVal}`;
//   }

//   const layer = document.getElementById("watermarkLayerPreview");

//   if (!layer) return;

//   const text = `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية
// رقم الفحص: ${mixVal} | الرقم القومي: ${nidVal}
// الاسم: ${nameVal}`;

//   layer.innerHTML = Array.from(
//     { length: 4 },
//     () => `<div class="watermark-item">${text}</div>`
//   ).join("");
// }

// /* =========================================
//    6) بيانات المحامي
// ========================================= */

// ["pRegNum", "pAgentId", "pPowerNum", "pPowerYear"].forEach(id => {
//   const el = document.getElementById(id);

//   if (!el) return;

//   el.addEventListener("input", () => {
//     const digits = toLatinDigits(el.value).replace(/\D/g, "");
//     el.value = toArabicDigits(digits);
//   });
// });

// const pPowerLetterEl = document.getElementById("pPowerLetter");

// if (pPowerLetterEl) {
//   const cleanLetter = (v = "") =>
//     toLatinDigits(v)
//       .replace(/[0-9]/g, "")
//       .replace(/[^ء-ي\s]/g, "");

//   ["input", "paste"].forEach(ev => {
//     pPowerLetterEl.addEventListener(ev, () => {
//       setTimeout(() => {
//         pPowerLetterEl.value = cleanLetter(pPowerLetterEl.value);
//       }, 0);
//     });
//   });

//   pPowerLetterEl.addEventListener("keydown", e => {
//     if (e.key && /^[0-9٠-٩]$/.test(e.key)) {
//       e.preventDefault();
//     }
//   });
// }

// updatePreviewWatermark();

// /* =========================================
//    7) تحديد الحد الأقصى للأرقام
// ========================================= */

// function enforceMax99(el) {
//   if (!el) return;

//   el.addEventListener("input", () => {
//     let v = el.value
//       .replace(/[٠-٩]/g, d =>
//         "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]
//       )
//       .replace(/\D/g, "");

//     if (v.length > 2) {
//       v = v.slice(0, 2);
//     }

//     el.value = v;
//   });
// }

// document.querySelectorAll("[data-max99]").forEach(enforceMax99);

// /* =========================================
//    8) مؤشر الخطوات
// ========================================= */

// let step1Completed = false;

// function syncStepperUI(activeTab) {
//   const tab1 = document.getElementById("tab1");
//   const tab2 = document.getElementById("tab2");

//   const step1El = document.getElementById("sideStep1");
//   const step2El = document.getElementById("sideStep2");

//   const icon1 = document.getElementById("icon1");
//   const icon2 = document.getElementById("icon2");

//   const label1 = document.getElementById("label1");
//   const label2 = document.getElementById("label2");

//   tab2.disabled = !step1Completed;
//   tab2.setAttribute("aria-disabled", String(!step1Completed));

//   step1El.classList.toggle("active", activeTab === "s1");
//   step1El.classList.toggle("done", step1Completed);
//   step1El.classList.toggle("waiting", !step1Completed);

//   step2El.classList.toggle("active", activeTab === "s2");
//   step2El.classList.toggle("locked", !step1Completed);
//   step2El.classList.toggle(
//     "waiting",
//     step1Completed && activeTab === "s2"
//   );

//   if (step1Completed) {
//     tab1.textContent = "✓";
//     icon1.textContent = "✓";
//     label1.textContent = "حجز ميعاد تقديم • مكتملة";
//   } else {
//     tab1.textContent = "١";
//     icon1.textContent = "⏳";
//     label1.textContent = "حجز ميعاد تقديم • جاري الانتظار";
//   }

//   const conn = document.getElementById("stepConnector");

//   if (conn) {
//     conn.classList.toggle("done", step1Completed);
//     conn.classList.toggle("active-flow", !step1Completed);
//   }

//   if (!step1Completed) {
//     icon2.textContent = "•";
//     label2.textContent = "طلب استرداد مبلغ مالي";
//   } else {
//     icon2.textContent = "⏳";
//     label2.textContent =
//       "طلب استرداد مبلغ مالي • جاري الانتظار";
//   }
// }

// function showTab(t) {
//   if (t === "s2" && !step1Completed) {
//     const err = document.getElementById("err");

//     if (err) {
//       err.textContent =
//         "يجب إتمام الخطوة ١ أولاً وإدخال رقم موبايل صحيح للانتقال إلى الخطوة ٢.";
//     }

//     syncStepperUI("s1");
//     return;
//   }

//   document.getElementById("s1").classList.toggle("active", t === "s1");
//   document.getElementById("s2").classList.toggle("active", t === "s2");

//   syncStepperUI(t);
// }

// // الاحتفاظ بوظيفة تعبئة رقم تجريبي إن كانت مستخدمة في المعاينة
// function fillSample() {
//   phone.value = toArabicDigits("01012345678");
//   document.getElementById("err").textContent = "";
// }

// /* =========================================
//    9) الحجز الفعلي عن طريق API
// ========================================= */

// document.getElementById("f1").addEventListener("submit", async e => {
//   e.preventDefault();

//   const p = toLatinDigits(phone.value).trim();
//   const err = document.getElementById("err");
//   const submitBtn = document.querySelector(
//     '#f1 button[type="submit"]'
//   );

//   if (!/^01[0125]\d{8}$/.test(p)) {
//     err.textContent = "أدخل رقم موبايل مصري صحيحاً من 11 رقماً.";
//     return;
//   }

//   const nationalId = toLatinDigits(
//     applicantData.nationalId
//   ).trim();

//   if (!/^\d{14}$/.test(nationalId)) {
//     err.textContent =
//       "بيانات الرقم القومي غير موجودة أو غير صحيحة. ارجعي لصفحة الاستفسار.";
//     return;
//   }

//   if (!applicantData.inspectionNumber) {
//     err.textContent =
//       "رقم الفحص غير موجود. ارجعي لصفحة الاستفسار.";
//     return;
//   }

//   err.textContent = "";

//   submitBtn.disabled = true;
//   submitBtn.textContent = "جارٍ تسجيل الحجز...";

//   try {
//     const response = await fetch("/api/reservations", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         nationalId: nationalId,
//         phoneNumber: p,
//         requestType: "طلب سابق",
//         serviceType: "طلب مميكن"
//       })
//     });

//     const data = await response.json();

//     if (!response.ok || !data.ok || !data.queueNumber) {
//       throw new Error(
//         data.message ||
//         data.error ||
//         "تعذر تسجيل الحجز."
//       );
//     }

//     // رقم الحجز الحقيقي من السيرفر
//     const bookingNumber = data.queueNumber;

//     // تاريخ الحجز الحقيقي من السيرفر
//     const bookingDate = data.date;

//     // رقم الفحص
//     const actualInspectionNumber =
//       data.inspectionNumber || applicantData.inspectionNumber;

//     // الاسم والبيانات في النموذج
//     const selfNameField =
//       document.querySelector("#selfBox textarea");

//     const agentNameField =
//       document.querySelector("#agentBox textarea");

//     if (selfNameField) {
//       selfNameField.value = applicantData.selfName;
//     }

//     if (agentNameField) {
//       agentNameField.value = applicantData.selfName;
//     }

//     // بيانات الحجز
//     document.getElementById("bNum").value =
//       toArabicDigits(String(bookingNumber));

//     document.getElementById("bDate").value =
//       toArabicDigits(String(bookingDate || ""));

//     document.getElementById("reqNum").value = "";

//     document.getElementById("mMix").value =
//       toArabicDigits(String(actualInspectionNumber));

//     document.getElementById("mCaseNum").value =
//       toArabicDigits(applicantData.caseNumber);

//     document.getElementById("mNid").value =
//       toArabicDigits(nationalId);

//     document.getElementById("agentClientNid").value =
//       toArabicDigits(nationalId);

//     document.getElementById("mPhone").value =
//       toArabicDigits(p);

//     document.getElementById("agentPhone").value =
//       toArabicDigits(p);

//     // حفظ بيانات الحجز الفعلية
//     const reservation = {
//       nationalId: nationalId,
//       phone: p,
//       inspectionNumber: actualInspectionNumber,
//       bookingNumber: bookingNumber,
//       bookingDate: bookingDate,
//       dayName: data.dayName,
//       requestType: data.requestType,
//       serviceType: data.serviceType,
//       selfName: applicantData.selfName,
//       caseNumber: applicantData.caseNumber
//     };

//     sessionStorage.setItem(
//       "mimken_reservation_v1",
//       JSON.stringify(reservation)
//     );

//     localStorage.setItem(
//       "mimken_reservation_v1",
//       JSON.stringify(reservation)
//     );

//     // إتمام الخطوة الأولى بعد نجاح الحجز فقط
//     step1Completed = true;

//     updatePreviewWatermark();

//     showTab("s2");

//   } catch (error) {
//     err.textContent =
//       error.message || "حدث خطأ أثناء تسجيل الحجز.";

//   } finally {
//     submitBtn.disabled = false;
//     submitBtn.textContent =
//       "تأكيد الحجز والانتقال للطلب";
//   }
// });

// /* =========================================
//    10) اختيار صفة مقدم الطلب
// ========================================= */

// document.getElementById("appType").addEventListener("change", function () {
//   const currentPhone = phone.value.trim();

//   if (currentPhone) {
//     mPhone.value = toArabicDigits(currentPhone);
//     agentPhone.value = toArabicDigits(currentPhone);
//   }

//   document.getElementById("selfBox").classList.toggle(
//     "hidden",
//     this.value !== "self"
//   );

//   document.getElementById("agentBox").classList.toggle(
//     "hidden",
//     this.value !== "agent"
//   );

//   document.getElementById("agentTop").classList.toggle(
//     "hidden",
//     this.value !== "agent"
//   );
// });

// /* =========================================
//    11) ضبط ارتفاع النصوص
// ========================================= */

// function autoResizeTextarea(el) {
//   if (!el) return;

//   el.style.height = "auto";
//   el.style.height = Math.max(el.scrollHeight, 38) + "px";
// }

// function autoResizeAllTextareas(root = document) {
//   root.querySelectorAll("textarea").forEach(autoResizeTextarea);
// }

// document.querySelectorAll("#s2 textarea").forEach(t => {
//   t.addEventListener("input", () => autoResizeTextarea(t));
// });

// const origShowTab = showTab;

// showTab = function (t) {
//   origShowTab(t);

//   if (t === "s2") {
//     requestAnimationFrame(() =>
//       autoResizeAllTextareas(document.getElementById("s2"))
//     );
//   }
// };

// document.getElementById("appType").addEventListener("change", () => {
//   requestAnimationFrame(() =>
//     autoResizeAllTextareas(document.getElementById("s2"))
//   );
// });

// /* =========================================
//    12) التحقق من بيانات المحامي
// ========================================= */

// function validatePreviewAgent() {
//   const appType = document.getElementById("appType")?.value;

//   if (!appType) {
//     alert("اختر صفة مقدم الطلب");
//     return false;
//   }

//   if (appType === "agent") {
//     const agentName = (
//       document.getElementById("pAgentName")?.value || ""
//     ).trim();

//     const regNum = (
//       document.getElementById("pRegNum")?.value || ""
//     ).trim();

//     const regType =
//       document.getElementById("pRegType")?.value || "";

//     const agentId = (
//       document.getElementById("pAgentId")?.value || ""
//     ).trim();

//     const agency = (
//       document.getElementById("pAgency")?.value || ""
//     ).trim();

//     const powerNum = (
//       document.getElementById("pPowerNum")?.value || ""
//     ).trim();

//     const powerLetter = (
//       document.getElementById("pPowerLetter")?.value || ""
//     ).trim();

//     const powerYear = (
//       document.getElementById("pPowerYear")?.value || ""
//     ).trim();

//     if (agentName.split(/\s+/).filter(Boolean).length < 4) {
//       alert("اسم المحامي يجب أن يكون رباعى");
//       return false;
//     }

//     if (!/^[0-9٠-٩]+$/.test(regNum)) {
//       alert("رقم القيد يجب أن يكون أرقام فقط");
//       return false;
//     }

//     if (!regType) {
//       alert("اختر نوع القيد");
//       return false;
//     }

//     if (!/^[0-9٠-٩]{14}$/.test(agentId)) {
//       alert("الرقم القومي للمحامي يجب أن يحتوي على 14 رقم");
//       return false;
//     }

//     if (!agency) {
//       alert("ادخل جهة إصدار التوكيل");
//       return false;
//     }

//     if (!/^[0-9٠-٩]+$/.test(powerNum)) {
//       alert("رقم التوكيل يجب أن يكون أرقام فقط");
//       return false;
//     }

//     if (
//       !powerLetter ||
//       /[0-9٠-٩]/.test(powerLetter) ||
//       !/^[ء-ي\s]+$/.test(powerLetter)
//     ) {
//       alert("حرف التوكيل يجب أن يكون حروف عربية فقط ولا يقبل أرقام");
//       return false;
//     }

//     if (!/^[0-9٠-٩]{4}$/.test(powerYear)) {
//       alert("سنة التوكيل يجب أن تكون 4 أرقام");
//       return false;
//     }
//   }

//   return true;
// }

// /* =========================================
//    13) حفظ PDF والطباعة
// ========================================= */

// function downloadPreviewPdf() {
//   if (!validatePreviewAgent()) return;

//   updatePreviewWatermark();

//   const s1 = document.getElementById("s1");
//   const s2 = document.getElementById("s2");

//   const prevS1 = s1 ? s1.className : "";
//   const prevS2 = s2 ? s2.className : "";

//   if (s1) s1.classList.remove("active");
//   if (s2) s2.classList.add("active");

//   document.body.classList.add("pdf-mode");

//   const restore = () => {
//     document.body.classList.remove("pdf-mode");

//     if (s1) s1.className = prevS1;
//     if (s2) s2.className = prevS2;
//   };

//   window.addEventListener("afterprint", restore, {
//     once: true
//   });

//   window.print();

//   setTimeout(restore, 1200);
// }

// /* =========================================
//    14) تحريك مؤشر الخطوات
// ========================================= */

// (function enableStepperDrag() {
//   const stepper = document.querySelector(".side-stepper");

//   if (!stepper) return;

//   const STORAGE_KEY = "momikn_stepper_pos_v1";

//   let isDragging = false;
//   let moved = false;

//   let startX = 0;
//   let startY = 0;

//   let originLeft = 14;
//   let originTop = window.innerHeight / 2;

//   function clampPosition(left, top) {
//     const rect = stepper.getBoundingClientRect();
//     const pad = 8;

//     const maxLeft = Math.max(
//       pad,
//       window.innerWidth - rect.width - pad
//     );

//     const maxTop = Math.max(
//       pad + rect.height / 2,
//       window.innerHeight - rect.height / 2 - pad
//     );

//     return {
//       left: Math.min(Math.max(pad, left), maxLeft),
//       top: Math.min(
//         Math.max(pad + rect.height / 2, top),
//         maxTop
//       )
//     };
//   }

//   try {
//     const saved = JSON.parse(
//       localStorage.getItem(STORAGE_KEY) || "null"
//     );

//     if (
//       saved &&
//       typeof saved.left === "number" &&
//       typeof saved.top === "number"
//     ) {
//       const pos = clampPosition(saved.left, saved.top);

//       stepper.style.left = pos.left + "px";
//       stepper.style.top = pos.top + "px";
//       stepper.style.transform = "translateY(-50%)";
//     }
//   } catch (_) {}

//   stepper.addEventListener("pointerdown", e => {
//     if (e.button !== 0 && e.pointerType === "mouse") return;

//     const rect = stepper.getBoundingClientRect();

//     isDragging = true;
//     moved = false;

//     startX = e.clientX;
//     startY = e.clientY;

//     originLeft = rect.left;
//     originTop = rect.top + rect.height / 2;

//     stepper.classList.add("dragging");
//     stepper.setPointerCapture(e.pointerId);
//   });

//   stepper.addEventListener("pointermove", e => {
//     if (!isDragging) return;

//     const dx = e.clientX - startX;
//     const dy = e.clientY - startY;

//     if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
//       moved = true;
//     }

//     const pos = clampPosition(
//       originLeft + dx,
//       originTop + dy
//     );

//     stepper.style.left = pos.left + "px";
//     stepper.style.top = pos.top + "px";
//     stepper.style.transform = "translateY(-50%)";
//   });

//   function finishDrag(e) {
//     if (!isDragging) return;

//     isDragging = false;
//     stepper.classList.remove("dragging");

//     if (
//       stepper.hasPointerCapture &&
//       stepper.hasPointerCapture(e.pointerId)
//     ) {
//       stepper.releasePointerCapture(e.pointerId);
//     }

//     if (moved) {
//       const rect = stepper.getBoundingClientRect();

//       const pos = clampPosition(
//         rect.left,
//         rect.top + rect.height / 2
//       );

//       try {
//         localStorage.setItem(
//           STORAGE_KEY,
//           JSON.stringify(pos)
//         );
//       } catch (_) {}

//       const suppressClick = ev => {
//         ev.preventDefault();
//         ev.stopPropagation();
//       };

//       stepper.addEventListener("click", suppressClick, {
//         capture: true,
//         once: true
//       });

//       setTimeout(() => {
//         stepper.removeEventListener(
//           "click",
//           suppressClick,
//           { capture: true }
//         );
//       }, 80);
//     }
//   }

//   stepper.addEventListener("pointerup", finishDrag);
//   stepper.addEventListener("pointercancel", finishDrag);

//   window.addEventListener("resize", () => {
//     const rect = stepper.getBoundingClientRect();

//     const pos = clampPosition(
//       rect.left,
//       rect.top + rect.height / 2
//     );

//     stepper.style.left = pos.left + "px";
//     stepper.style.top = pos.top + "px";
//   });
// })();

// /* =========================================
//    15) حركة تنبيهات الخطوات
// ========================================= */

// (function enableSequentialNotes() {
//   let noteTimers = [];
//   let isPlaying = false;

//   function clearNoteTimers() {
//     noteTimers.forEach(id => clearTimeout(id));
//     noteTimers = [];

//     document.querySelectorAll(".side-toast.note-pop")
//       .forEach(el => el.classList.remove("note-pop"));

//     isPlaying = false;
//   }

//   function playStepNotes() {
//     clearNoteTimers();

//     const stepper = document.querySelector(".side-stepper");

//     if (stepper && stepper.classList.contains("dragging")) {
//       return;
//     }

//     const toast1 = document.querySelector(
//       "#sideStep1 .side-toast"
//     );

//     const toast2 = document.querySelector(
//       "#sideStep2 .side-toast"
//     );

//     if (!toast1 || !toast2) return;

//     isPlaying = true;
//     toast1.classList.add("note-pop");

//     const t1 = setTimeout(() => {
//       toast1.classList.remove("note-pop");

//       if (stepper && stepper.classList.contains("dragging")) {
//         isPlaying = false;
//         return;
//       }

//       toast2.classList.add("note-pop");

//       const t2 = setTimeout(() => {
//         toast2.classList.remove("note-pop");
//         isPlaying = false;
//       }, 3250);

//       noteTimers.push(t2);
//     }, 3250);

//     noteTimers.push(t1);
//   }

//   const prevSync = window.syncStepperUI;

//   if (typeof prevSync === "function") {
//     window.syncStepperUI = function (activeTab) {
//       prevSync(activeTab);
//       playStepNotes();
//     };
//   }

//   const stepper = document.querySelector(".side-stepper");

//   if (stepper) {
//     stepper.addEventListener("pointerdown", clearNoteTimers);
//   }

//   window.addEventListener("load", () => {
//     setTimeout(playStepNotes, 450);
//   });
// })();

// /* =========================================
//    16) إخفاء التنويهات أثناء الطباعة
// ========================================= */

// (function hideNoticeOnPrint() {
//   const ids = [
//     "selfNoticePreview",
//     "agentNoticePreview",
//     "selfNotice",
//     "agentNotice"
//   ];

//   function setHidden(hidden) {
//     ids.forEach(id => {
//       const el = document.getElementById(id);

//       if (el) {
//         el.style.display = hidden ? "none" : "";
//       }
//     });

//     document.querySelectorAll(".applicant-notice")
//       .forEach(el => {
//         el.style.display = hidden ? "none" : "";
//       });
//   }

//   window.addEventListener("beforeprint", () => setHidden(true));
//   window.addEventListener("afterprint", () => setHidden(false));
// })();

// /* =========================================
//    17) تجهيز القيم للطباعة
// ========================================= */

// (function strictSinglePagePrint() {
//   function buildPrintValues() {
//     const container = document.querySelector("#s2 .container");

//     if (!container) return;

//     container.querySelectorAll(".print-field-value")
//       .forEach(n => n.remove());

//     container.querySelectorAll("input, select, textarea")
//       .forEach(el => {
//         if (el.type === "hidden") return;

//         const hiddenParent = el.closest(".hidden");

//         if (hiddenParent) return;

//         let text = "";

//         if (el.tagName === "SELECT") {
//           const opt = el.options[el.selectedIndex];

//           text = (opt && opt.value)
//             ? opt.textContent.trim()
//             : "";
//         } else {
//           text = (el.value || "").trim();
//         }

//         const box = document.createElement("div");

//         box.className = "print-field-value";

//         if (
//           el.id === "bDate" ||
//           el.id === "bookingDate"
//         ) {
//           box.style.textAlign = "center";
//           box.style.direction = "ltr";
//         }

//         if (
//           el.id === "mCaseNum" ||
//           el.classList.contains("caseNumber")
//         ) {
//           box.style.width = "100%";
//           box.style.display = "block";
//         }

//         box.textContent = text || "—";

//         const inlineParent = el.closest(".inline-field");

//         if (inlineParent) {
//           inlineParent.appendChild(box);
//         } else {
//           el.insertAdjacentElement("afterend", box);
//         }
//       });
//   }

//   function clearPrintValues() {
//     document.querySelectorAll(".print-field-value")
//       .forEach(n => n.remove());
//   }

//   window.addEventListener("beforeprint", buildPrintValues);
//   window.addEventListener("afterprint", clearPrintValues);
// })();

/* =========================================
   1) العناصر الأساسية
========================================= */

const nid = document.getElementById("nid");
const colO = document.getElementById("colO");
const mPhone = document.getElementById("mPhone");
const agentPhone = document.getElementById("agentPhone");
const reqType = document.getElementById("reqType");
const srvType = document.getElementById("srvType");
const phone = document.getElementById("phone");

/* =========================================
   2) تحويل الأرقام
========================================= */

const toLatinDigits = (v = "") =>
  String(v).replace(/[٠-٩]/g, d =>
    String("٠١٢٣٤٥٦٧٨٩".indexOf(d))
  );

const toArabicDigits = (v = "") =>
  String(v).replace(/[0-9]/g, d =>
    "٠١٢٣٤٥٦٧٨٩"[Number(d)]
  );

/* =========================================
   3) استقبال بيانات صفحة الاستفسار
========================================= */

const params = new URLSearchParams(window.location.search);

function getParam(...keys) {
  for (const key of keys) {
    const value = params.get(key);

    if (value && value.trim()) {
      return value.trim();
    }
  }

  return "";
}

const applicantData = {
  nationalId: getParam("nationalId", "id"),
  inspectionNumber: getParam(
    "mix",
    "number",
    "inspectionNumber"
  ),
  selfName: getParam(
    "selfName",
    "applicant",
    "name"
  ),
  caseNumber: getParam(
    "caseNumber",
    "case"
  )
};

// تعبئة بيانات الخطوة الأولى فور فتح الصفحة
if (nid) {
 nid.value = /^[A-Za-z]/.test(String(applicantData.nationalId))
  ? String(applicantData.nationalId).toUpperCase()
  : toArabicDigits(applicantData.nationalId);}

if (colO) {
  colO.value = toArabicDigits(applicantData.inspectionNumber);
}

if (reqType) {
  reqType.value = "طلب سابق";
}

if (srvType) {
  srvType.value = "طلب مميكن";
}

/* =========================================
   4) منع تعديل البيانات القادمة من الاستفسار
========================================= */

[nid, colO, reqType, srvType, mPhone, agentPhone].forEach(el => {
  if (!el) return;

  ["keydown", "paste", "cut", "drop", "beforeinput"].forEach(ev => {
    el.addEventListener(ev, e => e.preventDefault());
  });
});

// رقم الموبايل
if (phone) {
  phone.addEventListener("input", () => {
    const digits = toLatinDigits(phone.value)
      .replace(/\D/g, "")
      .slice(0, 11);

    phone.value = toArabicDigits(digits);
  });
}

/* =========================================
   5) العلامة المائية
========================================= */

function updatePreviewWatermark() {
  const mixVal =
    document.getElementById("mMix")?.value ||
    colO?.value ||
    "-";

  const nidVal =
    document.getElementById("mNid")?.value ||
    nid?.value ||
    "-";

  const nameVal = applicantData.selfName || "-";

  const l2 = document.getElementById("wmLine2");
  const l3 = document.getElementById("wmLine3");

  if (l2) {
    l2.textContent = `رقم الفحص: ${mixVal} | الرقم القومي: ${nidVal}`;
  }

  if (l3) {
    l3.textContent = `الاسم: ${nameVal}`;
  }

  const layer = document.getElementById("watermarkLayerPreview");

  if (!layer) return;

  const text = `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية
رقم الفحص: ${mixVal} | الرقم القومي: ${nidVal}
الاسم: ${nameVal}`;

  layer.replaceChildren();

  for (let i = 0; i < 4; i++) {
    const item = document.createElement("div");
    item.className = "watermark-item";
    item.textContent = text;
    layer.appendChild(item);
  }
}

/* =========================================
   6) تعبئة بيانات الطلب تلقائيًا
========================================= */

function fillApplicantPreview() {
  const selfNameField =
    document.querySelector("#selfBox textarea");

  const agentNameField =
    document.querySelector("#agentBox textarea");

  const mMix = document.getElementById("mMix");
  const mCaseNum = document.getElementById("mCaseNum");
  const mNid = document.getElementById("mNid");
  const agentClientNid =
    document.getElementById("agentClientNid");

  // الاسم في مكان مقدم الطلب
  if (selfNameField) {
    selfNameField.value = applicantData.selfName;
  }

  // الاسم في مكان الموكل
  if (agentNameField) {
    agentNameField.value = applicantData.selfName;
  }

  // رقم الفحص
  if (mMix) {
    mMix.value = toArabicDigits(
      applicantData.inspectionNumber
    );
  }

  // رقم القضية
  if (mCaseNum) {
    mCaseNum.value = toArabicDigits(
      applicantData.caseNumber
    );
  }

  // الرقم القومي في بيانات مقدم الطلب
  if (mNid) {
    mNid.value = toArabicDigits(
      applicantData.nationalId
    );
  }

  // الرقم القومي في بيانات الموكل
  if (agentClientNid) {
    agentClientNid.value = toArabicDigits(
      applicantData.nationalId
    );
  }

  // تحديث العلامة المائية
  updatePreviewWatermark();
}

// تنفيذ التعبئة فور فتح الصفحة
fillApplicantPreview();

/* =========================================
   7) بيانات المحامي
========================================= */

["pRegNum", "pAgentId", "pPowerNum", "pPowerYear"].forEach(id => {
  const el = document.getElementById(id);

  if (!el) return;

  el.addEventListener("input", () => {
    const digits = toLatinDigits(el.value).replace(/\D/g, "");
    el.value = toArabicDigits(digits);
  });
});

const pPowerLetterEl = document.getElementById("pPowerLetter");

if (pPowerLetterEl) {
  const cleanLetter = (v = "") =>
    toLatinDigits(v)
      .replace(/[0-9]/g, "")
      .replace(/[^ء-ي\s]/g, "");

  ["input", "paste"].forEach(ev => {
    pPowerLetterEl.addEventListener(ev, () => {
      setTimeout(() => {
        pPowerLetterEl.value = cleanLetter(pPowerLetterEl.value);
      }, 0);
    });
  });

  pPowerLetterEl.addEventListener("keydown", e => {
    if (e.key && /^[0-9٠-٩]$/.test(e.key)) {
      e.preventDefault();
    }
  });
}

updatePreviewWatermark();

/* =========================================
   8) تحديد الحد الأقصى للأرقام
========================================= */

function enforceMax99(el) {
  if (!el) return;

  el.addEventListener("input", () => {
    let v = el.value
      .replace(/[٠-٩]/g, d =>
        "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]
      )
      .replace(/\D/g, "");

    if (v.length > 2) {
      v = v.slice(0, 2);
    }

    el.value = v;
  });
}

document.querySelectorAll("[data-max99]").forEach(enforceMax99);

/* =========================================
   9) مؤشر الخطوات
========================================= */

let step1Completed = false;

function syncStepperUI(activeTab) {
  const tab1 = document.getElementById("tab1");
  const tab2 = document.getElementById("tab2");

  const step1El = document.getElementById("sideStep1");
  const step2El = document.getElementById("sideStep2");

  const icon1 = document.getElementById("icon1");
  const icon2 = document.getElementById("icon2");

  const label1 = document.getElementById("label1");
  const label2 = document.getElementById("label2");

  tab2.disabled = !step1Completed;
  tab2.setAttribute("aria-disabled", String(!step1Completed));

  step1El.classList.toggle("active", activeTab === "s1");
  step1El.classList.toggle("done", step1Completed);
  step1El.classList.toggle("waiting", !step1Completed);

  step2El.classList.toggle("active", activeTab === "s2");
  step2El.classList.toggle("locked", !step1Completed);
  step2El.classList.toggle(
    "waiting",
    step1Completed && activeTab === "s2"
  );

  if (step1Completed) {
    tab1.textContent = "✓";
    icon1.textContent = "✓";
    label1.textContent = "حجز ميعاد تقديم • مكتملة";
  } else {
    tab1.textContent = "١";
    icon1.textContent = "⏳";
    label1.textContent = "حجز ميعاد تقديم • جاري الانتظار";
  }

  const conn = document.getElementById("stepConnector");

  if (conn) {
    conn.classList.toggle("done", step1Completed);
    conn.classList.toggle("active-flow", !step1Completed);
  }

  if (!step1Completed) {
    icon2.textContent = "•";
    label2.textContent = "طلب استرداد مبلغ مالي";
  } else {
    icon2.textContent = "⏳";
    label2.textContent =
      "طلب استرداد مبلغ مالي • جاري الانتظار";
  }
}

function showTab(t) {
  if (t === "s2" && !step1Completed) {
    const err = document.getElementById("err");

    if (err) {
      err.textContent =
        "يجب إتمام الخطوة ١ أولاً وإدخال رقم موبايل صحيح للانتقال إلى الخطوة ٢.";
    }

    syncStepperUI("s1");
    return;
  }

  document.getElementById("s1").classList.toggle("active", t === "s1");
  document.getElementById("s2").classList.toggle("active", t === "s2");

  syncStepperUI(t);
}

// الاحتفاظ بوظيفة تعبئة رقم تجريبي إن كانت مستخدمة في المعاينة
function fillSample() {
  phone.value = toArabicDigits("01012345678");
  document.getElementById("err").textContent = "";
}

/* =========================================
   10) الحجز الفعلي عن طريق API
========================================= */

document.getElementById("f1").addEventListener("submit", async e => {
  e.preventDefault();

  const p = toLatinDigits(phone.value).trim();
  const err = document.getElementById("err");
  const submitBtn = document.querySelector(
    '#f1 button[type="submit"]'
  );

  if (!/^01[0125]\d{8}$/.test(p)) {
    err.textContent = "أدخل رقم موبايل مصري صحيحاً من 11 رقماً.";
    return;
  }

  const nationalId = toLatinDigits(
    applicantData.nationalId
  ).trim();

  // if (!/^\d{14}$/.test(nationalId)) {
  //   err.textContent =
  //     "بيانات الرقم القومي غير موجودة أو غير صحيحة. ارجع لصفحة الاستفسار.";
  //   return;
  // }

  if (!applicantData.inspectionNumber) {
    err.textContent =
      "رقم الفحص غير موجود. ارجع لصفحة الاستفسار.";
    return;
  }

  err.textContent = "";

  submitBtn.disabled = true;
  submitBtn.textContent = "جارٍ تسجيل الحجز...";

  try {
    const response = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      // body: JSON.stringify({
      //   nationalId: nationalId,
      //   phoneNumber: p,
      //   requestType: "طلب سابق",
      //   serviceType: "طلب مميكن",
      //                source: "momiknRequest"

      // })
       body: JSON.stringify({
  source: "momiknRequest",
  nationalId: String(applicantData.nationalId || nid?.value || "").trim(),
  inspectionNumber: String(applicantData.inspectionNumber || colO?.value || "").trim(),
  phoneNumber: p,
  requestType: "طلب سابق",
  serviceType: "طلب مميكن"
})
    });

    const data = await response.json();

    if (!response.ok || !data.ok || !data.queueNumber) {
      throw new Error(
        data.message ||
        data.error ||
        "تعذر تسجيل الحجز."
      );
    }

    // رقم الحجز الحقيقي من السيرفر
    const bookingNumber = data.queueNumber;

    // تاريخ الحجز الحقيقي من السيرفر
    const bookingDate = data.date;

    // رقم الفحص
    const actualInspectionNumber =
      data.inspectionNumber || applicantData.inspectionNumber;

    // تحديث بيانات الطلب بالنتيجة الفعلية
    applicantData.inspectionNumber =
      String(actualInspectionNumber);

    fillApplicantPreview();

    // بيانات الحجز
    document.getElementById("bNum").value =
      toArabicDigits(String(bookingNumber));

    document.getElementById("bDate").value =
      toArabicDigits(String(bookingDate || ""));

    document.getElementById("reqNum").value = "";

    document.getElementById("mPhone").value =
      toArabicDigits(p);

    document.getElementById("agentPhone").value =
      toArabicDigits(p);

    // حفظ بيانات الحجز الفعلية
    const reservation = {
      nationalId: nationalId,
      phone: p,
      inspectionNumber: actualInspectionNumber,
      bookingNumber: bookingNumber,
      bookingDate: bookingDate,
      dayName: data.dayName,
      requestType: data.requestType,
      serviceType: data.serviceType,
      selfName: applicantData.selfName,
      caseNumber: applicantData.caseNumber
    };

    sessionStorage.setItem(
      "mimken_reservation_v1",
      JSON.stringify(reservation)
    );

    localStorage.setItem(
      "mimken_reservation_v1",
      JSON.stringify(reservation)
    );

    // إتمام الخطوة الأولى بعد نجاح الحجز فقط
    step1Completed = true;

    updatePreviewWatermark();

    showTab("s2");

  } catch (error) {
    err.textContent =
      error.message || "حدث خطأ أثناء تسجيل الحجز.";

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent =
      "تأكيد الحجز والانتقال للطلب";
  }
});

/* =========================================
   11) اختيار صفة مقدم الطلب
========================================= */

document.getElementById("appType").addEventListener("change", function () {
  const currentPhone = phone.value.trim();

  if (currentPhone) {
    mPhone.value = toArabicDigits(currentPhone);
    agentPhone.value = toArabicDigits(currentPhone);
  }

  document.getElementById("selfBox").classList.toggle(
    "hidden",
    this.value !== "self"
  );

  document.getElementById("agentBox").classList.toggle(
    "hidden",
    this.value !== "agent"
  );

  document.getElementById("agentTop").classList.toggle(
    "hidden",
    this.value !== "agent"
  );
});

/* =========================================
   12) ضبط ارتفاع النصوص
========================================= */

function autoResizeTextarea(el) {
  if (!el) return;

  el.style.height = "auto";
  el.style.height = Math.max(el.scrollHeight, 38) + "px";
}

function autoResizeAllTextareas(root = document) {
  root.querySelectorAll("textarea").forEach(autoResizeTextarea);
}

document.querySelectorAll("#s2 textarea").forEach(t => {
  t.addEventListener("input", () => autoResizeTextarea(t));
});

const origShowTab = showTab;

showTab = function (t) {
  origShowTab(t);

  if (t === "s2") {
    requestAnimationFrame(() =>
      autoResizeAllTextareas(document.getElementById("s2"))
    );
  }
};

document.getElementById("appType").addEventListener("change", () => {
  requestAnimationFrame(() =>
    autoResizeAllTextareas(document.getElementById("s2"))
  );
});

/* =========================================
   13) التحقق من بيانات المحامي
========================================= */

function validatePreviewAgent() {
  const appType = document.getElementById("appType")?.value;

  if (!appType) {
    alert("اختر صفة مقدم الطلب");
    return false;
  }

  if (appType === "agent") {
    const agentName = (
      document.getElementById("pAgentName")?.value || ""
    ).trim();

    const regNum = (
      document.getElementById("pRegNum")?.value || ""
    ).trim();

    const regType =
      document.getElementById("pRegType")?.value || "";

    const agentId = (
      document.getElementById("pAgentId")?.value || ""
    ).trim();

    const agency = (
      document.getElementById("pAgency")?.value || ""
    ).trim();

    const powerNum = (
      document.getElementById("pPowerNum")?.value || ""
    ).trim();

    const powerLetter = (
      document.getElementById("pPowerLetter")?.value || ""
    ).trim();

    const powerYear = (
      document.getElementById("pPowerYear")?.value || ""
    ).trim();

    if (agentName.split(/\s+/).filter(Boolean).length < 4) {
      alert("اسم المحامي يجب أن يكون رباعى");
      return false;
    }

    if (!/^[0-9٠-٩]+$/.test(regNum)) {
      alert("رقم القيد يجب أن يكون أرقام فقط");
      return false;
    }

    if (!regType) {
      alert("اختر نوع القيد");
      return false;
    }

    if (!/^[0-9٠-٩]{14}$/.test(agentId)) {
      alert("الرقم القومي للمحامي يجب أن يحتوي على 14 رقم");
      return false;
    }

    if (!agency) {
      alert("ادخل جهة إصدار التوكيل");
      return false;
    }

    if (!/^[0-9٠-٩]+$/.test(powerNum)) {
      alert("رقم التوكيل يجب أن يكون أرقام فقط");
      return false;
    }

    if (
      !powerLetter ||
      /[0-9٠-٩]/.test(powerLetter) ||
      !/^[ء-ي\s]+$/.test(powerLetter)
    ) {
      alert("حرف التوكيل يجب أن يكون حروف عربية فقط ولا يقبل أرقام");
      return false;
    }

    if (!/^[0-9٠-٩]{4}$/.test(powerYear)) {
      alert("سنة التوكيل يجب أن تكون 4 أرقام");
      return false;
    }
  }

  return true;
}

/* =========================================
   14) حفظ PDF والطباعة
========================================= */

// async function downloadPreviewPdf() {
//   if (!validatePreviewAgent()) return;

//   if (typeof html2pdf === "undefined") {
//     alert("تعذر تحميل مكتبة حفظ PDF.");
//     return;
//   }

//   updatePreviewWatermark();

//   const s1 = document.getElementById("s1");
//   const s2 = document.getElementById("s2");

//   const prevS1 = s1 ? s1.className : "";
//   const prevS2 = s2 ? s2.className : "";

//   try {
//     if (s1) s1.classList.remove("active");
//     if (s2) s2.classList.add("active");

//     document.body.classList.add("pdf-mode");

//     const options = {
//       margin: 8,
//       filename: "طلب_مميكن.pdf",
//       image: { type: "jpeg", quality: 0.98 },
//       html2canvas: {
//         scale: 2,
//         useCORS: true
//       },
//       jsPDF: {
//         unit: "mm",
//         format: "a4",
//         orientation: "portrait"
//       }
//     };

//     await html2pdf()
//       .set(options)
//       .from(s2)
//       .save();

//   } catch (error) {
//     console.error("PDF Error:", error);
//     alert("حدث خطأ أثناء حفظ ملف PDF.");
//   } finally {
//     document.body.classList.remove("pdf-mode");

//     if (s1) s1.className = prevS1;
//     if (s2) s2.className = prevS2;
//   }
// }

// async function downloadPreviewPdf() {
//   if (!validatePreviewAgent()) return;

//   if (typeof html2pdf === "undefined") {
//     alert("تعذر تحميل مكتبة حفظ PDF.");
//     return;
//   }

//   updatePreviewWatermark();

//   const s1 = document.getElementById("s1");
//   const s2 = document.getElementById("s2");

//   if (!s2) return;

//   const prevS1 = s1 ? s1.className : "";
//   const prevS2 = s2.className;

//   try {
//     if (s1) s1.classList.remove("active");
//     s2.classList.add("active");

//     document.body.classList.add("pdf-mode");

//     // إتاحة تحديث ظهور العلامة المائية قبل التقاط الصفحة
//     await new Promise(resolve => setTimeout(resolve, 300));

//     const options = {
//       margin: [5, 5, 5, 5],
//       filename: "طلب_مميكن.pdf",

//       image: {
//         type: "jpeg",
//         quality: 0.98
//       },

//       html2canvas: {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: "#ffffff",
//         scrollY: 0,
//         windowWidth: s2.scrollWidth
//       },

//       pagebreak: {
//         mode: ["css", "legacy"]
//       },

//       jsPDF: {
//         unit: "mm",
//         format: "a4",
//         orientation: "portrait"
//       }
//     };

//     await html2pdf()
//       .set(options)
//       .from(s2)
//       .save();

//   } catch (error) {
//     console.error("PDF Error:", error);
//     alert("حدث خطأ أثناء حفظ ملف PDF.");

//   } finally {
//     document.body.classList.remove("pdf-mode");

//     if (s1) s1.className = prevS1;
//     s2.className = prevS2;
//   }
// }

async function downloadPreviewPdf() {
  if (!validatePreviewAgent()) return;

  if (typeof html2pdf === "undefined") {
    alert("تعذر تحميل مكتبة حفظ PDF.");
    return;
  }

  updatePreviewWatermark();

  const s1 = document.getElementById("s1");
  const s2 = document.getElementById("s2");
  const watermark = document.getElementById("watermarkLayerPreview");

  if (!s2) return;

  const prevS1 = s1 ? s1.className : "";
  const prevS2 = s2.className;
  const prevWatermarkVisibility = watermark
    ? watermark.style.visibility
    : "";

  try {
    if (s1) s1.classList.remove("active");
    s2.classList.add("active");

    document.body.classList.add("pdf-mode");

    await new Promise(resolve => setTimeout(resolve, 300));

    // تصوير العلامة المائية بصورة مستقلة
    let watermarkImage = null;

    if (watermark) {
      const watermarkCanvas = await html2canvas(watermark, {
        scale: 2,
        backgroundColor: null,
        useCORS: true
      });

      watermarkImage = watermarkCanvas.toDataURL("image/png");

      // إخفاء العلامة أثناء إنشاء صفحات المحتوى
      watermark.style.visibility = "hidden";
    }

    const options = {
      margin: [5, 5, 5, 5],
      filename: "طلب_مميكن.pdf",

      image: {
        type: "jpeg",
        quality: 0.98
      },

      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        scrollY: 0,
        windowWidth: s2.scrollWidth
      },

      pagebreak: {
        mode: ["css", "legacy"]
      },

      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait"
      }
    };

    const worker = html2pdf()
      .set(options)
      .from(s2)
      .toPdf();

    const pdf = await worker.get("pdf");

    // إضافة العلامة المائية إلى كل صفحات PDF
    if (watermarkImage) {
      const totalPages = pdf.internal.getNumberOfPages();

      for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);

        pdf.addImage(
          watermarkImage,
          "PNG",
          0,
          0,
          210,
          297
        );
      }
    }

    await pdf.save("طلب_مميكن.pdf");

  } catch (error) {
    console.error("PDF Error:", error);
    alert("حدث خطأ أثناء حفظ ملف PDF.");

  } finally {
    document.body.classList.remove("pdf-mode");

    if (watermark) {
      watermark.style.visibility = prevWatermarkVisibility;
    }

    if (s1) s1.className = prevS1;
    s2.className = prevS2;
  }
}

/* =========================================
   15) تحريك مؤشر الخطوات
========================================= */

(function enableStepperDrag() {
  const stepper = document.querySelector(".side-stepper");

  if (!stepper) return;

  const STORAGE_KEY = "momikn_stepper_pos_v1";

  let isDragging = false;
  let moved = false;

  let startX = 0;
  let startY = 0;

  let originLeft = 14;
  let originTop = window.innerHeight / 2;

  function clampPosition(left, top) {
    const rect = stepper.getBoundingClientRect();
    const pad = 8;

    const maxLeft = Math.max(
      pad,
      window.innerWidth - rect.width - pad
    );

    const maxTop = Math.max(
      pad + rect.height / 2,
      window.innerHeight - rect.height / 2 - pad
    );

    return {
      left: Math.min(Math.max(pad, left), maxLeft),
      top: Math.min(
        Math.max(pad + rect.height / 2, top),
        maxTop
      )
    };
  }

  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "null"
    );

    if (
      saved &&
      typeof saved.left === "number" &&
      typeof saved.top === "number"
    ) {
      const pos = clampPosition(saved.left, saved.top);

      stepper.style.left = pos.left + "px";
      stepper.style.top = pos.top + "px";
      stepper.style.transform = "translateY(-50%)";
    }
  } catch (_) {}

  stepper.addEventListener("pointerdown", e => {
    if (e.button !== 0 && e.pointerType === "mouse") return;

    const rect = stepper.getBoundingClientRect();

    isDragging = true;
    moved = false;

    startX = e.clientX;
    startY = e.clientY;

    originLeft = rect.left;
    originTop = rect.top + rect.height / 2;

    stepper.classList.add("dragging");
    stepper.setPointerCapture(e.pointerId);
  });

  stepper.addEventListener("pointermove", e => {
    if (!isDragging) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      moved = true;
    }

    const pos = clampPosition(
      originLeft + dx,
      originTop + dy
    );

    stepper.style.left = pos.left + "px";
    stepper.style.top = pos.top + "px";
    stepper.style.transform = "translateY(-50%)";
  });

  function finishDrag(e) {
    if (!isDragging) return;

    isDragging = false;
    stepper.classList.remove("dragging");

    if (
      stepper.hasPointerCapture &&
      stepper.hasPointerCapture(e.pointerId)
    ) {
      stepper.releasePointerCapture(e.pointerId);
    }

    if (moved) {
      const rect = stepper.getBoundingClientRect();

      const pos = clampPosition(
        rect.left,
        rect.top + rect.height / 2
      );

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(pos)
        );
      } catch (_) {}

      const suppressClick = ev => {
        ev.preventDefault();
        ev.stopPropagation();
      };

      stepper.addEventListener("click", suppressClick, {
        capture: true,
        once: true
      });

      setTimeout(() => {
        stepper.removeEventListener(
          "click",
          suppressClick,
          { capture: true }
        );
      }, 80);
    }
  }

  stepper.addEventListener("pointerup", finishDrag);
  stepper.addEventListener("pointercancel", finishDrag);

  window.addEventListener("resize", () => {
    const rect = stepper.getBoundingClientRect();

    const pos = clampPosition(
      rect.left,
      rect.top + rect.height / 2
    );

    stepper.style.left = pos.left + "px";
    stepper.style.top = pos.top + "px";
  });
})();

/* =========================================
   16) حركة تنبيهات الخطوات
========================================= */

(function enableSequentialNotes() {
  let noteTimers = [];
  let isPlaying = false;

  function clearNoteTimers() {
    noteTimers.forEach(id => clearTimeout(id));
    noteTimers = [];

    document.querySelectorAll(".side-toast.note-pop")
      .forEach(el => el.classList.remove("note-pop"));

    isPlaying = false;
  }

  function playStepNotes() {
    clearNoteTimers();

    const stepper = document.querySelector(".side-stepper");

    if (stepper && stepper.classList.contains("dragging")) {
      return;
    }

    const toast1 = document.querySelector(
      "#sideStep1 .side-toast"
    );

    const toast2 = document.querySelector(
      "#sideStep2 .side-toast"
    );

    if (!toast1 || !toast2) return;

    isPlaying = true;
    toast1.classList.add("note-pop");

    const t1 = setTimeout(() => {
      toast1.classList.remove("note-pop");

      if (stepper && stepper.classList.contains("dragging")) {
        isPlaying = false;
        return;
      }

      toast2.classList.add("note-pop");

      const t2 = setTimeout(() => {
        toast2.classList.remove("note-pop");
        isPlaying = false;
      }, 3250);

      noteTimers.push(t2);
    }, 3250);

    noteTimers.push(t1);
  }

  const prevSync = window.syncStepperUI;

  if (typeof prevSync === "function") {
    window.syncStepperUI = function (activeTab) {
      prevSync(activeTab);
      playStepNotes();
    };
  }

  const stepper = document.querySelector(".side-stepper");

  if (stepper) {
    stepper.addEventListener("pointerdown", clearNoteTimers);
  }

  window.addEventListener("load", () => {
    setTimeout(playStepNotes, 450);
  });
})();

/* =========================================
   17) إخفاء التنويهات أثناء الطباعة
========================================= */

(function hideNoticeOnPrint() {
  const ids = [
    "selfNoticePreview",
    "agentNoticePreview",
    "selfNotice",
    "agentNotice"
  ];

  function setHidden(hidden) {
    ids.forEach(id => {
      const el = document.getElementById(id);

      if (el) {
        el.style.display = hidden ? "none" : "";
      }
    });

    document.querySelectorAll(".applicant-notice")
      .forEach(el => {
        el.style.display = hidden ? "none" : "";
      });
  }

  window.addEventListener("beforeprint", () => setHidden(true));
  window.addEventListener("afterprint", () => setHidden(false));
})();

/* =========================================
   18) تجهيز القيم للطباعة
========================================= */

(function strictSinglePagePrint() {
  function buildPrintValues() {
    const container = document.querySelector("#s2 .container");

    if (!container) return;

    container.querySelectorAll(".print-field-value")
      .forEach(n => n.remove());

    container.querySelectorAll("input, select, textarea")
      .forEach(el => {
        if (el.type === "hidden") return;

        const hiddenParent = el.closest(".hidden");

        if (hiddenParent) return;

        let text = "";

        if (el.tagName === "SELECT") {
          const opt = el.options[el.selectedIndex];

          text = (opt && opt.value)
            ? opt.textContent.trim()
            : "";
        } else {
          text = (el.value || "").trim();
        }

        const box = document.createElement("div");

        box.className = "print-field-value";

        if (
          el.id === "bDate" ||
          el.id === "bookingDate"
        ) {
          box.style.textAlign = "center";
          box.style.direction = "ltr";
        }

        if (
          el.id === "mCaseNum" ||
          el.classList.contains("caseNumber")
        ) {
          box.style.width = "100%";
          box.style.display = "block";
        }

        box.textContent = text || "—";

        const inlineParent = el.closest(".inline-field");

        if (inlineParent) {
          inlineParent.appendChild(box);
        } else {
          el.insertAdjacentElement("afterend", box);
        }
      });
  }

  function clearPrintValues() {
    document.querySelectorAll(".print-field-value")
      .forEach(n => n.remove());
  }

  window.addEventListener("beforeprint", buildPrintValues);
  window.addEventListener("afterprint", clearPrintValues);
})();
