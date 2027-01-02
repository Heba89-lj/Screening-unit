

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

// function getParam(...keys) {
//   for (const key of keys) {
//     const value = params.get(key);

//     if (value && value.trim()) {
//       return value.trim();
//     }
//   }

//   return "";
// }

// const applicantData = {
//   nationalId: getParam("nationalId", "id"),
//   inspectionNumber: getParam(
//     "mix",
//     "number",
//     "inspectionNumber"
//   ),
//   selfName: getParam(
//     "selfName",
//     "applicant",
//     "name"
//   ),
//   caseNumber: getParam(
//     "caseNumber",
//     "case"
//   )
// };

// // تعبئة بيانات الخطوة الأولى فور فتح الصفحة
// if (nid) {
//  nid.value = /^[A-Za-z]/.test(String(applicantData.nationalId))
//   ? String(applicantData.nationalId).toUpperCase()
//   : toArabicDigits(applicantData.nationalId);}

// if (colO) {
//   colO.value = toArabicDigits(applicantData.inspectionNumber);
// }

// if (reqType) {
//   reqType.value = "طلب سابق";
// }

// if (srvType) {
//   srvType.value = "طلب مميكن";
// }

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
// if (phone) {
//   phone.addEventListener("input", () => {
//     const digits = toLatinDigits(phone.value)
//       .replace(/\D/g, "")
//       .slice(0, 11);

//     phone.value = toArabicDigits(digits);
//   });
// }

// /* =========================================
//    5) العلامة المائية
// ========================================= */

// // function updatePreviewWatermark() {
// //   const mixVal =
// //     document.getElementById("mMix")?.value ||
// //     colO?.value ||
// //     "-";

// //   const nidVal =
// //     document.getElementById("mNid")?.value ||
// //     nid?.value ||
// //     "-";

// //   const nameVal = applicantData.selfName || "-";

// //   const l2 = document.getElementById("wmLine2");
// //   const l3 = document.getElementById("wmLine3");

// //   if (l2) {
// //     l2.textContent = `رقم الفحص: ${mixVal} | الرقم القومي: ${nidVal}`;
// //   }

// //   if (l3) {
// //     l3.textContent = `الاسم: ${nameVal}`;
// //   }

// //   const layer = document.getElementById("watermarkLayerPreview");

// //   if (!layer) return;

// //   const text = `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية
// // رقم الفحص: ${mixVal} | الرقم القومي: ${nidVal}
// // الاسم: ${nameVal}`;

// //   layer.replaceChildren();

// //   for (let i = 0; i < 4; i++) {
// //     const item = document.createElement("div");
// //     item.className = "watermark-item";
// //     item.textContent = text;
// //     layer.appendChild(item);
// //   }
// // }
// /*function updatePreviewWatermark() {
//   const turnVal =
//     document.getElementById("bNum")?.value?.trim() ||
//     applicantData.bookingNumber ||
//     "-";

//   const appType = document.getElementById("appType")?.value || "";
//   const clientName =
//     (appType === "agent"
//       ? document.querySelector("#agentBox textarea")?.value
//       : document.querySelector("#selfBox textarea")?.value) ||
//     applicantData.selfName ||
//     "-";

//   const l2 = document.getElementById("wmLine2");
//   const l3 = document.getElementById("wmLine3");

//   if (l2) {
//     l2.textContent = `اسم الموكل: ${clientName.trim() || "-"}`;
//   }

//   if (l3) {
//     l3.textContent = `رقم الدور: ${turnVal}`;
//   }

//   const layer = document.getElementById("watermarkLayerPreview");
//   if (!layer) return;

//   const text = `نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية\nاسم الموكل: ${clientName.trim() || "-"}\nرقم الدور: ${turnVal}`;

//   layer.replaceChildren();

//   for (let i = 0; i < 4; i++) {
//     const item = document.createElement("div");
//     item.className = "watermark-item";
//     item.textContent = text;
//     layer.appendChild(item);
//   }
// }*/
// function updatePreviewWatermark() {
//   const turnVal =
//     document.getElementById("bNum")?.value?.trim() ||
//     applicantData.bookingNumber ||
//     "-";

//   const appType = document.getElementById("appType")?.value || "";

//   const clientName =
//     (appType === "agent"
//       ? document.querySelector("#agentBox textarea")?.value
//       : document.querySelector("#selfBox textarea")?.value) ||
//     applicantData.selfName ||
//     "-";

