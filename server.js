const express = require("express")
const path = require("path")

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(express.static(path.join(__dirname, "public")))
app.use("/uploads", express.static("uploads"))

app.use("/auth", require("./routes/auth"))
app.use("/reports", require("./routes/reports"))

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})