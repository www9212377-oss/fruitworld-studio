
function createDesign() {
  const prompt = document.getElementById("designPrompt").value.trim();
  const result = document.getElementById("result");

  if (!prompt) {
    result.textContent = "اكتب وصف التصميم أولاً.";
    return;
  }

  result.textContent = "تم استلام طلب التصميم: " + prompt +
    " — ربط خدمة إنشاء الصور بالذكاء الاصطناعي مطلوب لتوليد الصورة.";
}

function createVideo() {
  const prompt = document.getElementById("designPrompt").value.trim();
  const result = document.getElementById("result");

  if (!prompt) {
    result.textContent = "اكتب وصف الفيديو أولاً.";
    return;
  }

  result.textContent = "تم استلام طلب الفيديو: " + prompt +
    " — ربط خدمة إنشاء الفيديو بالذكاء الاصطناعي مطلوب لإنتاج الفيديو.";
}