//   const l2 = document.getElementById("wmLine2");
//   const l3 = document.getElementById("wmLine3");

//   if (l2) {
//     l2.textContent = `اسم الموكل: ${clientName.trim() || "-"}`;
//   }

//   if (l3) {
//     l3.textContent = `رقم الدور: ${turnVal}`;
//   }
// }
// /* =========================================
//    6) تعبئة بيانات الطلب تلقائيًا
// ========================================= */

// function fillApplicantPreview() {
//   const selfNameField =
//     document.querySelector("#selfBox textarea");

//   const agentNameField =
//     document.querySelector("#agentBox textarea");

//   const mMix = document.getElementById("mMix");
//   const mCaseNum = document.getElementById("mCaseNum");
//   const mNid = document.getElementById("mNid");
//   const agentClientNid =
//     document.getElementById("agentClientNid");

//   // الاسم في مكان مقدم الطلب
//   if (selfNameField) {
//     selfNameField.value = applicantData.selfName;
//   }

//   // الاسم في مكان الموكل
//   if (agentNameField) {
//     agentNameField.value = applicantData.selfName;
//   }

//   // رقم الفحص
//   if (mMix) {
//     mMix.value = toArabicDigits(
//       applicantData.inspectionNumber
//     );
//   }

//   // رقم القضية
//   if (mCaseNum) {
//     mCaseNum.value = toArabicDigits(
//       applicantData.caseNumber
//     );
//   }

//   // الرقم القومي في بيانات مقدم الطلب
//   if (mNid) {
//     mNid.value = toArabicDigits(
//       applicantData.nationalId
//     );
//   }

//   // الرقم القومي في بيانات الموكل
//   if (agentClientNid) {
//     agentClientNid.value = toArabicDigits(
//       applicantData.nationalId
//     );
//   }

//   // تحديث العلامة المائية
//   updatePreviewWatermark();
// }

// // تنفيذ التعبئة فور فتح الصفحة
// fillApplicantPreview();

// /* =========================================
//    7) بيانات المحامي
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
//    8) تحديد الحد الأقصى للأرقام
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
//    9) مؤشر الخطوات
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
//    10) الحجز الفعلي عن طريق API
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

//   // if (!/^\d{14}$/.test(nationalId)) {
//   //   err.textContent =
//   //     "بيانات الرقم القومي غير موجودة أو غير صحيحة. ارجع لصفحة الاستفسار.";
//   //   return;
//   // }

//   if (!applicantData.inspectionNumber) {
//     err.textContent =
//       "رقم الفحص غير موجود. ارجع لصفحة الاستفسار.";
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
//       // body: JSON.stringify({
//       //   nationalId: nationalId,
//       //   phoneNumber: p,
//       //   requestType: "طلب سابق",
//       //   serviceType: "طلب مميكن",
//       //                source: "momiknRequest"

//       // })
//        body: JSON.stringify({
//   source: "momiknRequest",
//   nationalId: String(applicantData.nationalId || nid?.value || "").trim(),
//   inspectionNumber: String(applicantData.inspectionNumber || colO?.value || "").trim(),
//   phoneNumber: p,
//   requestType: "طلب سابق",
//   serviceType: "طلب مميكن"
// })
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

//     // تحديث بيانات الطلب بالنتيجة الفعلية
//     applicantData.inspectionNumber =
//       String(actualInspectionNumber);

//     fillApplicantPreview();

//     // بيانات الحجز
//     document.getElementById("bNum").value =
//       toArabicDigits(String(bookingNumber));

//     document.getElementById("bDate").value =
//       toArabicDigits(String(bookingDate || ""));

//     document.getElementById("reqNum").value = "";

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
//    11) اختيار صفة مقدم الطلب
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
//      updatePreviewWatermark();

// });

// /* =========================================
//    12) ضبط ارتفاع النصوص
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
//    13) التحقق من بيانات المحامي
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
//    14) حفظ PDF والطباعة
// ========================================= */



// // async function downloadPreviewPdf() {
// //   if (!validatePreviewAgent()) return;

// //   if (typeof html2pdf === "undefined") {
// //     alert("تعذر تحميل مكتبة حفظ PDF.");
// //     return;
// //   }

// //   updatePreviewWatermark();

// //   const s1 = document.getElementById("s1");
// //   const s2 = document.getElementById("s2");

// //   if (!s2) return;

// //   const prevS1 = s1 ? s1.className : "";
// //   const prevS2 = s2.className;

