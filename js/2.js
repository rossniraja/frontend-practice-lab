//1.
let marks=45;
if (marks>=90){
    console.log("grade A");}
    else if(marks>=74){
        console.log("garde b");
    }
    else if(marks>=44){
        console.log("grade c");
    }
    else {
    console.log("fail");
    }
   //2.
  
   
   for(i=1;i<=20;i++){
    if(i%2==0)
console.log(i);
   }
   //3.
   for(i=1;i<=30;i++){
    if(i%3==0&&i%5==0){
        console.log("fizzbuzz")
    }
    else if(i%3==0){
        console.log("fizz");
    }
    else if(i%5==0){
        console.log("buzz");
    }
    else{
        console.log(i);
    }
   }
   //4.
   for(let i=1;i<=5;i++){
    let pattern="";
    for(let j=1;j<=i;j++){
         pattern += "*";}
        console.log(pattern);
    
   }
   //5.
   
  /*const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('What is the number:', (num) => {
  console.log(`the number:, ${num}!`);
 

   if(num<0){
    console.log("negative number");
   }
    else if(num>0){
        console.log("postive number0")
    }
   else{
    console.log("it is zero");
   }
   readline.close();
});*/
   //6.
   // 
   /*
   const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});


readline.question(' number:', (num1) => {
    readline.question(' number:', (num2) => {
        readline.question(' number:', (num3) => {
  console.log(`first number:, ${num1}`);
  console.log(`second  number:, ${num2}`);
   console.log(` third number:, ${num3}`);
   if(num1===num2===num3){
    console.log("all are same");

   }
   else if(num1<num2){
    console.log("second number is bigger");

   }
   else if(num2<num3){
    console.log("third number is greater");
   }
   else{
    console.log("first number is greater");
   }
readline.close();
        });
    });
});*/

//7.
 const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('What is the year:', (year) => {
  console.log(`the year is: ${year}`);

  const yearNumber = Number(year);
  if (yearNumber % 400 === 0 || (yearNumber % 4 === 0 && yearNumber % 100 !== 0)) {
    console.log(`the year ${year} is leap year`);}
 else{
    console.log(`the year${year} is not leap year`);
 }
 readline.close();
});
//8.

//9.

let nums = 123456789;


let rev = 0;
while(nums>0){
const digit =nums % 10;
rev=rev*10+digit;

nums=Math.floor(nums/10)}
console.log(`rev:${rev}`);
