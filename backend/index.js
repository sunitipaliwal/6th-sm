import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.static("public"))

const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 70000,
    offer: "10% Off",
    description: "Latest Apple smartphone",
    image: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    name: "Samsung S23",
    price: 65000,
    offer: "15% Off",
    description: "Powerful Android phone",
    image: "https://via.placeholder.com/150"
  }
]

app.get("/products", (req, res) => {
  res.json(products)
})

app.get("/product/:id", (req, res) => {
  const id = parseInt(req.params.id)
  const product = products.find(p => p.id === id)
  res.json(product)
})

app.listen(8000, () => {
  console.log("Server running on port 8000")
})
