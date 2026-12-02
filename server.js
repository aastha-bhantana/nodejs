// http module
import http from "http";

//CRUD -> create read update delete
//create -> POST
//update -> put/patch
//Read -> GET
//delete -> DELETE


//* creating http server
const server = http.createServer((req, res) =>{
// console.log("request");
console.log(req.url);
console.log(req.method);
if(req.url === "/"){
    //logic
res.end('<h1>Hello from server<h1>');
}else if(req.url === "/users"){
    if (req.method === "GET"){
    // logic
    res.end("<h1>All Users page</h1>");
    }else if (req.method === "POST"){
        //15-20 loc
        res.end("<h1>User Created</h1>");
    }
}else if(req.url === "/contact"){
    res.end("<h1>Contact Us page</h1>");
}else if(req.url === "/services"){
    res.end("<h1>Our Services page</h1>");
}else if(req.url === "/home"){
    res.end("<h1> Product Page</h1>");
}else{
    res.end("<h1>Page Not Found</h1>");
}
});


// port 

// 127.0.0.1 ->
//http://localhost:8080
//* listen on port
server.listen(8080, () => {
    console.log("server is running at http://localhost:8080");
    console.log("press ctrl + c to close server");
});

//* ExpressJS -> LIGHTWEIGHT/

//middleware ->

// get / users -> m ->  handler

//post /users -> m -> handler
