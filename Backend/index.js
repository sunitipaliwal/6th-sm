import express from "express";
import multer from "multer";
import fs from "fs";

const app = express();

// multer setup
const upload = multer({ dest: "uploads/" });

// static folder
app.use(express.static("."));

//home page
app.get("/", (req, res) => {
  res.send(`
    <h2 style="text-align:center;">ABESEC College</h2>

    <div style="text-align:center;">
      <img src="https://res.cloudinary.com/jerrick/image/upload/v1742189464/67d7b397fcdfa2001d383e85.jpg"
           height="200" width="200"/>
    </div>

    <hr/>

    <h3>Upload Image</h3>
    <form action="/upload" method="post" enctype="multipart/form-data">
      <input type="file" name="img" />
      <button>Upload</button>
    </form>

    <br/>
    <a href="/about">About</a> |
    <a href="/contact">Contact</a> |
    <a href="/class">Class</a> |
    <a href="/college">College</a>
  `);
});
//image upload
app.post("/upload", upload.single("img"), (req, res) => {
  res.send(`
    <h3>Image Uploaded</h3>
    <img src="/${req.file.path}" width="300"/>
    <br/><a href="/">Go Back</a>
  `);
});

//file read
app.get("/college", (req, res) => {
  fs.readFile("./it-a.txt", "utf-8", (err, data) => {
    if (err) {
      res.status(500).send("Error reading file");
      return;
    }
    res.send(data);
  });
});
app.get("/append", (req, res) => {
  fs.appendFile("./it-a.txt", "\nand i am happy", (err) => {
    if (err) {
      res.status(500).send("Error appending file");
      return;
    }
    res.send("Text appended successfully");
  });
});

app.get("/copy", (req, res) => {
  fs.copyFile("a1.txt", "b1.txt", (err) => {
    if (err) {
      res.status(500).send("Error copying file");
      return;
    }
    res.send("File copied successfully from a1.txt to b1.txt");
  });
});



//routes
app.get("/contact", (req, res) => {
  res.send("Phone: 9876543210 | Address: Ghaziabad, UP");
});

app.get("/about", (req, res) => {
  res.send("I am the student of ABESEC");
});

app.get("/class", (req, res) => {
  res.send("Class: IT-A");
});

// server
app.listen(8000, () => {
  console.log("Server running on port 8000");
});

// fs.cpSync(".a1.txt", "b1.txt")
