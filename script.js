/* ZENVIX CODE SCHOOL — uch faylli versiya
   Firebase sozlamalari shu yerda. Firebase ishlamasa, platforma localStorage bilan ishlashda davom etadi. */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD6OmooG2cEnZxge_EWl6ioPkpOMTCSTog",
  authDomain: "zenvix-code-school.firebaseapp.com",
  projectId: "zenvix-code-school",
  storageBucket: "zenvix-code-school.firebasestorage.app",
  messagingSenderId: "136324009800",
  appId: "1:136324009800:web:3e7155a12610913a6cad7d",
  measurementId: "G-QBEJWSS39L"
};

const courses = [
 {id:"html",title:"HTML asoslari",tag:"FRONTEND",category:"frontend",icon:"🌐",color:"#765bff",level:"Boshlang‘ich",lessons:5,time:"2 soat",desc:"Veb sahifalarning tuzilishini noldan o‘rgan.",lessonsData:[
  ["HTML nima?","HTML — veb sahifa tuzilishini belgilaydigan belgilash tili. Brauzer HTML kodini o‘qib, sahifani ko‘rsatadi.","<h1>Salom, dunyo!</h1>\n<p>Bu mening birinchi sahifam.</p>"],
  ["HTML hujjat tuzilishi","Har bir HTML hujjat doctype, html, head va body qismlaridan tashkil topadi.","<!doctype html>\n<html>\n<head><title>Mening sahifam</title></head>\n<body><h1>Salom!</h1></body>\n</html>"],
  ["Matn teglari","h1–h6 sarlavhalar, p paragraf, strong muhim matn va em urg‘u berilgan matn uchun ishlatiladi.","<h1>Katta sarlavha</h1>\n<p>Oddiy paragraf.</p>\n<strong>Muhim matn</strong>"],
  ["Havola va rasmlar","a tegi havola, img tegi esa rasm qo‘shish uchun ishlatiladi. Rasmga alt matn yozish foydali.","<a href=\"https://example.com\">Saytga o‘tish</a>\n<img src=\"rasm.jpg\" alt=\"Tabiat manzarasi\">"],
  ["Ro‘yxatlar va formalar","ul va ol ro‘yxat, li element, form esa foydalanuvchi ma’lumotini olish uchun ishlatiladi.","<ul><li>HTML</li><li>CSS</li></ul>\n<form><input placeholder=\"Ismingiz\"><button>Yuborish</button></form>"]
 ]},
 {id:"css",title:"CSS dizayn",tag:"FRONTEND",category:"frontend",icon:"🎨",color:"#20b9d4",level:"Boshlang‘ich",lessons:4,time:"2.5 soat",desc:"Saytlarni rang, joylashuv va animatsiyalar bilan bezat.",lessonsData:[
  ["CSS bilan tanishuv","CSS HTML elementlarining ko‘rinishini boshqaradi. Uni alohida faylga yozish mumkin.","h1 {\n  color: purple;\n  font-size: 32px;\n}"],
  ["Ranglar va shriftlar","color matn rangini, background fonni, font-family esa shrift turini belgilaydi.","body {\n  color: #202040;\n  background: #f4f5ff;\n  font-family: Arial, sans-serif;\n}"],
  ["Box model","Har bir element content, padding, border va margin qismlaridan iborat.",".card {\n  padding: 20px;\n  border: 1px solid #ddd;\n  margin: 12px;\n}"],
  ["Flexbox","Flexbox elementlarni qator yoki ustun bo‘yicha joylashtirishga yordam beradi.",".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}"]
 ]},
 {id:"js",title:"JavaScript",tag:"DASTURLASH",category:"programming",icon:"⚡",color:"#d9a72d",level:"Boshlang‘ich",lessons:5,time:"4 soat",desc:"Veb sahifalarga interaktivlik va mantiq qo‘sh.",lessonsData:[
  ["JavaScript nima?","JavaScript veb sahifaga harakat va interaktivlik qo‘shadi. U brauzerda ham ishlaydi.","console.log('Salom, Zenvix!');"],
  ["O‘zgaruvchilar","let va const qiymat saqlash uchun ishlatiladi. const qayta qiymat berilmaydigan o‘zgaruvchi uchun.","const name = 'Ali';\nlet age = 14;\nconsole.log(name, age);"],
  ["Ma’lumot turlari","String — matn, number — son, boolean — rost/yolg‘on qiymat.","const title = 'Zenvix';\nconst score = 100;\nconst active = true;"],
  ["Shart operatorlari","if/else shartga qarab turli kodlarni bajaradi.","const score = 85;\nif (score >= 60) {\n  console.log('O‘tdingiz!');\n} else {\n  console.log('Yana urinib ko‘ring');\n}"],
  ["Funksiyalar","Funksiya qayta ishlatiladigan kod blokidir.","function greet(name) {\n  return 'Salom, ' + name;\n}\nconsole.log(greet('Zenvix'));"]
 ]},
 {id:"react",title:"React asoslari",tag:"FRONTEND",category:"frontend",icon:"⚛️",color:"#31bce0",level:"O‘rta",lessons:4,time:"5 soat",desc:"Komponentlar yordamida zamonaviy interfeyslar yarat.",lessonsData:[
  ["React bilan tanishuv","React foydalanuvchi interfeyslarini komponentlar orqali yaratish kutubxonasi.","function Welcome() {\n  return <h1>Salom, React!</h1>;\n}"],
  ["Komponentlar","Komponent — interfeysning qayta ishlatiladigan kichik qismi.","function Button() {\n  return <button>Bosish</button>;\n}"],
  ["Props","Props ota komponentdan bola komponentga ma’lumot uzatadi.","function Hello({ name }) {\n  return <h2>Salom, {name}!</h2>;\n}"],
  ["State","State komponent ichidagi o‘zgaruvchan holatni saqlaydi.","const [count, setCount] = useState(0);"]
 ]},
 {id:"python",title:"Python dasturlash",tag:"DASTURLASH",category:"programming",icon:"🐍",color:"#39b78c",level:"Boshlang‘ich",lessons:4,time:"3.5 soat",desc:"Oson sintaksisli Python bilan dasturlash mantiqini o‘rgan.",lessonsData:[
  ["Python nima?","Python sodda sintaksisli, ko‘p sohalarda ishlatiladigan dasturlash tilidir.","print('Salom, dunyo!')"],
  ["O‘zgaruvchilar","Qiymatlarni nomlangan o‘zgaruvchilarda saqlash mumkin.","name = 'Zenvix'\nscore = 100\nprint(name, score)"],
  ["Shartlar","if, elif va else shartlar bilan ishlaydi.","age = 16\nif age >= 16:\n    print('Xush kelibsiz')\nelse:\n    print('Keyinroq urinib ko‘ring')"],
  ["Sikllar","for va while takrorlanuvchi amallarni bajaradi.","for number in range(1, 6):\n    print(number)"]
 ]},
 {id:"uiux",title:"UI/UX dizayn",tag:"DIZAYN",category:"design",icon:"🪄",color:"#e28bb6",level:"Boshlang‘ich",lessons:3,time:"2 soat",desc:"Qulay, tushunarli va chiroyli interfeyslar loyihala.",lessonsData:[
  ["UI va UX farqi","UI — interfeys ko‘rinishi, UX — undan foydalanish tajribasi.","Maqsad: foydalanuvchi kerakli ishni oson bajarsin."],
  ["Ranglar uyg‘unligi","Ranglar kontrasti va izchil palitra dizaynni tushunarli qiladi.","Asosiy rang + yordamchi rang + neytral rang."],
  ["Makет va prototip","Avval sahifa tuzilishini rejalashtir, so‘ng prototipni sinab ko‘r.","Header → Main content → Footer"]
 ]},
 {id:"git",title:"Git va GitHub",tag:"DASTURLASH",category:"programming",icon:"🔀",color:"#ed8958",level:"O‘rta",lessons:3,time:"2 soat",desc:"Kod versiyalarini boshqarish va loyihalarni ulashishni o‘rgan.",lessonsData:[
  ["Git nima?","Git koddagi o‘zgarishlar tarixini saqlaydigan versiya boshqaruv tizimi.","git init\ngit status"],
  ["Commit","Commit loyihadagi o‘zgarishlar holatini tarixga yozadi.","git add .\ngit commit -m \"Birinchi commit\""],
  ["GitHub","GitHub Git repozitoriyalarini internetda saqlash va hamkorlik qilish platformasi.","git remote add origin REPOSITORY_URL\ngit push -u origin main"]
 ]},
 {id:"web",title:"Web loyiha yaratish",tag:"FRONTEND",category:"frontend",icon:"🚀",color:"#8e7cff",level:"O‘rta",lessons:4,time:"4 soat",desc:"HTML, CSS va JavaScript yordamida to‘liq mini sayt yarat.",lessonsData:[
  ["Loyihani rejalash","Maqsad, auditoriya va sahifa bo‘limlarini oldindan belgila.","Maqsad → Tuzilma → Dizayn → Kod → Sinov"],
  ["HTML tuzilma","Sayt uchun header, main, section va footer bo‘limlarini yarat.","<header>Logo</header>\n<main><section>Kontent</section></main>\n<footer>Pastki qism</footer>"],
  ["CSS bezak","Rang, oraliq, shrift va moslashuvchan joylashuvni sozla.",".layout { max-width: 1100px; margin: auto; }"],
  ["JavaScript bilan jonlantirish","Tugmalar va foydalanuvchi harakatlariga javob beruvchi kod yoz.","document.querySelector('button').addEventListener('click', () => alert('Salom!'));"]
 ]}
];

