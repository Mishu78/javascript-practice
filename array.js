const fruits=['Am','Lichu','Kathal','Kola','Banana'];
console.log(fruits[2]);
fruits[1]='Jambura';
console.log(fruits);

const destination=['coxbazar','maldiv','paris'];
destination.push('island');
console.log(destination);
destination.push('grece','bandarban');
destination.pop();
console.log(destination);

const books=['bangla','english','hindi','turkey','arabic','javascript'];
console.log(books.includes('javascript'));
if(books.includes('javascript')){
    console.log('The javascript book is present');
}
else{
    console.log('The book is not here');
}

var number=[2,3,444,65,23];
var name=['mishu','sapa'];
var name2='Doctor,engineer';
console.log(Array.isArray(number));
if(Array.isArray(name2)){
    console.log("this is an array")
}
else{
    console.log("Not an array")
}

const num1=[2,3,4,5];
const num2=[6,7,8,9];
const num=num1+num2;
console.log(num);

const name1='javascript';
const name3='book';
const book = name1.concat(name3);
console.log(book);

