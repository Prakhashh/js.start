console.log(2>2); // false
console.log(2>=2); // true
console.log(2<2); // false
console.log(2<=2); // true  

console.log(2==2); // true
console.log(2=="2"); // true => type coercion
console.log(2==="2"); // false => strict equality

console.log(2!=2); // false
console.log(2!="2"); // false => type coercion
console.log(2!==2); // false => strict equality

cosole.log(null == undefined); // true => type coercion
console.log(null === undefined); // false => strict equality
console.log(NaN == NaN); // false => type coercion
console.log(NaN === NaN); // false => strict equality

comsole.log(null > 0); // false
console.log(null >= 0); // true => type coercion