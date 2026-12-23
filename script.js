
const $=id=>document.getElementById(id);
let songs=["Fantastic Baby","Bang Bang Bang","Haru Haru","Loser","Blue","Crooked","Ringa Linga"];

function reg(){
if(!u.value||!p.value)return msg.innerText="Isi data!";
localStorage.setItem("user",u.value);
localStorage.setItem("pass",p.value);
msg.innerText="Berhasil daftar!";
}
function masuk(){
if(u.value===localStorage.getItem("user")&&p.value===localStorage.getItem("pass")&&p.value){
localStorage.setItem("active",u.value);openApp();
}else msg.innerText="Login gagal!";
}
function openApp(){
login.hidden=true;app.hidden=false;
member.innerHTML=["BIGBANG","G-DRAGON","TAEYANG","DAESUNG","T.O.P"].map(a=>`<button onclick="filter('${a}')">${a}</button>`).join("");
show(songs);
}
function show(d){
list.innerHTML=d.map(s=>`<div class="song">${s}<button onclick="yt('${s}')">▶</button></div>`).join("")||"Tidak ditemukan";
}
function filter(a){
judul.innerText=a;
show(a==="BIGBANG"?songs:a==="G-DRAGON"?["Crooked"]:a==="TAEYANG"?["Ringa Linga"]:[]);
}
function cari(){
let q=$("q").value.toLowerCase();
show(songs.filter(s=>s.toLowerCase().includes(q)));
}
function yt(s){
window.open("https://www.youtube.com/results?search_query="+encodeURIComponent(s+" BIGBANG"));
}
function out(){
localStorage.removeItem("active");
app.hidden=true;login.hidden=false;
}
window.onload=()=>{if(localStorage.getItem("active"))openApp()};
