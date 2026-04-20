
let digit;
digit = 10;
if(digit > 0){
    console.log("The Number is Positive");
}

else if (digit < 0){
    console.log("The Number is Negative");
}

else{
    console.log("The Number is 0");
}



let number;
number = 103;
if(number%2 == 0){
    console.log("This is even number");
}
else{
    console.log("This is odd number");
}


let mark;
mark = 77;

if(mark < 0 || mark > 100 ){
    console.log("Invalid Mark");
}

else if(mark >= 80){ //80-100
    console.log("The grade is A+");
}

else if(mark >= 70){//70-79
    console.log("The grade is A");
}

else if(mark >= 60){ //60-69
    console.log("The grade is A-");
}

else if(mark >= 50){//50-59
    console.log("The grade is B");
}

else if(mark >= 40){//40- 49
    console.log("The grade is C");
}

else if(mark >= 33){//33-39
    console.log("The grade is Fail");
}

