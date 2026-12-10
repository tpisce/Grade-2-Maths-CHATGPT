const $=id=>document.getElementById(id);
const ROUND_SIZE=50;
let round=[], index=0, score=0, correct=0, streak=0, answered=false, currentTopic=null, deferredPrompt=null;
const screens=["home","game","result"];
function show(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));window.scrollTo(0,0)}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function initHome(){
 $("topicGrid").innerHTML=TOPICS.map(t=>`<div class="topic" data-topic="${t.id}" role="button" tabindex="0" style="cursor:pointer"><b>${t.icon}</b>${t.name}</div>`).join("");
 [...$("topicGrid").querySelectorAll(".topic")].forEach(el=>{
  const launch=()=>start(el.dataset.topic);
  el.addEventListener("click",launch);
  el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();launch()}});
 });
 $("bestScore").textContent=localStorage.getItem("ma_best")||0;
 $("played").textContent=localStorage.getItem("ma_played")||0;
}

function start(topicId=null){
 currentTopic=typeof topicId==="string"?topicId:null;
 const pool=currentTopic?QUESTION_BANK.filter(q=>q.topic===currentTopic):QUESTION_BANK;
 round=shuffle(pool).slice(0,ROUND_SIZE);
 index=0;score=0;correct=0;streak=0;
 show("game");render();
}

function render(){
 const item=round[index];answered=false;
 $("score").textContent=score;$("qCount").textContent=`CÂU ${index+1} / ${round.length}`;
 $("streak").textContent=`🔥 ${streak} liên tiếp`;
 $("progressBar").style.width=((index)/round.length*100)+"%";
 const topic=TOPICS.find(t=>t.id===item.topic);
 $("topicName").textContent=currentTopic?(topic?`${topic.icon} ${topic.name}`:"Chủ đề"):`Tổng hợp · ${topic?topic.name:"Maths"}`;
 $("emoji").textContent=item.emoji;$("question").textContent=item.question;$("hint").textContent=item.hint||"";
 $("feedback").className="feedback hidden";$("nextBtn").classList.add("hidden");
 $("answers").innerHTML=shuffle(item.answers).map((a,i)=>`<button class="answer" data-answer="${escapeHtml(a)}">${escapeHtml(a)}</button>`).join("");
 [...$("answers").querySelectorAll("button")].forEach(b=>b.addEventListener("click",()=>choose(b,item)));
}

function choose(btn,item){
 if(answered)return;answered=true;
 const val=btn.dataset.answer,ok=val===item.correct;
 [...$("answers").querySelectorAll("button")].forEach(b=>{b.disabled=true;if(b.dataset.answer===item.correct)b.classList.add("correct")});
 if(ok){correct++;streak++;score+=10;btn.classList.add("correct")}else{streak=0;btn.classList.add("wrong")}
 $("score").textContent=score;$("streak").textContent=`🔥 ${streak} liên tiếp`;
 const fb=$("feedback");fb.className="feedback "+(ok?"good":"bad");
 fb.innerHTML=(ok?"<b>🌟 Chính xác! +10 điểm</b><br>":"<b>💪 Chưa đúng, mình cùng xem nhé!</b><br>")+escapeHtml(item.explain);
 $("nextBtn").classList.remove("hidden");$("nextBtn").textContent=index===round.length-1?"XEM KẾT QUẢ ➜":"CÂU TIẾP THEO ➜";
 $("progressBar").style.width=((index+1)/round.length*100)+"%";
}

function next(){if(index<round.length-1){index++;render()}else finish()}

function finish(){
 show("result");
 const total=round.length, wrong=total-correct, acc=Math.round(correct/total*100);
 const topicObj=currentTopic?TOPICS.find(t=>t.id===currentTopic):null;
 const modeLabel=topicObj?`chủ đề ${topicObj.name}`:"chế độ Tổng hợp";
 $("finalScore").textContent=score;
 $("correctCount").textContent=correct;
 $("wrongCount").textContent=wrong;
 $("accuracy").textContent=acc+"%";
 $("resultIcon").textContent=acc>=90?"🏆":acc>=70?"🌟":acc>=50?"🎉":"💪";
 $("resultTitle").textContent=acc>=90?"Siêu sao Toán học!":acc>=70?"Làm tốt lắm!":acc>=50?"Bé đang tiến bộ!":"Cố gắng thêm nhé!";
 $("resultText").textContent=acc>=70
  ?`Bé đã xuất sắc hoàn thành ${total} câu hỏi trong ${modeLabel}.`
  :`Bé đã hoàn thành ${total} câu hỏi trong ${modeLabel}. Hãy xem lại lời giải và thử thêm một lượt nữa nhé!`;
 const best=Math.max(Number(localStorage.getItem("ma_best")||0),score);
 localStorage.setItem("ma_best",best);
 localStorage.setItem("ma_played",Number(localStorage.getItem("ma_played")||0)+1);
 initHome();
}

$("startBtn").onclick=()=>start(null);
$("againBtn").onclick=()=>start(currentTopic);
$("nextBtn").onclick=next;
$("homeBtn").onclick=()=>{initHome();show("home")};
$("quitBtn").onclick=()=>{if(confirm("Bé muốn kết thúc lượt chơi và về trang chủ?")){initHome();show("home")}};
initHome();show("home");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")};
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
