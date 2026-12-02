//? fs, path

//* path
import path from "path";

// path.join()
// const dir = path.join("uploads","images","..","profiles","1.png"); //
// console.log(dir);

//
// ./math.js
// const math_dir = path.resolve("./math.js");
// console.log(math_dir);

// const dir = "/Users/Acer/Desktop/nodejs/math.js";

// console.log(path.dirname(dir));
// console.log(path.basename(dir));
// console.log(path.extname(dir));
// console.log(path.isAbsolute(dir));

//* fs -> file system 
import fs from "fs";

//? sync //blocking
console.log("write start");

// fs.writeFileSync('./file.txt','synchronous write file.');
// fs.readFileSync('./file.txt', "utf8");
// console.log(data);

// console.log("write end");

//? async //nonblocking
// console.log("write start");
// fs.writeFile("./file.txt","asynchronous write file.",(error) =>{
//     if(error){
//         console.log(error);
//         return;
//     }
//     console.log("write complete");
// });

// console.log("write start");
// fs.appendFile("./file1.txt","asynchronous write file.\n",(error) =>{
//     if(error){
//         console.log(error);
//         return;
//     }
//     console.log("append complete.");
// });

// fs.readFile('./math.js', "utf8", (error,data) => {
//     if (error){
//         console.log(error);
//         return;
//     }

// console.log("data");
// });
// console.log("write end");


//* unlink
// fs.unlinkSync('./file1.txt');

// //*check if file exists or not
// console.log(fs.existsSync("./file1.txt"));

//* dir
//* create new folder
//? mkdir
// fs.mkdir(dir, (error)=>{
//     if(error) {
//         console.log(error);
//         return;
//     }
// });

const dir = path.join("uploads", "images", "profiles");
const dir1 = path.join("uploads", "images1", "profiles");

fs.mkdir(dir, { recursive: true}, (error)=>{
    if(error) {
        console.log(error);
        return;
    }
});

//* copy, move, rename