// //   try {
// //     if (s1) s1.classList.remove("active");
// //     s2.classList.add("active");

// //     document.body.classList.add("pdf-mode");

// //     // إتاحة تحديث ظهور العلامة المائية قبل التقاط الصفحة
// //     await new Promise(resolve => setTimeout(resolve, 300));

// //     const options = {
// //       margin: [5, 5, 5, 5],
// //       filename: "طلب_مميكن.pdf",

// //       image: {
// //         type: "jpeg",
// //         quality: 0.98
// //       },

// //       html2canvas: {
// //         scale: 2,
// //         useCORS: true,
// //         backgroundColor: "#ffffff",
// //         scrollY: 0,
// //         windowWidth: s2.scrollWidth
// //       },

// //       pagebreak: {
// //         mode: ["css", "legacy"]
// //       },

// //       jsPDF: {
// //         unit: "mm",
// //         format: "a4",
// //         orientation: "portrait"
// //       }
// //     };

// //     await html2pdf()
// //       .set(options)
// //       .from(s2)
// //       .save();

// //   } catch (error) {
// //     console.error("PDF Error:", error);
// //     alert("حدث خطأ أثناء حفظ ملف PDF.");

// //   } finally {
// //     document.body.classList.remove("pdf-mode");

// //     if (s1) s1.className = prevS1;
// //     s2.className = prevS2;
// //   }
// // }

// async function downloadPreviewPdf() {
//   if (!validatePreviewAgent()) return;

//   if (typeof html2pdf === "undefined") {
//     alert("تعذر تحميل مكتبة حفظ PDF.");
//     return;
//   }

//   // تحديث العلامة المائية وضبط ارتفاع الخانات
//   if (typeof autoResizeAllTextareas === "function") {
//     autoResizeAllTextareas(document.getElementById("s2"));
//   }

//   updatePreviewWatermark();

//   const s1 = document.getElementById("s1");
//   const s2 = document.getElementById("s2");
//   const btn = document.getElementById("downloadPdfBtn");

//   if (!s2) return;

//   const prevS1 = s1 ? s1.className : "";
//   const prevS2 = s2.className;

//   try {
//     if (s1) s1.classList.remove("active");
//     s2.classList.add("active");

//     if (btn) btn.style.display = "none";

//     document.body.classList.add("pdf-mode");

//     await new Promise(resolve => setTimeout(resolve, 300));

//     const target = s2.querySelector(".container") || s2;

//     const options = {
//       margin: [6, 6, 6, 6],
//       filename: "طلب_مميكن.pdf",

//       image: { type: "jpeg", quality: 0.98 },

//       html2canvas: {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: "#ffffff",
//         scrollY: 0,
//         windowWidth: target.scrollWidth
//       },

//       pagebreak: { mode: ["css", "legacy"] },

//       jsPDF: {
//         unit: "mm",
//         format: "a4",
//         orientation: "portrait"
//       }
//     };

//     await html2pdf()
//       .set(options)
//       .from(target)
//       .save();

//   } catch (error) {
//     console.error("PDF Error:", error);
//     alert("حدث خطأ أثناء حفظ ملف PDF.");

//   } finally {
//     document.body.classList.remove("pdf-mode");

//     if (btn) btn.style.display = "";

//     if (s1) s1.className = prevS1;
//     s2.className = prevS2;
//   }
// }
// /* =========================================
//    15) تحريك مؤشر الخطوات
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
//    16) حركة تنبيهات الخطوات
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
//    17) إخفاء التنويهات أثناء الطباعة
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
//    18) تجهيز القيم للطباعة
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

// تم توحيد updatePreviewWatermark في القسم 19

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
 "يجب إتمام الخطوة ١ أولًا وإدخال رقم موبايل صحيح للانتقال إلى الخطوة ٢.";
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
 err.textContent = "أدخل رقم موبايل مصري صحيحًا من 11 رقمًا.";
 return;
 }

 const nationalId = toLatinDigits(
 applicantData.nationalId
 ).trim();

 // if (!/^\d{14}$/.test(nationalId)) {
 // err.textContent =
 // "بيانات الرقم القومي غير موجودة أو غير صحيحة. ارجع لصفحة الاستفسار.";
 // return;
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
 // nationalId: nationalId,
 // phoneNumber: p,
 // requestType: "طلب سابق",
 // serviceType: "طلب مميكن",
 // source: "momiknRequest"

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

 // ط­ظپط¸ بيانات الحجز ط§ظ„ظپط¹ظ„ظٹط©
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
 err.textContent = error.message || "حدث خطأ أثناء تسجيل الحجز.";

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
 updatePreviewWatermark();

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
 alert("اختر صفة مقدم الطلب");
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
// if (!validatePreviewAgent()) return;

