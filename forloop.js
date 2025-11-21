for(let num=0;num<60;num++){
    console.log("I will invest 6 hours every single day for next 60 days",num);
}


for(let i=61;i<=100;i+=2){
   
  console.log("odd numbers",i);
}

for(let i=78;i<=98;i+=2){
   
  console.log("even numbers",i);
}

let sum=0;
for(let i=91;i<=129;i+=2){
   console.log("odd numbers:",i);
    sum=sum+i;
}
console.log("sum:",sum);


let sum1=0;
for(let num1=51;num1<=85;num1+=1){
    if(num1%2===0){
        console.log("even numbers:",num1);
    }
   
    sum1=sum1+num1;
}

console.log("sum:",sum1);

let n=0;
while(n<15){
    n++;
if(n%5 !== 0){
continue;
}
console.log(n);
}