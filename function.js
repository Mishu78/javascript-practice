function difference(num1,num2){
   const diff= num1-num2;
   console.log(num1, num2,diff);
}
fatherAge=50;
sonAge=20;
difference(fatherAge,sonAge);



function sumOfnumbers(numbers){
    let sum=0;
    console.log(numbers);
    for(const number of numbers){
    sum=sum+number;
    }
return sum;
}

const numb=[2,3,4,5];
const result=sumOfnumbers(numb);
console.log("sum of all numbers:",result);


function onlyEvenNumbers(numbers){
    let array=[];
        for(number of numbers){
     if(number%2===0){
        console.log(number);
    array.push(number);
    
     }
     
    }
    return array;  
}

const nums=[21,25,24,26,90,60,65];
const evens=onlyEvenNumbers(nums);
console.log(evens);


function sumOfnumbers(numbers){
      let sum=0;
    for(const number of numbers){
      
        if(number%2===0){
            console.log(number);
            sum=sum+number;
        }
    }
    return sum;
}

const num=[21,25,24,26,90,60,65];
const sum=sumOfnumbers(num);
console.log(sum);


