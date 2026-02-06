let name = "";
let intervalid=null;
let i=0;
function submit(){
    name = document.getElementById("text").value;
    document.getElementById("display").innerHTML="";
    i=0;
}

document.getElementById("range").addEventListener("input",() =>{
    var val = document.getElementById("range").value;
    var p = document.getElementById("display");
    clearInterval(intervalid);
    let speed = 1000;
    intervalid=setInterval(()=>{
        p.innerHTML += name.charAt(i);
        i++;
        if(i>name.length) {
            submit();
        }
    },speed/val);
})