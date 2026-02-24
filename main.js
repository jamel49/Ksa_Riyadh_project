// إخفاء الرسالة الترحيبية بعد 4 ثوانٍ
window.onload = function() {
  setTimeout(function() {
    let welcome = document.getElementById("welcome-msg");
    if (welcome) welcome.classList.add("hidden");
  }, 4000);
};

function openNav() { document.getElementById("mySidebar").style.width = "250px"; }

function closeNav() { document.getElementById("mySidebar").style.width = "0"; }

function toggleChat() {
  let chat = document.getElementById("chat-box");
  chat.style.display = (chat.style.display === "block") ? "none" : "block";
}

function botAsk(type) {
  let msgArea = document.getElementById("chat-messages");
  let bubble = document.createElement("div");
  bubble.style.cssText = "background:#f4f4f4; padding:12px; border-radius:15px; margin-bottom:12px; border-right:4px solid #A36AB8; color:#333; font-weight:bold;";
  
  if (type === 'history') {
    bubble.innerHTML = "<b>طويق🤖:</b>اهلا وسهلا نورت منطقة الرياض ..الدرعية غنية بالتراث، لا تفوت زيارة حي الطريف بالدرعية .";
  } else {
    bubble.innerHTML = "<b>طويق🤖:</b> اتفق معاك الوناسه شيء اساسي في الرياض للترفيه، استمتع بفعاليات بوليفارد سيتي والقدية !";
  }
  msgArea.appendChild(bubble);
  msgArea.scrollTop = msgArea.scrollHeight;
}
// 🔵 رسالة المدن فقط (مستبعد منها index.html)
window.addEventListener("DOMContentLoaded", function() {
  
  // نجيب اسم الملف
  let pageName = window.location.pathname.split("/").pop();
  
  // لو الصفحة الرئيسية لا نشتغل
  if (pageName === "index.html" || pageName === "") return;
  
  let title = document.querySelector("h1");
  if (!title) return;
  
  // زر الرسالة
  let btn = document.createElement("button");
  btn.textContent = "📩 رسالة من المدينة";
  btn.style.cssText = `
    padding:8px 15px;
    background:#6F3F6F;
    color:white;
    border:none;
    border-radius:20px;
    cursor:pointer;
    margin:15px 0;
  `;
  
  // الصندوق (ثابت الحجم — ما يكبر)
  let box = document.createElement("div");
  box.style.cssText = `
    background:#8E5C8E;
    color:white;
    padding:15px;
    border-radius:15px;
    margin:10px 0;
    font-weight:bold;
    display:none;
  `;
  
  box.textContent = `أهلاً بكم في ${title.innerText}`;
  
  btn.addEventListener("click", function() {
    
    box.style.display = "block";
    
    // يقفل بعد 3ثواني
    setTimeout(() => {
      box.style.display = "none";
    }, 5000);
    
  });
  
  // نحطه بعد العنوان مباشرة
  title.insertAdjacentElement("afterend", btn);
  btn.insertAdjacentElement("afterend", box);
  
});