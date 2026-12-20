

// const fs = require("fs") // CommonJs tarika to load module in a file 
const fsp = require("fs/promises")
const path = require("node:path")
const os = require("node:os")

// console.log("1");

//synchronous
// fs.writeFileSync("hello.txt", "hii i am biswa.")
// console.log("data write ho geya");



// callback-based asynchronous
// fs.writeFile("hello.txt", "this is callback base asynchronous ", (err) => {
//     if (err) {
//         console.log("error a geya re ");
//     }
//     console.log("data write ho geya");
// }, )



//promise based asynchronous

async function writeFile(data = " hi this is from promise based fs") {
    try {
        await fsp.writeFile("hello.txt", data);
        console.log("data write ho geya");
    } catch (error) {
        console.log(error.msessage);
    }
}
// writeFile(`hi, kya hal 
//     chal hai
//     dosto`)

async function readFile(params) {
    try {
        const data = await fsp.readFile("hello.txt", "utf8")
        console.log(data);
    } catch (error) {
        console.log(error.msessage);
    }
}

// readFile()

// console.log("2");



let student = {
    name: "banty",
    age: 22,
    gender: "male",
};

async function writeJson() {
    try {
        await fsp.writeFile("student.json", JSON.stringify(student, null, 2))
    } catch (error) {
        console.log(error.msessage);
    }
}

// writeJson()

async function readJson() {
    try {
        const data = await fsp.readFile("student.json", "utf8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.msessage);
    }

}

// readJson()


async function append() {
    try {
        // await fsp.appendFile("student.json", JSON.stringify(student,null, 2))
        await fsp.appendFile("hello.txt", "hello ji\n")
    } catch (error) {
        console.log(error.msessage);
    }
}

// append()


async function deletefile(path) {
    try {
        await fsp.unlink(path)
    } catch (error) {
        console.log(error.message);
    }

}

// deletefile("student.json")


async function createFolder(params) {
    try {
        // await fsp.mkdir("media/photo/2026", { recursive: true })
        await fsp.writeFile("media/photo/2026/img.png", "photo")
    } catch (error) {
        console.log(error.message);
    }
}

// createFolder()


async function readFolder(params) {
    try {
        const data = await fsp.readdir(__dirname,
            // { recursive: true }
        )
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readFolder()


// console.log(__dirname);
// console.log(__filename);


async function readUsers(params) {
    try {
       const data = await fsp.readFile(path.join("data/users.json"),"utf8");
       console.log(data); 
    } catch (error) {
        console.log(error.message);
    }
}

// readUsers()

// console.log(path.join("data", "users.json"));
// console.log(path.resolve("data", "users.json"));

// console.log(path.basename("media/photo/2026"));

console.log(path.extname("media/photo/2026/img.png"));

// console.log(path.isAbsolute(__dirname));
// console.log(path.parse("/media/photo/2026/img.png"));


console.log(os.arch());
console.log(os.availableParallelism());
console.log(os.cpus().length);
console.log(os.version());
console.log(os.userInfo());
console.log(os.machine());
console.log(os.uptime());
console.log(os.platform());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.release());