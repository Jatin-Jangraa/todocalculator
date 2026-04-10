import { connectdb } from "@/lib/db"
import Todo from "@/models/Todo"

export const GET = async () => {
  try {
    await connectdb()
    const todos = await Todo.find()
    return Response.json(todos)
  } catch (error) {
    console.error("GET ERROR:", error)
    return Response.json({ error: "Failed to fetch todos" }, { status: 500 })
  }
}

export const POST = async (request: Request) => {
  try {
    const body = await request.json()

    await connectdb()

    const newTodo = new Todo({
      text: body.text,
      completed: false,
    })

    await newTodo.save()

    return Response.json(newTodo)
  } catch (error) {
    console.error("POST ERROR:", error)
    return Response.json({ error: "Failed to create todo" }, { status: 500 })
  }
}

export const PUT = async (request: Request) => {
  try {
    const { id } = await request.json()

    await connectdb()

    const todo = await Todo.findById(id)

    if (todo) {
      todo.completed = !todo.completed
      await todo.save()
      return Response.json(todo)
    }

    return Response.json({ message: "Todo not found" }, { status: 404 })
  } catch (error) {
    console.error("PUT ERROR:", error)
    return Response.json({ error: "Failed to update todo" }, { status: 500 })
  }
}

export const DELETE = async (request: Request) => {
  try {
    const { id } = await request.json()

    await connectdb()

    await Todo.findByIdAndDelete(id)

    return Response.json({ message: "Todo deleted" })
  } catch (error) {
    console.error("DELETE ERROR:", error)
    return Response.json({ error: "Failed to delete todo" }, { status: 500 })
  }
}