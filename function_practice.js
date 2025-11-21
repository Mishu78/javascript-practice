//Take four parameters. Multiply the four numbers and then return the result
function number(num1,num2,num3,num4){
    const mul=num1*num2*num3*num4;
    console.log("num1*num2*num3*num4:",mul);
}
const mul=number(2,3,4,5);

//Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.
function numb(num){
    let result;
   
    if(num%2===0){
     result=num/2;
        console.log(result);
    }
    else{
         result=num*2;
        console.log(result);
    }
     return result;
}

const mul1=numb(5);
console.log(mul1);

//Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(numbers){
    let sum=0;
for(let number of numbers){
  sum=sum+number;
}
let avg= sum/numbers.length;
return avg;
}
const result=make_avg([1,2,1,2]);
console.log(result);

/*function make_avg(numbers,size){
    let sum=0;
    for(let i=0;i<size;i++){
        sum=sum+numbers[i];
    }
    let avg=sum/size;
    return avg;
}
const result=make_avg([1,2,1,2],4);
console.log(result);*/

//Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd

function odd_even(numbers){
     let Even="Even";
     let Odd="Odd";
        if(numbers%2===0){
            console.log("the number is even which is:",numbers);
            return Even;
        }
        
        else{
            console.log("the number is odd which is:",numbers);
            return Odd;
        }
}
const num=odd_even(32);
console.log(num);

//Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

function count_zero(str){
let count=0;
for(let ch of str){
   if(ch==0){
    count++;
   } 
   
}
return count;
}

const string=count_zero("01001101010");
console.log(string);

