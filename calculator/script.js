let display=document.getElementById("display");


function addtodisplay(input){
    display.value+=input; 
}
function calculate() {
    display.value=eval (display.value);
    
}
function cleara() {
    display.value="";
    
}
