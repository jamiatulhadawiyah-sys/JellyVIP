
const $=id=>document.getElementById(id);
let data=[
["Fantastic Baby","BIGBANG"],
["Bang Bang Bang","BIGBANG"],
["Loser","BIGBANG"], 
["Untitled","G-DRAGON"],
["Eyes Nose Lips","TAEYANG"],
["Wings","DAESUNG"]
];
let artists=["BIGBANG","G-DRAGON","T.O.P","TAEYANG","DAESUNG"];

function reg(){
if(!user.value||!pass.value)return msg.innerText="Isi data!";
localStorage.setItem("u",user.value);
localStorage.setItem("p",pass.value);
msg.innerText="Berhasil daftar!";
}

function masuk(){
if(user.value==localStorage.getItem("u")&&pass.value==localStorage.getItem("p")&&pass.value)
{localStorage.setItem("active",user.value);openApp()}
else msg.innerText="Login gagal!";
}

function openApp(){
login.hidden=true;app.hidden=false;
nama.innerText=localStorage.getItem("active");
member.innerHTML=artists.map(a=>`<div class="card" onclick="filter('${a}')">${a}</div>`).join("");
show(data);
}

function show(d){
list.innerHTML=d.map(s=>`<div class="song"><div>${s[0]}<p>${s[1]}</p></div><button onclick="yt('${s.join(" ")}')">▶</button></div>`).join("")||"Lagu tidak ditemukan";
}

function filter(a){
judul.innerText=a;show(data.filter(s=>s[1]==a));
}

function search(){
judul.innerText="SEARCH RESULTS";
let q=cari.value.toLowerCase();
show(data.filter(s=>s.join(" ").toLowerCase().includes(q)));
}

function yt(s){
window.open("https://www.youtube.com/results?search_query="+encodeURIComponent(s));
}

function out(){
localStorage.removeItem("active");
app.hidden=true;login.hidden=false;
}

window.onload=()=>{
if(localStorage.getItem("active"))openApp();
};
