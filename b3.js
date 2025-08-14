"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function reverseArray(arr) {
    return arr.reverse();
}
const arr = [1, 2, 3, 4, 5];
const str = "Tron Lung";
console.log(reverseArray(arr));
console.log(reverseArray(str.split(" ")));
