
function createDesign() {
  const prompt = document.getElementById("designPrompt");

  if (!prompt || !prompt.value.trim()) {
    alert("اكتب وصف التصميم أولاً");
    return;
  }

  alert("تم استلام طلبك! سيتم تفعيل الذكاء الاصطناعي بعد ربط الخدمة.");
}

function createVideo() {
  alert("ميزة إنشاء الفيديو قيد التجهيز.");
}
