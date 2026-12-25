import express from "express";
import products from "./products.json" with {type: 'json'}

const app = express()

app.use(express.text())
app.use(express.json())

app.get("/", (req, res) => {
    res.status(200);
    res.send("Hii");
})

const students = [
    {
        id: 1,
        name: "banty",
        age: 20
    }, {
        id: 2,
        name: "prasant",
        age: 22
    }, {
        id: 3,
        name: "kahnu",
        age: 19
    }
]

console.log(products);

app.get("/contact", (req, res) => {
    res.send("contact");
})

app.get("/about", (req, res) => {
    res.send("about");
})

// app.get("/students/1", (req,res)=>{
//     let student = students.find((std)=> std.id===1)
//     res.send(student)
// })

// app.get("/students/2", (req,res)=>{
//     let student = students.find((std)=> std.id===2)
//     res.send(student)
// })

app.get("/students/:id", (req, res) => {

    // console.log(req.url);//if code in node.js
    // console.log(req.params); // an object vof paraameters

    const { id } = req.params;
    let student = students.find((std) => std.id === Number(id))
    if (student) {
        return res.json(student)
    }
    res.status(404).json({ message: `student not found with id = ${id}` })
})


app.get("/products", (req, res) => {
    // console.log(req.url);//if code in node.js
    // console.log(req.query);
    // res.json(products)

    // console.log(req.headers["token"]);

    const { name } = req.query;

    let result = [...products];

    if (name) {
        result = result.filter((p) => p.name.toLowerCase().includes(name.toLowerCase()));

        if (result.length) {
            return res.json(result);
        }

        return res.status(404).json({ message: "product not found" })
    }
    res.json(result)
})

app.post("/products" , (req,res)=>{
    // console.log(req.headers["content-type"]);
    // console.log(req.body);

    const{name,category,price} = req.body 
    let newId = products.length +1

    let newProduct ={
        id:newId,
        name,category,
        price,
        rating :0,
    }

    products.push(newProduct)

    res.status(201).json({
        data:newProduct,
        message : "Product Created Successfully",
    })
})

app.listen(5050, () => {
    console.log("app is running port ", 5050);
})