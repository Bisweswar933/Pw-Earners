import express from "express"

const server = express()

server.get("/", (req, res) => {
    // res.end("helllo this is express server")
    res.send("helllo this is express server")
})

server.get("/users", (req, res) => {
    res.json({ name: "banty", age: 22 })
})

server.listen(8000, () => {
    console.log("Server is running on port ", 8000);
})