let numbers=[2,3,4,5,6,7,5,4,7,10];
for(let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

const reverse=[];
for(const num of numbers){
    reverse.unshift(num);
    
}
console.log(reverse);

const reverses=[];
for(let i=numbers.length-1;i>=0;i--){
 const num=numbers[i];
 reverses.push(num);

}
console.log(reverses);
