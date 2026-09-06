
//1.	Print 1–10 //
for(i=1;i<=10;i++)
    {
    console.log(i);
}
//2.	Print 10–1 //

for(n=10;n>=1;n--)
    {
    console.log(n);
}
//3.	Print even numbers 1–100// 
for( let a=2;a<=100;a+=2){
    console.log(a);
}
//4.	Multiplication table //
table=Number(prompt("enter a number:"));
for(b=1;b<=10;b++){

    console.log(b*table);
}
//5.	Sum 1–100 //
let sum=0;
for(c=1;c<=100;c++)
{
    sum=sum+c;
}
console.log(sum);
//6.	Factorial //
let res=1;
fact=Number(prompt("enter a number:"));
console.log(fact);
for(d=1;d<=fact;d++)
{
     res=d*res;
}
console.log(res);
//7.	Count digits in a number// 

let number=Number(prompt("enter a number:"));
console.log(number);
let count=0;
while(number>0){
    count++;
    
    number=Math.floor(number/10);
}
console.log(count);
//8.	Reverse a number //

let n=Number(prompt("enter a number:"));
console.log(n);
let rev=0;
while(n>0){
 digit=n%10;
 rev=rev*10+digit;
 n=Math.floor(n/10);

}
console.log(rev);