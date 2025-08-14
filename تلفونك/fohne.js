let mon = document.getElementById('naves');
let closem = document.getElementById('close');
 let container = document.querySelector('.navs');
console.error
 mon.onclick = function(){
     container.classList.remove('btn1');
     closem.classList.remove('btn1');
    mon.classList.add('btn1');
 }
 closem.onclick = function(){
    container.classList.add('btn1');
    closem.classList.add('btn1');
    mon.classList.remove('btn1');
}

/*user add */
let name = document.getElementById('input-name').innerText;var text=name;
let Nickname = document.getElementById('input-Nickname');
let number = document.getElementById('input-number');
let datetime = document.getElementById('input-datetime');
let email = document.getElementById('input-email');
let password = document.getElementById('input-password');
let user=[7];
user[0]= 
console.log(user)