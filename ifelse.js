const price=5000;
const age=25
if(price>=3000 && age>=30){
    //10% discount
    const discountPrice=price*10/100;
    const PayablePrice=price-discountPrice;
    console.log(PayablePrice);
}
else if(price==3000 || age<=25){
 //5% discount
 const discountPrice=price*5/100;
    const PayablePrice=price-discountPrice;
    console.log(PayablePrice);
}
else{
    console.log(price);
}


const burger=200;
if(burger>300){
    console.log('free coke');
}
else{
    console.log(30);
}

const weight=30;
const height=1.75;
const BMI=weight/(height** 2);
if(BMI<18.5){
    console.log("You are underweight");
}
else if(BMI>=18.5 && BMI<=24.9){
    console.log("You are normal");
}
else if(BMI>=25 && BMI<=29.9){
    console.log("You are overweight");
}
else{
    console.log("you are obese");
}

const score=60
if(score>=90 && score<=100){
    console.log("your grade is A");
}
else if(score>=80 && score<=89){
    console.log("your grade is B");
}
else if(score>=70 && score<=79){
    console.log("your grade is C");
}
else if(score>=60 && score<=69){
    console.log("your grade is D");
}
else if(score>=0 && score<=59){
    console.log("your grade is F");
}


const num=81;
const num3=62;
if(num>80){
    if(num3>80){
        console.log("Lets go for a lunch");
    }
        else if(num3<80 && num3>=60){
 console.log("Good luck next time");
        }
 else if(num3<60 && num3>=40){
    console.log("Message unseen");
 }
 else if(num3<40){
    console.log("Blocking you");
 }
}
else{
    console.log("Going home and sleep and acting sad");
}
    

var num1=9;
var num2=5;
var result;


if(num1>num2){
    result=num1*2;
    console.log(result);
}
else{
    result=num1+num2;
    console.log(result=num1+num2);
}
result=num1>num2 ? console.log(num1*2) : console.log(num1+ num2);

const ticketPrice=800;
const Age=62;
const student=false;
if(Age<10){
    console.log("free ticket");
}
else if(student===true){
    const DiscountPrice =ticketPrice*50/100;
    const payPrice=ticketPrice-DiscountPrice;
    console.log(payPrice);
}
else if(Age>=60){
   const DiscountPrice=ticketPrice*15/100;
   const payPrice=ticketPrice-DiscountPrice;
    console.log(payPrice); 
}
else{
    console.log("ticketPrice=800");
}