// if (typeof html2pdf === "undefined") {
// alert("تعذر تحميل مكتبة حفظ PDF.");
// return;
// }

// updatePreviewWatermark();

// const s1 = document.getElementById("s1");
// const s2 = document.getElementById("s2");

// if (!s2) return;

// const prevS1 = s1 ? s1.className : "";
// const prevS2 = s2.className;

// try {
// if (s1) s1.classList.remove("active");
// s2.classList.add("active");

// document.body.classList.add("pdf-mode");

// // ط¥طھط§ط­ط© طھط­ط¯ظٹط« ط¸ظ‡ظˆط± ط§ظ„ط¹ظ„ط§ظ…ط© ط§ظ„ظ…ط§ط¦ظٹط© ظ‚ط¨ظ„ ط§ظ„طھظ‚ط§ط· ط§ظ„طµظپط­ط©
// await new Promise(resolve => setTimeout(resolve, 300));

// const options = {
// margin: [5, 5, 5, 5],
// filename: "طلب_مميكن.pdf",

// image: {
// type: "jpeg",
// quality: 0.98
// },

// html2canvas: {
// scale: 2,
// useCORS: true,
// backgroundColor: "#ffffff",
// scrollY: 0,
// windowWidth: s2.scrollWidth
// },

// pagebreak: {
// mode: ["css", "legacy"]
// },

// jsPDF: {
// unit: "mm",
// format: "a4",
// orientation: "portrait"
// }
// };

// await html2pdf()
// .set(options)
// .from(s2)
// .save();

// } catch (error) {
// console.error("PDF Error:", error);
// alert("حدث خطأ أثناء حفظ ملف PDF.");

// } finally {
// document.body.classList.remove("pdf-mode");

// if (s1) s1.className = prevS1;
// s2.className = prevS2;
// }
// }

// تم توحيد downloadPreviewPdf في القسم 19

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
   17) إخفاء التنويهات + 18) تجهيز القيم + 19) العلامة المائية والطباعة وPDF (A4 صفحة واحدة)
========================================= */

function setPrintNoticesHidden(hidden) {
  const ids = [
    "selfNoticePreview",
    "agentNoticePreview",
    "selfNotice",
    "agentNotice"
  ];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = hidden ? "none" : "";
  });
  document.querySelectorAll(".applicant-notice").forEach(el => {
    el.style.display = hidden ? "none" : "";
  });
}

