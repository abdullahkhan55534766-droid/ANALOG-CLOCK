function clock(){
let hour = document.querySelector(".hour");
let minute = document.querySelector(".minute");
let second = document.querySelector(".second");
let date= new Date();
let hr = date.getHours();
let min = date.getMinutes();
let sec = date.getSeconds();
hour.style.transform = `rotateZ(${hr*30 + min/12}deg)`;
minute.style.transform = `rotateZ(${min*6}deg)`;
second.style.transform = `rotateZ(${sec*6}deg)`; 
}
clock();  
setInterval(clock,1000);