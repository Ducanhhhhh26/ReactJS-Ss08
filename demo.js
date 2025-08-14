"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// function getLeng<T>(item:T):number {
//     return item.length;
// }
function getLength(item) {
    return item.length;
}
console.log(getLength("Hello, TypeScript!"));
function sayHello(person) {
    console.log(`Hello, ${person.name}`);
}
sayHello({ name: "Alice" });