function buildPrintValues() {
  const container = document.querySelector("#s2 .container");
  if (!container) return;

  container.querySelectorAll(".print-field-value, .print-power-row").forEach(n => n.remove());

  const powerIds = ["pPowerNum", "pPowerLetter", "pPowerYear"];
  const powerSet = new Set(powerIds);

  container.querySelectorAll("input, select, textarea").forEach(el => {
    if (el.type === "hidden") return;
    if (el.closest(".hidden")) return;
    if (powerSet.has(el.id)) return;

    let text = "";
    if (el.tagName === "SELECT") {
      const opt = el.options[el.selectedIndex];
      text = (opt && opt.value) ? opt.textContent.trim() : "";
    } else {
      text = (el.value || "").trim();
    }

    const box = document.createElement("div");
    box.className = "print-field-value";

    if (el.id === "bDate" || el.id === "bookingDate") {
      box.style.textAlign = "center";
      box.style.direction = "ltr";
    }

    if (el.id === "mCaseNum" || el.classList.contains("caseNumber")) {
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

  const powerInputs = powerIds.map(id => document.getElementById(id)).filter(Boolean);
  if (powerInputs.length === 3 && !powerInputs.some(el => el.closest(".hidden"))) {
    const labels = {
      pPowerNum: "رقم التوكيل",
      pPowerLetter: "حرف التوكيل",
      pPowerYear: "سنة التوكيل"
    };

    const row = document.createElement("div");
    row.className = "print-field-value print-power-row";

    powerIds.forEach(id => {
      const inp = document.getElementById(id);
      if (!inp) return;
      const valText = (inp.value || "").trim() || "—";

      const item = document.createElement("div");
      item.className = "print-power-item";

      const lbl = document.createElement("div");
      lbl.className = "print-power-lbl";
      lbl.textContent = labels[id];

      const val = document.createElement("div");
      val.className = "print-power-val";
      val.textContent = valText;

      item.appendChild(lbl);
      item.appendChild(val);
      row.appendChild(item);
    });

    const firstInp = document.getElementById("pPowerNum");
    const powerContainer =
      firstInp?.closest(".power-row, .power-row-3") ||
      firstInp?.closest(".inline-field") ||
      firstInp;
    powerInputs.forEach(inp => {
      const host = inp.closest(".power-row > div, #agentBox .grid-2 > div");
      if (host) host.classList.add("power-source-item");
    });
    if (powerContainer) {
      powerContainer.insertAdjacentElement("afterend", row);
    }
  }
}

function clearPrintValues() {
  document.querySelectorAll(".print-field-value, .print-power-row").forEach(n => n.remove());
  document.querySelectorAll(".power-source-item").forEach(el => el.classList.remove("power-source-item"));
}

function enforceWrapOnPrintFields(root) {
  const scope = root || document.getElementById("s2") || document;
  scope.querySelectorAll(
    "#selfBox input, #selfBox textarea, #selfBox select, " +
    "#agentBox input, #agentBox textarea, #agentBox select, " +
    "#agentTop input, #agentTop textarea, #agentTop select, " +
    "#mCaseNum, .caseNumber, .print-field-value"
  ).forEach(el => {
    el.style.whiteSpace = "pre-wrap";
    el.style.overflowWrap = "anywhere";
    el.style.wordBreak = "break-word";
    el.style.overflow = "visible";
    el.style.maxWidth = "100%";
    el.style.boxSizing = "border-box";
    if (el.tagName === "TEXTAREA" && typeof autoResizeTextarea === "function") {
      autoResizeTextarea(el);
    }
  });
}

function applyPrintBoxOrder(container) {
  if (!container) return () => {};

  const appType = document.getElementById("appType")?.value || "self";
  const orderIds = appType === "agent"
    ? ["bookingBox", "requestMetaBox", "agentTop", "agentBox"]
    : ["bookingBox", "requestMetaBox", "selfBox"];

  const presentNodes = orderIds
    .map(id => document.getElementById(id))
    .filter(el => el && container.contains(el) && !el.classList.contains("hidden"));

  if (presentNodes.length < 2) return () => {};

  const placeholders = presentNodes.map(el => {
    const ph = document.createComment("box-order-ph");
    el.parentNode.insertBefore(ph, el);
    return { el, ph };
  });

  const footer = container.querySelector(".hq-footer");
  presentNodes.forEach(el => {
    if (footer) {
      container.insertBefore(el, footer);
    } else {
      container.appendChild(el);
    }
  });

  return () => {
    placeholders.forEach(({ el, ph }) => {
      if (ph.parentNode) {
        ph.parentNode.insertBefore(el, ph);
        ph.remove();
      }
    });
  };
}

function collectRequestSnapshot() {
  const getVal = id => (document.getElementById(id)?.value || "").trim();
  const safeSelfName = (
    document.querySelector("#selfBox textarea")?.value ||
    (typeof applicantData !== "undefined" ? applicantData?.selfName : "") ||
    ""
  ).trim();
  const safeAgentClientName = (
    document.querySelector("#agentBox textarea")?.value ||
    (typeof applicantData !== "undefined" ? applicantData?.selfName : "") ||
    ""
  ).trim();

  return {
    bNum: getVal("bNum"),
    bDate: getVal("bDate"),
    mMix: getVal("mMix") || (document.getElementById("colO")?.value || "").trim(),
    reqNum: getVal("reqNum"),
    mCaseNum: getVal("mCaseNum"),
    appType: getVal("appType") || "self",
    pAgentName: getVal("pAgentName"),
    selfName: safeSelfName,
    mNid: getVal("mNid") || (document.getElementById("nid")?.value || "").trim(),
    mPhone: getVal("mPhone") || (document.getElementById("phone")?.value || "").trim(),
    pRegNum: getVal("pRegNum"),
    pRegType: getVal("pRegType"),
    pAgentId: getVal("pAgentId"),
    pAgency: getVal("pAgency"),
    pPowerNum: getVal("pPowerNum"),
    pPowerLetter: getVal("pPowerLetter"),
    pPowerYear: getVal("pPowerYear"),
    agentClientName: safeAgentClientName,
    agentClientNid: getVal("agentClientNid") || (document.getElementById("nid")?.value || "").trim(),
    agentPhone: getVal("agentPhone") || (document.getElementById("phone")?.value || "").trim()
  };
}

function getWatermarkLines(snapshot) {
  const snap = snapshot || collectRequestSnapshot();
  const appType = snap?.appType || "self";
  const turnVal = (
    snap?.bNum ||
    (typeof applicantData !== "undefined" ? applicantData?.bookingNumber : "") ||
    "-"
  ).toString().trim() || "-";

  const dateVal = (
    snap?.bDate ||
    (typeof applicantData !== "undefined" ? applicantData?.bookingDate : "") ||
    "-"
  ).toString().trim() || "-";

  const partyName = (
    appType === "agent" ? snap?.agentClientName : snap?.selfName
  ) || (typeof applicantData !== "undefined" ? applicantData?.selfName : "") || "-";

  return {
    line1: "نيابة الشئون الاقتصادية وغسل الاموال بالإسكندرية",
    line2: partyName,
    line3: `رقم الدور: ${turnVal}  |  تاريخ الحجز: ${dateVal}`
  };
}

function ensureWatermarkDom(container) {
  if (!container) return null;
  let layer = container.querySelector("#watermarkLayerPreview");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "watermarkLayerPreview";
    layer.className = "watermark-layer";
    layer.setAttribute("aria-hidden", "true");
    container.insertBefore(layer, container.firstChild);
  }
  return layer;
}

function renderWatermarkLayers(snapshot) {
  const wm = getWatermarkLines(snapshot);

  const l2 = document.getElementById("wmLine2");
  const l3 = document.getElementById("wmLine3");
  if (l2) l2.textContent = wm.line2;
  if (l3) l3.textContent = wm.line3;

  const container = document.querySelector("#s2 .container");
  const layer = document.getElementById("watermarkLayerPreview") || ensureWatermarkDom(container);
  if (!layer) return;

  const fullText = `${wm.line1}\n${wm.line2}\n${wm.line3}`;
  layer.replaceChildren();
  const isPdfMode = document.body.classList.contains("pdf-mode");
  layer.style.display = isPdfMode ? "grid" : "";
  layer.style.position = "absolute";
  layer.style.inset = "0";
  layer.style.zIndex = "1";
  layer.style.opacity = "0.14";
  layer.style.pointerEvents = "none";
  layer.style.gridTemplateColumns = "repeat(2, 1fr)";
  layer.style.gap = "26px 18px";
  layer.style.padding = "32px 16px";
  layer.style.alignContent = "center";

  for (let i = 0; i < 6; i++) {
    const item = document.createElement("div");
    item.className = "watermark-item";
    item.textContent = fullText;
    layer.appendChild(item);
  }
}

function updatePreviewWatermark() {
  renderWatermarkLayers(collectRequestSnapshot());
}

function getRequestPdfFilename(snapshot) {
  const snap = snapshot || collectRequestSnapshot();
  const isAgent = snap?.appType === "agent";
  const rawName = isAgent ? snap?.agentClientName : snap?.selfName;
  const cleanName = String(rawName || "")
    .replace(/[\/:*?"<>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const fallbackPart = String(snap?.bNum || "draft").replace(/[^\w-]/g, "_");
  const baseName = cleanName || (isAgent ? "الموكل" : "مقدم_الطلب") + "-" + fallbackPart;
  return `${baseName}.pdf`;
}

function ensureAcknowledgmentNote(container) {
  if (!container) return;
  document.querySelectorAll(".acknowledgment-sign-note").forEach(n => n.remove());
  document.querySelectorAll("#ackBox, .ack-box").forEach(el => {
    el.style.setProperty("display", "none", "important");
    el.classList.add("hidden");
  });
  const note = document.createElement("div");
  note.className = "acknowledgment-sign-note";
  note.dataset.patchGenerated = "1";
  note.style.marginTop = "10px";
  note.style.padding = "8px 12px";
  note.style.border = "1px solid #cbd5e1";
  note.style.borderRadius = "8px";
  note.style.background = "#f8fafc";
  note.style.textAlign = "left";
  note.style.fontWeight = "800";
  note.style.fontSize = "12.5px";
  note.style.color = "#003366";
  note.textContent = "المقر بما فيه / ........................................";
  const footer = container.querySelector(".hq-footer");
  if (footer) {
    container.insertBefore(note, footer);
  } else {
    container.appendChild(note);
  }
}

function cleanupAcknowledgmentNote(container) {
  if (!container) return;
  container.querySelectorAll('.acknowledgment-sign-note[data-patch-generated="1"]').forEach(n => n.remove());
  const ackBox = container.querySelector("#ackBox");
  if (ackBox) ackBox.style.display = "";
}

function applySinglePageFit(target) {
  if (!target) return () => {};
  const prevZoom = target.style.zoom;
  const prevTransform = target.style.transform;
  const prevWidth = target.style.width;

  target.style.zoom = "1";
  target.style.transform = "none";
  target.style.width = "100%";

  return () => {
    target.style.zoom = prevZoom;
    target.style.transform = prevTransform;
    target.style.width = prevWidth;
  };
}

async function downloadPreviewPdf() {
  if (typeof validatePreviewAgent === "function" && !validatePreviewAgent()) return;

  if (typeof html2pdf === "undefined") {
    alert("تعذر تحميل مكتبة حفظ PDF.");
    return;
  }

  const s1 = document.getElementById("s1");
  const s2 = document.getElementById("s2");
  const btn = document.getElementById("downloadPdfBtn");
  if (!s2) return;

  const snapshot = collectRequestSnapshot();
  const pdfFilename = getRequestPdfFilename(snapshot);
  const target = s2.querySelector(".container") || s2;

  if (typeof autoResizeAllTextareas === "function") {
    autoResizeAllTextareas(s2);
  }
  setPrintNoticesHidden(true);
  enforceWrapOnPrintFields(s2);
  renderWatermarkLayers(snapshot);
  ensureAcknowledgmentNote(target);

  const prevS1 = s1 ? s1.className : "";
  const prevS2 = s2.className;
  let restoreOrder = () => {};
  let restoreFit = () => {};

  try {
    if (s1) s1.classList.remove("active");
    s2.classList.add("active");
    if (btn) btn.style.display = "none";

    document.body.classList.add("pdf-mode");
    if (typeof buildPrintValues === "function") buildPrintValues();
    restoreOrder = applyPrintBoxOrder(target);
    restoreFit = applySinglePageFit(target);

    await new Promise(resolve => setTimeout(resolve, 250));

    const options = {
      margin: [5, 5, 5, 5],
      filename: pdfFilename,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        scrollY: 0,
        windowWidth: target.scrollWidth,
        onclone: (clonedDoc) => {
          clonedDoc.querySelectorAll("#s2 input, #s2 select, #s2 textarea, #s2 .power-source-item").forEach(el => {
            el.style.setProperty("display", "none", "important");
          });
        }
      },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait"
      }
    };

    await html2pdf().set(options).from(target).save();
  } catch (error) {
    console.error("PDF Error:", error);
    alert("حدث خطأ أثناء حفظ ملف PDF.");
  } finally {
    restoreFit();
    restoreOrder();
    cleanupAcknowledgmentNote(target);
    if (typeof clearPrintValues === "function") clearPrintValues();
    setPrintNoticesHidden(false);
    document.body.classList.remove("pdf-mode");
    if (btn) btn.style.display = "";
    if (s1) s1.className = prevS1;
    s2.className = prevS2;
  }
}

(function bindUnifiedPrintLifecycle() {
  let restorePrintFit = () => {};
  let restorePrintOrder = () => {};

  window.addEventListener("beforeprint", () => {
    const s2 = document.getElementById("s2");
    const target = s2?.querySelector(".container") || s2;
    setPrintNoticesHidden(true);
    buildPrintValues();
    if (typeof autoResizeAllTextareas === "function" && s2) {
      autoResizeAllTextareas(s2);
    }
    enforceWrapOnPrintFields(s2);
    renderWatermarkLayers(collectRequestSnapshot());
    ensureAcknowledgmentNote(target);
    restorePrintOrder = applyPrintBoxOrder(target);
    restorePrintFit = applySinglePageFit(target);
  });

  window.addEventListener("afterprint", () => {
    const s2 = document.getElementById("s2");
    const target = s2?.querySelector(".container") || s2;
    restorePrintFit();
    restorePrintOrder();
    restorePrintFit = () => {};
    restorePrintOrder = () => {};
    cleanupAcknowledgmentNote(target);
    clearPrintValues();
    setPrintNoticesHidden(false);
  });
})();
