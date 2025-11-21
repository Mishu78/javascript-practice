const subject={
    name:'Biology',
    examdate:'20 december',
    teacher:'khaleda',
    chapter:['first','second'],
    exam:{
        chapternam:'first-20 december',
        chaptername:'second-21 december',
    }

}
let values=subject.exam.chapternam;
console.log(values);
 let key=subject.name;
console.log(key);
console.log(delete subject.chapter[1]);
console.log(subject);
let keys= Object.keys(subject);
console.log(keys);
let value=Object.values(subject);
console.log(value);
