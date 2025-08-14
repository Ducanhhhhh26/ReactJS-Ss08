function findELement <T> (arr : T[], element : T) : T | undefined {
    return arr.find(item => item === element);
}
console.log(findELement([1,2,3,4,5],7));
