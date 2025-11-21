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

let keys=Object.keys(subject);
console.log(keys);

for(let key of keys){
    console.log(key,subject[key]);
}



