function calculator(num){
    let input = document.getElementById("input");

    let lastValue = input.value.charAt(input.value.lenght - 1);
    let operators = ["+","-","*","/","%","="];

    if(num === "AC"){
        input.value = "";
        return;
    }
    if(num === "back"){
        input.value = input.value.slice(0,-1);
        return;
    }
    if(num === "="){
        try{
            input.value = eval(input.value);
        } catch{
            input.value = "Error";
        }
        return;
    }
    if(operators.indexOf(lastValue) !== -1 && operators.indexOf(num) !== -1){
        input.value = input.value.slice(0,-1);
    }
    else{
        input.value = input.value + num;
    }
}