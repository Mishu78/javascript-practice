const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
let reverse=[];
for(let i=colors.length-1;i>=0;i--){
   let num=colors[i];
   reverse.push(num);
}
console.log(reverse);

const numbers = [12, 98, 5, 41, 23, 78, 46];
for(const num of numbers){
    if(num%2===0){
        console.log("even numbers:",num);
    }
    
}

var names = ['Tom', 'Tim', 'Tin', 'Tik'];

for( let name of names){
 name=names.join("");
    console.log(name);
}

const statement = 'I am a hard working person';
const words = statement.split(' ');
const reversedWords = [];

for (let i = 0; i < words.length; i++) {
  reversedWords.unshift(words[i]);
}

console.log(reversedWords.join(' '));



let Input= [1, 2, 3];
console.log("original:",Input);
Input[0]=99;
console.log("copy:",Input);

const student=[
   {name:"john",marks:85},{name:"alice",marks:90}]

   for(let i=0;i<student.length;i++){
    console.log(student[i].name,student[i].marks);
   }

   const array=[[1, 2],[3, 4],[5, 6]];
   const array2= array[1][0]=99;
   console.log(array);

