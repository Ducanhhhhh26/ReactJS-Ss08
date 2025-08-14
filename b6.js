"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findELement(arr, element) {
    return arr.find(item => item === element);
}
console.log(findELement([1, 2, 3, 4, 5], 7));