const quizzes = {
 html:[["HTML nimani anglatadi?",["HyperText Markup Language","HighText Machine Language","Home Tool Markup Language"],0,"HTML veb sahifa tuzilishini belgilaydigan belgilash tilidir."],["Sarlavha uchun qaysi teg ishlatiladi?",["<p>","<h1>","<img>"],1,"h1 eng yuqori darajadagi sarlavha tegi."],["Havola yaratish tegi qaysi?",["<a>","<linkto>","<href>"],0,"a tegi href atributi bilan havola yaratadi."],["Rasm uchun qaysi teg kerak?",["<picturetext>","<image>","<img>"],2,"img tegi rasm ko‘rsatadi."],["Paragraf tegi qaysi?",["<p>","<text>","<para>"],0,"p tegi paragraf uchun ishlatiladi."]],
 css:[["CSS nima uchun kerak?",["Ma’lumot saqlash","Sahifani bezash","Server yaratish"],1,"CSS sahifaning ko‘rinishini boshqaradi."],["Matn rangini qaysi xususiyat o‘zgartiradi?",["font-size","background","color"],2,"color matn rangini belgilaydi."],["Element ichki oralig‘i qaysi?",["padding","margin","gap"],0,"padding — chegara bilan kontent orasidagi ichki bo‘shliq."],["Flexbox qanday yoqiladi?",["position:flex","display:flex","flex:true"],1,"display:flex elementni flex konteyner qiladi."],["Burchakni yumaloqlash xususiyati?",["corner","border-radius","round"],1,"border-radius burchaklarni yumaloqlaydi."]],
 js:[["O‘zgarmas qiymat uchun qaysi kalit so‘z?",["var","let","const"],2,"const bilan e’lon qilingan o‘zgaruvchiga qayta qiymat berib bo‘lmaydi."],["Konsolga chiqarish usuli?",["console.log()","print()","echo()"],0,"Brauzer JavaScript konsolida console.log ishlatiladi."],["Funksiya e’lon qilish kalit so‘zi?",["make","function","method"],1,"function yangi funksiya e’lon qiladi."],["Qaysi qiymat mantiqiy turga kiradi?",["'true'","42","true"],2,"true — boolean qiymat."],["Tenglikni qat’iy tekshirish operatori?",["=","==","==="],2,"=== qiymat va turini birga tekshiradi."]]
};

