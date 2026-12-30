
// var API_ENDPOINT = "/api/reservations";

// function buildQrPayload(data) {
//   var dateText = (data.dayName ? data.dayName + " - " : "") + data.date;
//   var lines = [
//     "حالة الطلب: " + data.requestType,
//     "تاريخ الحجز: " + dateText,
//     "رقم الدور: " + data.queueNumber
//   ];
//   if (data.inspectionNumber) {
//     lines.push("رقم الفحص: " + data.inspectionNumber);
//   }
//   return lines.join(" | ");
// }

// function renderReceiptQr(data) {
//   var container = document.getElementById("qrContainer");
//   var summary = document.getElementById("qrSummaryText");
//   var payload = buildQrPayload(data);
//   summary.textContent = payload;

//   var encoded = encodeURIComponent(payload);
//   var imgUrl = "https://api.qrserver.com/v1/create-qr-code/?size=148x148&margin=2&data=" + encoded;

//   container.innerHTML = "";
//   var img = document.createElement("img");
//   img.alt = "QR Code";
//   img.width = 144;
//   img.height = 144;
//   img.style.display = "block";
//   img.style.borderRadius = "6px";
//   img.src = imgUrl;
//   img.onerror = function () {
//     container.innerHTML =
//       '<div style="font-size:0.75rem;color:#07263f;border:1px dashed #0b3b60;padding:8px;border-radius:6px;">يتطلب اتصالاً بالإنترنت لتوليد صورة QR<br/>' +
//       payload +
//       "</div>";
//   };
//   container.appendChild(img);
// }

// function goToStep(stepId) {
//   var map = {
//     welcome: "nav-welcome",
//     choice: "nav-choice",
//     new: "nav-new",
//     reg: "nav-reg",
//     receipt: "nav-receipt"
//   };
//   var radioId = map[stepId] || "nav-welcome";
//   var radio = document.getElementById(radioId);
//   if (radio) radio.checked = true;

//   var steps = document.querySelectorAll(".step");
//   for (var i = 0; i < steps.length; i++) {
//     steps[i].style.display = "none";
//   }
//   var targetMap = {
//     welcome: "stepWelcome",
//     choice: "stepChoice",
//     new: "stepForm",
//     reg: "stepForm",
//     receipt: "stepReceipt"
//   };
//   var target = document.getElementById(targetMap[stepId] || "stepWelcome");
//   if (target) target.style.display = "block";
// }

// function getSelectedType() {
//   return document.getElementById("nav-reg").checked ? "طلب سابق" : "طلب جديد";
// }

// function normalizeDigits(str) {
//   var arabicMap = {
//     "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
//     "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
//     "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
//     "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9"
//   };
//   return String(str || "").replace(/[٠-٩۰-۹]/g, function (d) {
//     return arabicMap[d] || d;
//   }).trim();
// }

// function handleIdInput(el) {
//   el.value = normalizeDigits(el.value).replace(/\D/g, "").slice(0, 14);
// }

// function handlePhoneInput(el) {
//   el.value = normalizeDigits(el.value).replace(/\D/g, "").slice(0, 11);
// }

// function clearError() {
//   var errorBox = document.getElementById("errorBox");
//   errorBox.style.display = "none";
//   errorBox.textContent = "";
// }

// function showError(msg) {
//   var errorBox = document.getElementById("errorBox");
//   errorBox.textContent = msg;
//   errorBox.style.display = "block";
// }

// function resetFormState() {
//   clearError();
//   var input = document.getElementById("nationalId");
//   if (input) input.value = "";
//   var phoneInput = document.getElementById("phoneNumber");
//   if (phoneInput) phoneInput.value = "";
//   var submitBtn = document.getElementById("submitBtn");
//   if (submitBtn) {
//     submitBtn.disabled = false;
//     submitBtn.textContent = "تأكيد الحجز وإصدار الإيصال";
//   }
// }

// function startNewBooking() {
//   resetFormState();
//   document.getElementById("rQueue").textContent = "-";
//   document.getElementById("rDate").textContent = "";
//   document.getElementById("rType").textContent = "";
//   document.getElementById("rNationalId").textContent = "";
//   document.getElementById("rPhone").textContent = "";
//   document.getElementById("rInspection").textContent = "";
//   document.getElementById("inspectionRow").style.display = "none";
//   document.getElementById("qrContainer").innerHTML = "";
//   document.getElementById("qrSummaryText").textContent = "";
// }

// function renderReceipt(data) {
//   document.getElementById("rQueue").textContent = data.queueNumber;
//   document.getElementById("rDate").textContent = (data.dayName ? data.dayName + " - " : "") + data.date;
//   document.getElementById("rType").textContent = data.requestType;
//   document.getElementById("rNationalId").textContent = data.nationalId;
//   document.getElementById("rPhone").textContent = data.phoneNumber || "";

//   var inspectionRow = document.getElementById("inspectionRow");
//   var rInspection = document.getElementById("rInspection");
//   var isPreviousRequest = data.requestType === "طلب سابق" || data.requestType === "طلب مسجل";
//   if (isPreviousRequest && data.inspectionNumber) {
//     rInspection.textContent = data.inspectionNumber;
//     inspectionRow.style.display = "flex";
//   } else {
//     rInspection.textContent = "";
//     inspectionRow.style.display = "none";
//   }

