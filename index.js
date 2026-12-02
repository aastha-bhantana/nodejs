//node js
//require -> import jasto ho
// module -> 
//export -> return jasto ho 


//* core module
//* third party module/ package module

//* custom module
//? common js module -> default module system in node js
//? ES module -> 

//! common js module 
// const math = require('./math.js');

// console.log("index",math.add(12, 56));
// const sum = add(12, 23);

// 12, 56

// console.log("index",math.sub(12, 56));


// const sub = require('./math.js');

// console.log("subtraction",sub(67, 43));

// const {add, sub} = require('./math.js');
// console.log("index",add(12, 56));
// console.log("index",sub(12, 56));

//! ES module 

//* default import
// import addTwonumber from './math.js';
// console.log(addTwonumber(12, 13));


//* named import
// import { add, sub } from './math.js';
// console.log(add(12, 13));
// console.log(sub(67, 43));

//* named + default import
// import add, {sub, mult} from './math.js';
// console.log(add(12, 13));
// console.log(sub(67, 43));
// console.log(mult(12, 13));

//npm + core module 

//todo: es6 - 

//* npm -> node package manager
//  manage npm packages
// initialize npm project (package.json) 
// -> npm init //  npm init -y

// install dependencies
// -> npm install <package name> // npm i <package name>

//install devDependencies
// npm i --save-dev <package name> // npm i -D <package name>

// uninstall npm package 
// -> npm uninstall <package name>

// run script 
// -> npm run <script name>

//! npm i -> recreates node_modules
// project -> express -> other package -> more packages -> 

//* core modules
//? fs, path, crypto, os, http, 

import os from 'os';

// console.log(os.cpus().length);
// console.log(os.arch());
// console.log(os.version());
// console.log(os.freemem());
// console.log(os.totalmem());

//* crypto
import crypto from 'crypto';

const hash = crypto.createHash('sha256').update('hello world').digest("base64");
const hash1 = crypto
.createHash('sha256')
.update('hello world')
.digest("base64");
// console.log(hash === hash1);

// console.log(crypto.randomBytes(256).buffer);
console.log(crypto.randomUUID());

// console.log();

let otp = "";
for (let i = 1; i<=6; i++) {
    const random_int = crypto.randomInt(0,10);
    otp += random_int;

}
console.log(otp);