let state = {user:null, completed:{}, saved:[], points:0, quizDone:[], theme:"dark"};
let firebaseAuth=null, firestore=null, authMode="login", currentQuiz=null, quizIndex=0, quizScore=0;
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const localKey="zenvix-school-state-v1";

function loadLocal(){try{const x=JSON.parse(localStorage.getItem(localKey)||"{}");state={...state,...x};}catch(e){}}
function saveLocal(){localStorage.setItem(localKey,JSON.stringify({completed:state.completed,saved:state.saved,points:state.points,quizDone:state.quizDone,theme:state.theme}));}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600);}
function initFirebase(){
 try{
  if(!window.firebase||!FIREBASE_CONFIG.apiKey){console.info("Firebase SDK ulanmagan — mahalliy rejim ishlaydi.");return;}
  if(!firebase.apps.length)firebase.initializeApp(FIREBASE_CONFIG);
  firebaseAuth=firebase.auth();firestore=firebase.firestore();
  firebaseAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{});
  firebaseAuth.onAuthStateChanged(async user=>{state.user=user||null;if(user){await loadCloud();}renderDashboard();updateAuthButton();});
 }catch(err){console.warn("Firebase ulanishi:",err);toast("Firebase ulanmagan. Mahalliy rejim ishlayapti.");}
}
async function loadCloud(){
 if(!firestore||!state.user)return;
 try{const snap=await firestore.collection("users").doc(state.user.uid).get();if(snap.exists){const d=snap.data();state.completed=d.completed||state.completed;state.saved=d.saved||state.saved;state.points=d.points||state.points;state.quizDone=d.quizDone||state.quizDone;saveLocal();}}catch(e){console.warn("Cloud ma’lumotlari o‘qilmadi:",e);}
}
async function saveState(){
 saveLocal();
 if(firestore&&state.user){try{await firestore.collection("users").doc(state.user.uid).set({displayName:state.user.displayName||state.user.email||"O‘quvchi",completed:state.completed,saved:state.saved,points:state.points,quizDone:state.quizDone,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});}catch(e){console.warn("Cloud saqlash xatosi:",e);}}
 renderDashboard();
}
function updateAuthButton(){const b=$("#authOpen");if(state.user){b.textContent="Chiqish";b.onclick=logout;}else{b.textContent="Kirish";b.onclick=()=>openAuth("login");}}
async function logout(){if(firebaseAuth){try{await firebaseAuth.signOut();}catch(e){}}state.user=null;updateAuthButton();renderDashboard();toast("Hisobdan chiqdingiz.");}
function openAuth(mode="login"){$("#authModal").classList.remove("hidden");setAuthMode(mode);}
function closeModal(id){$("#"+id).classList.add("hidden");}
function setAuthMode(mode){authMode=mode;const reg=mode==="register";$("#authTitle").textContent=reg?"Yangi hisob yarating":"Hisobingizga kiring";$("#authSubtitle").textContent=reg?"Zenvix o‘quvchilar safiga qo‘shiling.":"O‘rganish safaringizni davom ettiring." ;$("#nameField").classList.toggle("hidden",!reg);$("#authName").required=reg;$("#authSubmit").textContent=reg?"Ro‘yxatdan o‘tish":"Kirish";$("#switchText").textContent=reg?"Hisobingiz bormi?":"Hisobingiz yo‘qmi?";$("#authSwitch").textContent=reg?"Kirish":"Ro‘yxatdan o‘tish";$("#authError").textContent="";}
async function handleAuth(e){e.preventDefault();const email=$("#authEmail").value.trim(),password=$("#authPassword").value,name=$("#authName").value.trim();$("#authError").textContent="";
 if(!firebaseAuth){toast("Firebase ulanishi yo‘q. Mehmon rejimida davom eting.");return;}
 const submit=$("#authSubmit");submit.disabled=true;submit.textContent="Kuting...";
 try{let cred;if(authMode==="register"){cred=await firebaseAuth.createUserWithEmailAndPassword(email,password);if(name)await cred.user.updateProfile({displayName:name});}else{cred=await firebaseAuth.signInWithEmailAndPassword(email,password);}state.user=cred.user;closeModal("authModal");toast("Muvaffaqiyatli kirildi!");}
 catch(err){$("#authError").textContent=authErrorText(err.code);}finally{submit.disabled=false;submit.textContent=authMode==="register"?"Ro‘yxatdan o‘tish":"Kirish";}
}
function authErrorText(code){const m={"auth/email-already-in-use":"Bu email avval ro‘yxatdan o‘tgan.","auth/invalid-email":"Email manzili noto‘g‘ri.","auth/weak-password":"Parol kamida 6 belgidan iborat bo‘lsin.","auth/user-not-found":"Bunday hisob topilmadi.","auth/wrong-password":"Parol noto‘g‘ri.","auth/invalid-credential":"Email yoki parol noto‘g‘ri.","auth/network-request-failed":"Internet aloqasini tekshiring."};return m[code]||"Xatolik yuz berdi. Firebase sozlamalarini tekshiring.";}
async function googleLogin(){if(!firebaseAuth){toast("Google kirishi uchun Firebase sozlangan bo‘lishi kerak.");return;}try{const p=new firebase.auth.GoogleAuthProvider();await firebaseAuth.signInWithPopup(p);closeModal("authModal");toast("Google orqali kirdingiz!");}catch(e){$("#authError").textContent=authErrorText(e.code);}}
async function guestLogin(){if(firebaseAuth){try{await firebaseAuth.signInAnonymously();closeModal("authModal");toast("Mehmon sifatida kirdingiz.");return;}catch(e){console.warn(e);}}state.user={displayName:"Mehmon",isAnonymous:true};closeModal("authModal");updateAuthButton();renderDashboard();toast("Mehmon rejimida davom etyapsiz.");}
function navigate(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#mainNav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(page==="dashboard")renderDashboard();}
function courseCard(c){const saved=state.saved.includes(c.id);const done=(state.completed[c.id]||[]).length;return `<article class="course-card"><div class="course-icon" style="background:${c.color}20">${c.icon}</div><span class="course-tag">${c.tag}</span><h3>${c.title}</h3><p>${c.desc}</p><div class="course-meta"><span>◉ ${c.level}</span><span>▤ ${c.lessons} dars</span></div><div class="course-actions"><button class="btn btn-primary" data-course="${c.id}">Kursni ochish →</button><button class="save-btn ${saved?"saved":""}" data-save="${c.id}" title="Saqlash">${saved?"♥":"♡"}</button></div>${done?`<div class="course-meta"><span>✓ ${done}/${c.lessons} dars bajarildi</span></div>`:""}</article>`;}
function renderCourses(){const target=$("#allCourses");const q=($("#courseSearch").value||"").toLowerCase();const filter=$(".filter.active")?.dataset.filter||"all";const list=courses.filter(c=>(filter==="all"||c.category===filter)&&(c.title+" "+c.desc).toLowerCase().includes(q));target.innerHTML=list.length?list.map(courseCard).join(""):'<div class="no-results">Mos kurs topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>';$("#courseCount").textContent=courses.length;$("#featuredCourses").innerHTML=courses.slice(0,4).map(courseCard).join("");}
function openCourse(id){const c=courses.find(x=>x.id===id);if(!c)return;const done=state.completed[id]||[];$("#lessonContent").innerHTML=`<span class="lesson-kicker">${c.tag} · ${c.level.toUpperCase()}</span><h2>${c.icon} ${c.title}</h2><p class="lesson-body">${c.desc}</p><div class="lesson-list">${c.lessonsData.map((l,i)=>`<button class="lesson-row" data-lesson="${id}:${i}"><span class="lesson-number">${done.includes(i)?"✓":String(i+1).padStart(2,"0")}</span><span><b>${l[0]}</b><small>${done.includes(i)?"Bajarilgan":"Darsni o‘rganish"}</small></span><span>→</span></button>`).join("")}</div><div class="lesson-actions"><span class="muted">${done.length}/${c.lessons} dars bajarildi</span><button class="btn btn-primary btn-small" data-lesson="${id}:0">Birinchi dars →</button></div>`;$("#lessonContent").querySelectorAll(".lesson-row").forEach(b=>b.addEventListener("click",()=>openLesson(id,+b.dataset.lesson.split(":")[1])));$("#lessonContent").querySelector(".lesson-actions button").addEventListener("click",()=>openLesson(id,0));$("#lessonModal").classList.remove("hidden");}
function openLesson(id,index){const c=courses.find(x=>x.id===id),l=c.lessonsData[index];if(!l)return;const done=(state.completed[id]||[]).includes(index);$("#lessonContent").innerHTML=`<span class="lesson-kicker">${c.title.toUpperCase()} · DARS ${index+1}/${c.lessons}</span><h2>${l[0]}</h2><div class="lesson-body"><p>${l[1]}</p><h3>Misol</h3><pre class="lesson-code"></pre><h3>Esda tuting</h3><p>Misolni Code Lab’da sinab ko‘ring va o‘zingiz ham kichik o‘zgarish kiriting. Amaliyot bilimni mustahkamlaydi.</p></div><div class="lesson-actions"><button class="btn btn-ghost btn-small" id="backLessons">← Darslar</button><button class="btn btn-primary btn-small" id="completeLesson">${done?"✓ Bajarilgan":"Darsni tugatdim ✓"}</button></div>`;$("#lessonContent .lesson-code").textContent=l[2];$("#backLessons").onclick=()=>openCourse(id);$("#completeLesson").onclick=async()=>{if(!state.completed[id])state.completed[id]=[];if(!state.completed[id].includes(index)){state.completed[id].push(index);state.points+=10;await saveState();toast("+10 ball! Dars bajarildi.");}else toast("Bu dars avval bajarilgan.");openCourse(id);};}
function renderDashboard(){const user=state.user;const name=user?.displayName||user?.email?.split("@")[0]||(user?.isAnonymous?"Mehmon":"o‘quvchi");$("#welcomeName").textContent=`Salom, ${name}! 👋`;$("#userPill").textContent=user?`👤 ${name}`:"👤 Mehmon";$("#totalPoints").textContent=state.points||0;const completed=Object.values(state.completed).reduce((a,x)=>a+x.length,0);$("#completedLessons").textContent=completed;const achievements=[completed>=1,completed>=5,completed>=10,(state.points||0)>=50,state.quizDone.length>=1];$("#achievementCount").textContent=achievements.filter(Boolean).length;const total=courses.reduce((a,c)=>a+c.lessons,0),percent=Math.round(completed/total*100);$("#overallPercent").textContent=percent+"%";$("#overallProgress").style.width=percent+"%";$("#courseProgressList").innerHTML=courses.slice(0,5).map(c=>{const n=(state.completed[c.id]||[]).length;return `<div class="progress-row"><span>${c.icon} ${c.title}</span><span>${n}/${c.lessons}</span></div>`;}).join("");const ach=[["🌱","Birinchi qadam","1 ta darsni tugat",completed>=1],["📘","Faol o‘quvchi","5 ta darsni tugat",completed>=5],["🚀","Bilim izlovchi","10 ta darsni tugat",completed>=10],["⭐","Yulduz","50 ball to‘pla",(state.points||0)>=50],["🧠","Sinovchi","1 ta testni tugat",state.quizDone.length>=1]];$("#achievementList").innerHTML=ach.map(a=>`<div class="achievement ${a[3]?"":"locked"}"><span>${a[0]}</span><div><b>${a[1]}</b><small>${a[2]}</small></div></div>`).join("");$("#savedCourses").innerHTML=state.saved.length?state.saved.map(id=>{const c=courses.find(x=>x.id===id);return c?`<button class="saved-item" data-course="${id}">${c.icon} ${c.title} →</button>`:"";}).join(""):'<span class="muted">Hozircha saqlangan kurs yo‘q.</span>';$("#savedCourses").querySelectorAll("[data-course]").forEach(b=>b.onclick=()=>openCourse(b.dataset.course));}
async function toggleSave(id){state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];await saveState();renderCourses();toast(state.saved.includes(id)?"Kurs saqlandi.":"Saqlanganlardan olib tashlandi.");}
function startQuiz(type){currentQuiz=type;quizIndex=0;quizScore=0;renderQuiz();}
function renderQuiz(){const list=quizzes[currentQuiz];const area=$("#quizArea");area.classList.remove("hidden");if(quizIndex>=list.length){const already=state.quizDone.includes(currentQuiz);if(!already){state.quizDone.push(currentQuiz);state.points+=quizScore*5;saveState();}area.innerHTML=`<div class="eyebrow">MASHQ YAKUNLANDI</div><h3>Natijang: ${quizScore}/${list.length} 🎉</h3><p class="muted">${quizScore===list.length?"Ajoyib! Barcha savollarga to‘g‘ri javob berding.":"Yaxshi urinish! Javoblarni qayta ko‘rib, yana urinib ko‘r."}</p><button class="btn btn-primary" id="retryQuiz">Qayta ishlash</button> <button class="btn btn-ghost" id="hideQuiz">Yopish</button>`;$("#retryQuiz").onclick=()=>startQuiz(currentQuiz);$("#hideQuiz").onclick=()=>area.classList.add("hidden");renderDashboard();return;}const q=list[quizIndex];area.innerHTML=`<div class="card-title-row"><div><div class="eyebrow">SAVOL ${quizIndex+1} / ${list.length}</div><h3>${q[0]}</h3></div><span class="progress-percent">${Math.round(quizIndex/list.length*100)}%</span></div><div class="progress-track"><i style="width:${quizIndex/list.length*100}%"></i></div><div id="quizOptions">${q[1].map((v,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${v.replace(/</g,"&lt;").replace(/>/g,"&gt;")}</button>`).join("")}</div><div class="quiz-feedback" id="quizFeedback"></div><button class="btn btn-primary btn-small hidden" id="nextQuestion">Keyingi savol →</button>`;$$("[data-answer]",area).forEach(b=>b.onclick=()=>{if($("#quizFeedback").dataset.done)return;const answer=+b.dataset.answer,correct=answer===q[2];if(correct)quizScore++;$$("[data-answer]",area).forEach(x=>{x.disabled=true;if(+x.dataset.answer===q[2])x.classList.add("correct");});if(!correct)b.classList.add("wrong");$("#quizFeedback").textContent=(correct?"To‘g‘ri! ":"Yana urinib ko‘ramiz. ")+q[3];$("#quizFeedback").dataset.done="1";$("#nextQuestion").classList.remove("hidden");});$("#nextQuestion").onclick=()=>{quizIndex++;renderQuiz();};}
const starterCode=$("#codeEditor").value;
function runCode(){const html=$("#codeEditor").value;const safeDoc=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px Arial,sans-serif;padding:22px;color:#20243a}button{padding:9px 14px;border:0;border-radius:7px;background:#6957e8;color:white;cursor:pointer}</style></head><body>${html}</body></html>`;$("#codePreview").srcdoc=safeDoc;}
function bindEvents(){
 document.addEventListener("click",e=>{const go=e.target.closest("[data-go]");if(go)navigate(go.dataset.go);const page=e.target.closest("[data-page]");if(page){e.preventDefault();navigate(page.dataset.page);}const course=e.target.closest("[data-course]");if(course)openCourse(course.dataset.course);const save=e.target.closest("[data-save]");if(save)toggleSave(save.dataset.save);const quiz=e.target.closest("[data-quiz]");if(quiz){startQuiz(quiz.dataset.quiz);$("#quizArea").scrollIntoView({behavior:"smooth",block:"center"});}const close=e.target.closest("[data-close]");if(close)closeModal(close.dataset.close);});
 $("#authOpen").onclick=()=>state.user?logout():openAuth("login");$("#ctaAuth").onclick=()=>openAuth("register");$("#authForm").onsubmit=handleAuth;$("#authSwitch").onclick=()=>setAuthMode(authMode==="login"?"register":"login");$("#googleSignIn").onclick=googleLogin;$("#guestSignIn").onclick=guestLogin;
 $("#courseSearch").addEventListener("input",renderCourses);$("#courseFilters").onclick=e=>{const b=e.target.closest("[data-filter]");if(!b)return;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));renderCourses();};
 $("#runCode").onclick=runCode;$("#refreshPreview").onclick=runCode;$("#resetCode").onclick=()=>{$("#codeEditor").value=starterCode;runCode();};$("#mobileMenu").onclick=()=>$("#mainNav").classList.toggle("open");
 $("#themeToggle").onclick=()=>{state.theme=state.theme==="dark"?"light":"dark";document.body.classList.toggle("light",state.theme==="light");saveLocal();};
 ["authModal","lessonModal"].forEach(id=>$("#"+id).addEventListener("click",e=>{if(e.target.id===id)closeModal(id);}));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")["authModal","lessonModal"].forEach(closeModal);});
}
function init(){loadLocal();document.body.classList.toggle("light",state.theme==="light");$("#year").textContent=new Date().getFullYear();renderCourses();renderDashboard();bindEvents();runCode();initFirebase();updateAuthButton();}
document.addEventListener("DOMContentLoaded",init);
