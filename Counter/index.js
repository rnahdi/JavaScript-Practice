const increseButton = document.getElementById("btninc")
const countLabel = document.getElementById("countlabel")
let count = 0;
increseButton.onclick = function(){
    count++;
    countLabel.textContent = count
}
document.getElementById("btndec").onclick = function(){
    count--;
    countLabel.textContent = count
}
document.getElementById("btnres").onclick = function(){
    count = 0;
    countLabel.textContent = count
}