import express from "express"
import crypto from "node:crypto"
import fs from "node:fs/promises"

const app = express()
const PORT = 5000
app.use(express.json())

app.get("/", (req, res) => {
    res.send("ok")
})

async function getTodosFormFile() {
    let data = [];
    try {
        let raw = await fs.readFile("todos.json", "utf-8");
        data = JSON.parse(raw) || []

    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.writeFile("todos.json", "[]")
        };
    }
    return data
}

//create todo api
app.post("/todos", async (req, res) => {
    const { title, description } = req.body || {};

    //validation
    if (!title?.trim()) {
        return res.status(400).json({
            sucess: false,
            message: "Title is Required"
        })
    }

    if (!description?.trim()) {
        return res.status(400).json({
            sucess: false,
            message: "Description is Required"
        })
    }

    let newTodo = {
        id: crypto.randomUUID(),
        title,
        description,
        isCompleted: false,
        createdAt: Date.now()
    }

    let data = await getTodosFormFile();

    data.push(newTodo);

    await fs.writeFile("todos.json", JSON.stringify(data, null, 2))

    res.status(201).json({
        sucess: true, message: "Todo created successfully", data: newTodo

    })

})


//get all todos
app.get("/todos", async (req, res) => {
    let data = await getTodosFormFile();

    res.status(200).json({
        sucess: true,
        message: "Todos created successfully",
        data,
    })

})

app.get("/todos/:id", async (req, res) => {
    const { id } = req.params

    const todos = await getTodosFormFile();

    const todo = todos.find(todo => todo.id === id)

    if (!todo) {
        return res.status(400).json({
            success: false,
            message: "Todo not found",
        })
    }

    res.status(200).json({
        sucess: true,
        mesage: "Todos fetched successfully",
        data: todo,
    })

})

app.patch("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body || {};

    const todos = await getTodosFormFile();

    const updateTodo = todos.find(todo => todo.id === id)

    if (!updateTodo) {
        return res.status(400).json({
            success: false,
            message: "Todo not found",
        })
    }

    if (!updateTodo) {
        res.status(404).json({
            sucess: false,
            message: "Todo not found",
        })
    }

    if (title?.trim()) {
        updateTodo.title = title;
    }

    if (description?.trim()) {
        updateTodo.description = description;
    }

    if (typeof isCompleted === "boolean") {
        updateTodo.isCompleted = isCompleted;
    }

    await fs.writeFile("todos.json", JSON.stringify(todos, null, 2))

    res.status(200).json({
        sucess: true,
        message: "Todo update successfully",
        data: updateTodo
    })

});

app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params

    let todos = await getTodosFormFile();

    const deleteTodo = todos.find(todo => todo.id === id)

    if (!deleteTodo) {
        return res.status(400).json({
            success: false,
            message: "Todo not found",
        })
    }

    todos = todos.filter(todo => {
        if (todo.id !== id) {

            return todo
        }
    })

    await fs.writeFile("todos.json", JSON.stringify(todos, null, 2))

    res.status(200).json({
        success: true,
        message: "todo deleted successfully",
    })

})

app.listen(PORT, () => {
    console.log("server is running on port :", PORT);
})