//   renderReceiptQr(data);
//   goToStep("receipt");
// }

// function submitBooking() {
//   clearError();

//   var selectedType = getSelectedType();
//   var input = document.getElementById("nationalId");
//   var nationalId = normalizeDigits(input.value).replace(/\D/g, "");
//   if (!/^\d{14}$/.test(nationalId)) {
//     showError("برجاء إدخال رقم قومي صحيح مكون من 14 رقماً.");
//     return;
//   }

//   var phoneInput = document.getElementById("phoneNumber");
//   var phoneNumber = normalizeDigits(phoneInput ? phoneInput.value : "").replace(/\D/g, "");
//   if (!/^01[0125]\d{8}$/.test(phoneNumber)) {
//     showError("برجاء إدخال رقم تليفون مصري صحيح مكون من 11 رقماً (يبدأ بـ 010 أو 011 أو 012 أو 015).");
//     return;
//   }

//   var submitBtn = document.getElementById("submitBtn");
//   submitBtn.disabled = true;
//   submitBtn.textContent = "جاري التحقق والحجز...";

//   var headers = { "Content-Type": "application/json" };

//   fetch(API_ENDPOINT, {
//     method: "POST",
//     headers: headers,
//     body: JSON.stringify({
//       nationalId: nationalId,
//       phoneNumber: phoneNumber,
//       requestType: selectedType
//     })
//   })
//     .then(function (res) { return res.json(); })
//     .then(function (data) {
//       if (!data.ok) {
//         showError(data.message || "تعذر إتمام الحجز.");
//         return;
//       }
//       renderReceipt(data);
//     })
//     .catch(function () {
//       showError("حدث خطأ في الاتصال بالخادم. برجاء المحاولة مرة أخرى.");
//     })
//     .finally(function () {
//       submitBtn.disabled = false;
//       submitBtn.textContent = "تأكيد الحجز وإصدار الإيصال";
//     });
// }

// goToStep("welcome");


var API_ENDPOINT = "/api/reservations";

function goToStep(stepId) {
  var map = {
    welcome: "nav-welcome",
    choice: "nav-choice",
    new: "nav-new",
    reg: "nav-reg",
    receipt: "nav-receipt"
  };

  var radioId = map[stepId] || "nav-welcome";
  var radio = document.getElementById(radioId);

  if (radio) radio.checked = true;

  var steps = document.querySelectorAll(".step");
  for (var i = 0; i < steps.length; i++) {
    steps[i].style.display = "none";
  }

  var targetMap = {
    welcome: "stepWelcome",
    choice: "stepChoice",
    new: "stepForm",
    reg: "stepForm",
    receipt: "stepReceipt"
  };

  var target = document.getElementById(targetMap[stepId] || "stepWelcome");
  if (target) target.style.display = "block";

  // إظهار قائمة نوع الخدمة للطلب السابق فقط
  var serviceField = document.getElementById("serviceTypeField");
  if (serviceField) {
    serviceField.style.display = stepId === "reg" ? "block" : "none";
  }
}

function getSelectedType() {
  return document.getElementById("nav-reg").checked
    ? "طلب سابق"
    : "طلب جديد";
}

function normalizeDigits(str) {
  var arabicMap = {
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4",
    "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4",
    "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9"
  };

  return String(str || "").replace(/[٠-٩۰-۹]/g, function (d) {
    return arabicMap[d] || d;
  }).trim();
}

// function handleIdInput(el) {
//   el.value = normalizeDigits(el.value).replace(/\D/g, "").slice(0, 14);
// }
// function handleIdInput(el) {
//   var value = normalizeDigits(el.value).toUpperCase();
//   value = value.replace(/[^A-Z0-9]/g, "");

//   if (/^[A-Z]/.test(value)) {
//     el.value = value;
//   } else {
//     el.value = value.replace(/\D/g, "").slice(0, 14);
//   }
// }
function handleIdInput(el) {
  var value = normalizeDigits(el.value).toUpperCase();

  value = value.replace(/[^A-Z0-9\u0600-\u06FF]/g, "");

  if (/^[A-Z\u0600-\u06FF]/.test(value)) {
    el.value = value.slice(0, 30);
  } else {
    el.value = value.replace(/\D/g, "").slice(0, 14);
  }
}

function handlePhoneInput(el) {
  el.value = normalizeDigits(el.value).replace(/\D/g, "").slice(0, 11);
}

function clearError() {
  var errorBox = document.getElementById("errorBox");
  errorBox.style.display = "none";
  errorBox.textContent = "";
}

function showError(msg) {
  var errorBox = document.getElementById("errorBox");
  errorBox.textContent = msg;
  errorBox.style.display = "block";
}

function resetFormState() {
  clearError();

  var input = document.getElementById("nationalId");
  if (input) input.value = "";

  var phoneInput = document.getElementById("phoneNumber");
  if (phoneInput) phoneInput.value = "";

  var serviceInput = document.getElementById("serviceType");
  if (serviceInput) serviceInput.value = "";

  var submitBtn = document.getElementById("submitBtn");
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = "تأكيد الحجز وإصدار الإيصال";
  }
}

