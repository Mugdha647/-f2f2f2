let display=document.getElementById("display");
function appendValue(value){
    display.value +=value;
}
function clearDisplay(){
    display.value="";
}
function square(){
    display.value=display.value*display.value;
}
function squareroot(){
    display.value=Math.sqrt(display.value);
}
function backspace(){
    display.value=display.value.slice(0,-1);
}
function calculate(){
    try{
        display.value=eval(display.value);
    }catch{
        display.value="Syntax Error"
    }
}
