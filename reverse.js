const sentence="I am learning web development"

for(const letter of sentence){
    console.log(letter);
}

let reverse='';
for(const letter of sentence){
    reverse=letter+reverse;
}
console.log(reverse);

const reversed=sentence.split('').reverse().join();
console.log(reversed);