function startNewBooking() {
  resetFormState();

  document.getElementById("rQueue").textContent = "-";
  document.getElementById("rDate").textContent = "";
  document.getElementById("rType").textContent = "";
  document.getElementById("rNationalId").textContent = "";
  document.getElementById("rPhone").textContent = "";
  document.getElementById("rInspection").textContent = "";
  document.getElementById("inspectionRow").style.display = "none";

  document.getElementById("rService").textContent = "";
  document.getElementById("serviceRow").style.display = "none";
}

function renderReceipt(data, selectedService) {
  document.getElementById("rQueue").textContent = data.queueNumber;
  document.getElementById("rDate").textContent =
    (data.dayName ? data.dayName + " - " : "") + data.date;
  var watermarkText =
  "نيابة الشئون الاقتصادية وغسل الأموال بالإسكندرية\n" +
  "رقم الدور: " + data.queueNumber + "\n" +
  "التاريخ: " + data.date;

["watermarkText", "watermarkText2", "watermarkText3", "watermarkText4"]
  .forEach(function (id) {
    document.getElementById(id).textContent = watermarkText;
  });
  document.getElementById("rType").textContent = data.requestType;
  // document.getElementById("rNationalId").textContent = data.nationalId;
  document.getElementById("rNationalId").textContent = data.nationalId;

var nationalIdLabel = document.getElementById("rNationalId")
  .previousElementSibling;

if (nationalIdLabel) {
  nationalIdLabel.textContent = /^[A-Z]\d{6}$/.test(
    String(data.nationalId).toUpperCase().trim()
  ) ? "رقم جواز السفر" : "الرقم القومي";
}
  document.getElementById("rPhone").textContent = data.phoneNumber || "";

  var inspectionRow = document.getElementById("inspectionRow");
  var rInspection = document.getElementById("rInspection");

  var isPreviousRequest =
    data.requestType === "طلب سابق" ||
    data.requestType === "طلب مسجل";

  if (isPreviousRequest && data.inspectionNumber) {
    rInspection.textContent = data.inspectionNumber;
    inspectionRow.style.display = "flex";
  } else {
    rInspection.textContent = "";
    inspectionRow.style.display = "none";
  }

  // إظهار نوع الخدمة في الإيصال للطلب السابق فقط
  var serviceRow = document.getElementById("serviceRow");
  var rService = document.getElementById("rService");

  if (isPreviousRequest && selectedService) {
    rService.textContent = selectedService;
    serviceRow.style.display = "flex";
  } else {
    rService.textContent = "";
    serviceRow.style.display = "none";
  }

  goToStep("receipt");
}

function submitBooking() {
  clearError();

  var selectedType = getSelectedType();

  var serviceInput = document.getElementById("serviceType");
  var serviceType = serviceInput ? serviceInput.value : "";

  // التحقق من اختيار نوع الخدمة للطلب السابق
  if (selectedType === "طلب سابق" && !serviceType) {
    showError("برجاء اختيار نوع الخدمة.");
    return;
  }

  var input = document.getElementById("nationalId");
  // var nationalId = normalizeDigits(input.value).replace(/\D/g, "");
var nationalId = normalizeDigits(input.value).toUpperCase().trim();

  // if (!/^\d{14}$/.test(nationalId)) {
  //   showError("برجاء إدخال رقم قومي صحيح مكون من 14 رقماً.");
  //   return;
  var isNationalId = /^\d{14}$/.test(nationalId);

var isPassport = /^[A-Z0-9]+$/.test(nationalId) &&
                 /[A-Z]/.test(nationalId);

if (!isNationalId && !isPassport) {
  showError("برجاء إدخال رقم قومي صحيح مكون من 14 رقماً أو رقم جواز سفر صحيح.");
  return;
}
  

  var phoneInput = document.getElementById("phoneNumber");
  var phoneNumber = normalizeDigits(
    phoneInput ? phoneInput.value : ""
  ).replace(/\D/g, "");

  if (!/^01[0125]\d{8}$/.test(phoneNumber)) {
    showError("برجاء إدخال رقم تليفون مصري صحيح مكون من 11 رقماً (يبدأ بـ 010 أو 011 أو 012 أو 015).");
    return;
  }

  var submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "جاري التحقق والحجز...";

  var headers = { "Content-Type": "application/json" };

  fetch(API_ENDPOINT, {
    method: "POST",
    headers: headers,
    body: JSON.stringify({
      nationalId: nationalId,
      phoneNumber: phoneNumber,
      requestType: selectedType,
      serviceType: selectedType === "طلب سابق" ? serviceType : ""
    })
  })
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (!data.ok) {
        showError(data.message || "تعذر إتمام الحجز.");
        return;
      }

      renderReceipt(data, serviceType);
    })
    .catch(function () {
      showError("حدث خطأ في الاتصال بالخادم. برجاء المحاولة مرة أخرى.");
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "تأكيد الحجز وإصدار الإيصال";
    });
}

goToStep("welcome");
