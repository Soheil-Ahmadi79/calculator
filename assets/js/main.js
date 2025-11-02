var number1 = Number(prompt("لطفا عدد اول را وارد کنید:"));
var operator = prompt("عملگر مورد نظر خود را وارد کنید:");
var number2 = Number(prompt("لطفا عدد دوم را وارد کنید:"));

var result ;

if(operator == "+"){
    result = number1 + number2;
}else if(operator == "-"){
    result = number1 - number2;
}else if(operator == "*"){
    result = number1 * number2;
}else if(operator == "/"){
    result = number1 / number2;
}else{
    result ="عملگر نا معتبر است!" ;
}

alert(result);