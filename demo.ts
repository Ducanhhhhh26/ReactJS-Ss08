// function getLeng<T>(item:T):number {
//     return item.length;
// }
function getLength<T extends {length:number}>(item:T):number {
    return item.length;
}
console.log(getLength("Hello, TypeScript!"));
interface HasName {
    name: string;
}
function sayHello<T extends HasName>(person: T): void {
    console.log(`Hello, ${person.name}`);
}
sayHello({ name: "Alice" });