//add 13, 45
// const add = (a, b) => {
//     return a + b;
// };

// console.log(add(13, 45));

// module.exports = add;


// const sub = (c, d) => {
//     return c - d;
// };

// module.exports = sub;

// const obj = {
//     add,
//     sub,

// };
// module.exports = obj;

//* object export
// module.exports = {
//     add,
//     sub,
// };

// exports.add = (a, b) => {
//     return a + b;
// };
// exports.sub = (c, d) => {
//     return c - d;
// };

//* default export
// const add = (a, b) => {
//     return a + b;
// };

// export default add;

//* named export
// const add = (a, b) => {
//     return a + b;
// };
// const sub = (c, d) => {
//     return c - d;
// };
// export { add, sub };

// export const add = (a, b) => {
//     return a + b;
// };
// export const sub = (c, d) => {
//     return c - d;
// };

//? named + default
 const add = (a, b) => {
    return a + b;
};
export const sub = (c, d) => {
    return c - d;
};
export const mult = (e, f) => {
    return e * f;
};
export default add; 