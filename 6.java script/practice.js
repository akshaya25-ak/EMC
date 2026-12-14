//Print numbers from 1 to 10 using a for loop.
for(let i=1;i<=10;i=1+i){
    console.log(i)
}


//Print numbers from 10 to 1 using a for loop.
for(let i=10;i>=1;i=i-1){
    console.log(i)
}
//Print all even numbers from 1 to 20 using a for loop.
for(let i=2;i<=20;i=i+2)
    console.log(i)

//*Write a normal for loop that runs from 1 to 20.//
for(let n=1; n<=20; n = n+1){
    if( n%2==0){
    console.log(n)}

}
//Print all odd numbers from 1 to 20 using a for loop and an if condition.
for(let n=1;n<=20;n=n+1){
    if(n % 2== 1){
        console.log(n)
    }
}
//Print all numbers divisible by 3 from 1 to 30 using a for loop and an if condition.
for( let n=1;n<=30;n=n+1){
    if(n%3==0){
        console.log(n)
    }
}

//Print numbers from 1 to 100 that are divisible by both 3 and 5.
for(let n=1;n<=100;n=n+1){
    if(n%3==0 && n%5==0){
        console.log(n)
    }
}
//Print numbers from 1 to 30 that are divisible by either 3 or 5 (or both).
for(let i= 1;i<=100;i = i+1){
    if(i %3==0 || i %5==0){
        console.log(i)
    }
}
//Write a JavaScript program to calculate the sum of numbers from 1 to 10.

let sum=0;
for(let num =1;num<=10;num=num+1){
   sum=num+sum;
}
console.log(sum);
    
//Write a JavaScript program to calculate the sum of all even numbers from 1 to 20.//

let Sum=0
for(let num=1;num<=20;num=num+1){
    if(num%2==0){
    Sum=num+Sum;}
}
console.log(Sum)
///Write a JavaScript program to count how many odd numbers are present between 1 and 30.///
let count=0;
for(num=1;num<=30;num=1+num){
   if(num % 2==1){
        count=count+1;
    }
}
console.log(count)
//Write a JavaScript program to find the sum and count of numbers divisible by 3 between 1 and 30.//
let Total=0;
let Count=0;
    for(num=1;num<=30;num=num+1){
        if(num %3==0){
            Total=num+Total
            Count=1+Count
        }
    }

console.log(Total)
console.log(Count)
//Write a function named welcome that prints "Welcome to JavaScript".//

function welcome () {
    console.log("welcome to js")
}
    welcome()
//addition//
function add(x=10,y=20) {
    console.log(x+y)

}
add(10,20);
add(50,100);
add(800,1200)

//multiply//
function multiply(a=50,b=10){
    console.log(a*b)
}
multiply(50,20);
multiply(50,10)
//Create a function named checkEvenOdd that accepts one parameter, num. If the number is even, print "Even number". 
// Otherwise, print "Odd number".//

function checkEvenOdd(){
    if(num %2==0)
        console.log("EvenNumber")
    else(num %1==1)
    console.log("OddNumber")
}