const name = document.getElementById("name");
let text = "Anubhav";
let i = 0;
function typing(){
if(i < text.length){
name.innerHTML += text[i];
i++;
setTimeout(typing,200);
}


}


typing();