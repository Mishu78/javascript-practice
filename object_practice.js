const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};

parts=colors["golden rod"];
console.log(parts);

const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020
};

car["passanger capacity"]=5;
console.log(car);

const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

console.log(student.physics);

let student1 = {
    name: ['Ariana Grande' ,'Angela'],
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

const property=Object.keys(student1).length;
console.log(property);
const property1=Object.values(student1.name).length;
console.log(property1);


let myObject = {

name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};

let keys=Object.keys(myObject);
for(let key of keys){
console.log("key: ",key,'|',"type: ",myObject[key]);
}