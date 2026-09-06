/*
//1.	Check even/odd //
let num=prompt("enter a number:");
console.log(num);
if(num%2==0){
    console.log("even");
}
else{
    console.log("odd")
}

//2.	Check positive/negative/zero //

let num1=prompt("enter a number:");
console.log(num1);
number=num1==0?"number is zero":
       num1>0?"number is postive":
       num1<0?"number is negative":
       "number is not valid";
console.log(number);
//3.	Find largest of 2 numbers //

let num2=prompt("enter a  numbers:");
let num3=prompt("enter a numbers:");
console.log(num2,num3);
largest= num2==num3 ?"both are equal"
:num2>num3?"first number is greater"
:"second number is greater";
console.log(largest);
//4.	Find largest of 3 numbers //

let num4=prompt("enter a  numbers:");
let num5=prompt("enter a  numbers:");
let num6=prompt("enter a  numbers:");
console.log(num4,num5,num6);
three= (num4==num5&& num5==num6) ?"all are equal"
:(num4>num5&&num4>num6)?"a is largest"
:(num5>num4&& num5>num6)?"b is largest"
:"c is largest";
console.log(three);
//5.	Check voting eligibility //

let age=prompt("enter your age:");
console.log(age);
vote=age>=18?"you are eligible for voting":"you are not eligible for voting";
console.log(vote);
//6.Convert Celsius → Fahrenheit //
let temp=prompt("enter the temperature:");
console.log(temp );
convert=(temp>=-273.15)?"the celius is"+(temp*5/9)+32
        :(temp>=-459.67)?"the farenheit is"+(temp-32)-5/9
        :"invalid";
console.log(convert);
//7.	Calculate simple bill //
*/
let a=Number(prompt("rate of rice:"));
let b=Number(prompt("rate of biscuits:"));
let c=Number(prompt("rate of veggies:"));
console.log(a,b,c);
let bill="the bill amount is" + (a+b+c);
console.log(bill);

