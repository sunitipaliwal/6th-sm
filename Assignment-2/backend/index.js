import express from "express"
import cors from "cors"
import os from "os"

const app = express()

app.use(cors())
app.use(express.json())

app.get("/os", (req, res) => {
  res.json({
    platform: os.platform(),
    freeMem: os.freemem(),
    totalMem: os.totalmem(),
    uptime: os.uptime(),
    hostname: os.hostname(),
    userInfo: os.userInfo().username
  })
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})
