let count=0;
let input=document.getElementById("input");
let show=document.getElementById("show");
let empty=document.getElementById("empty");
show.addEventListener("click",function(){
empty.style.display="block";
empty.innerText="welcome,"+input.value;
});


let display=document.getElementById("display");

let add=document.getElementById("add");
let sub=document.getElementById("sub");
let reset=document.getElementById("reset");
add.addEventListener("click", function () {
    count++;
    display.innerText = count;
});

sub.addEventListener("click", function () {
    if (count > 0) {
        count--;
        display.innerText = count;
    }
});

reset.addEventListener("click", function () {
    count = 0;
    display.innerText = count;
});