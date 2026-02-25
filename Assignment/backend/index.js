import express from "express"
import cors from "cors"
import fs from "fs"
import os from "os"

const app = express()

app.use(cors())
app.use(express.json())

let notes = []

app.post("/create", (req, res) => {
  const { text } = req.body
  notes.push(text)

  fs.appendFile("a.txt", `\n${text}`, (err) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ message: "File write error" })
    }
    res.json({ message: "Note created and saved to file" })
  })
})

app.get("/read", (req, res) => {
  res.json(notes)
})

app.listen(5000, () => {
  console.log("Backend running on port 5000")
})

// console.log("platform:", os.platform())
// console.log("platform:", os.userInfo())
// console.log("CPU", os.arch())
// console.log("free memory", os.freemem())
// console.log("total memory", os.totalmem())
// console.log("uptime", os.uptime());
// console.log("home directory", os.homedir());
// console.log("host name", os.hostname())


// import express from "express"
// import cors from "cors"
// import fs from "fs/promises"

// const app = express()
// app.use(cors())
// app.use(express.json())

// app.post("/create", async (req, res) => {
//   try {
//     const { text } = req.body

//     const data = await fs.readFile("notes.json", "utf-8")
//     const notes = JSON.parse(data)

//     notes.push(text)

//     await fs.writeFile("notes.json", JSON.stringify(notes, null, 2))

//     res.json({ message: "Saved in JSON file" })
//   } catch (err) {
//     res.status(500).json({ message: "File error" })
//   }
// })

// app.get("/read", async (req, res) => {
//   const data = await fs.readFile("notes.json", "utf-8")
//   res.json(JSON.parse(data))
// })

// app.listen(5000, () => console.log("Server running"))

