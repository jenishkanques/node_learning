

// if we put import es6 module then you need to define in package.json "type": "module" or make file .mjs


console.log(hello);
console.log(m(50, 10), a(20, 20), d(50, 25));



// first parse then look import first and then other exe
import { mul as m, add as a, div as d } from "./math.js"; // named exports
import hello from "./math.js" // default export

// and if we want  every thing then do

import * as obj from "./math.js" // every thing import

console.log(obj);
// {
//   add: [Function: add],
//   default: 500,
//   div: [Function: div],
//   mul: [Function: mul]
// }
