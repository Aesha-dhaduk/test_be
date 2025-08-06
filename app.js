
// function addition (a,b){
//     console.log(a+b);
    
// }

// function subtraction(a,b){
//     console.log(a-b);
    
// }

// // const app = require('./app')

// // console.log("hello");

// // module type
// // 1. core
// // fs  = read,write,delete,create,append,rename
// // os  
// // http
// // url
// // path
// // process
// // quiry_string
// // aseert

// // 2. locale
// // app.addition(10,20);


// // 3. external / third party


// // const fs = require('fs')

// // console.log(1);

// // fs.mkdirSync("demo");

// // console.log(2);

// // fs.writeFileSync("./demo/read.txt", "this is fs detail module file")

// // console.log(3);

// // fs.appendFileSync("./demo/read.txt", "\nthis is append file")

// // console.log(4);

// // const data = fs.readFileSync("./demo/read.txt", "utf-8")
// // console.log(data);

// // console.log(5);


// // fs.unlinkSync("./demo/read.txt")

// // console.log(6);


// // fs.rmdirSync("./demo")

// // console.log(1);


// // fs.mkdir("demo", () => {
// //     console.log("directory created");
// // })

// // fs.writeFile("./demo/read.txt", "this is file data this is file data this is file data this is file data this is file datathis is file datathis is file datav", () => {
// //     console.log("add succesfullly");  
// // })

// // fs.appendFile("./demo/read.txt", "append data", () => {
// //     console.log("appened data");
// // })

// // fs.readFile("./demo/read.txt", 'utf-8', (err, data) => {
// //     console.log(data);
    
// // })

// // fs.unlink("./demo/read.txt", () => {
// //     console.log("file deleted");
    
// // })


// // fs.rmdir("demo", () => {
// //     console.log("removed");
    
// // })

// // console.log(2);




// // module.exports = { addition, subtraction };
// // // const server = require('http')

// // // const app = server.createServer((req, res) => {
// // //     // console.log(req.url, req.method);
    
    
// // //     if(req.url === "/about" && req.method === "GET"){
// // //         res.end("i am from about page")
// // //     }else if(req.url === "/contact" && req.method === "GET"){
// // //         res.end("i am from contact page")
// // //     }else{
// // //         res.end("hello i am from server")

// // //     }
// // // })


// // //switch case
// // const server = require('http')


// // const app = server.createServer((req, res) => {
// //     switch (req.url) {
// //         case "/about":
// //             if (req.method === "GET") {
// //                 res.end("i am from about page");
// //             }
// //             break;

// //         case "/contact":
// //             if (req.method === "GET") {
// //                 res.end("i am from contact page");
// //             }
// //             break;

// //          case "/home":
// //             if (req.method === "GET") {
// //                 res.end("i am from home page");
// //             }
// //             break;
           
// //          case "/reg":
// //             if (req.method === "GET") {
// //                 res.end("i am from regestration page");
// //             }
// //             break; 
            
// //          case "/log":
// //             if (req.method === "GET") {
// //                 res.end("i am from login page");
// //             }
// //             break;    

// //         default:
// //             res.end("hello i am from server");
// //             break;
// //     }
// // });

// // app.listen('8080', () => {
// //     console.log("server is running");
    
// // })








// // const express = require('express')

// // const app = express()

// // app.get('/', (req,res) => {
// //     res.send("hello from home page.");
// // })

// // app.get('/about', (req,res) => {
// //     res.send("hello from about page")
// // })

// // app.get('/contact', (req,res) => {
// //     res.send("hello from contact page")
// // })

// // app.post('/about', (req,res) => {
// //     res.send("hello from about (post)")
// // })

// // app.listen('8000' , () => {
// //     console.log("server is running");
    
// // })

// const os = require('os')

// console.log(os.arch());
// console.log(os.cpus().length);
// console.log(os.homedir());
// console.log(os.hostname());
// console.log(os.machine());
// console.log(os.platform());
// console.log(os.totalmem());
// console.log(os.type());
// console.log(os.userInfo());




