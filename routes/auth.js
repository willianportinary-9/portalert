const express = require("express")
const router = express.Router()

const db = require("../db")
const bcrypt = require("bcrypt")

router.post("/register", async (req, res) => {

    const {
        nome,
        usuario,
        email,
        senha
    } = req.body

    const hash = await bcrypt.hash(senha, 10)

    db.query(
    "INSERT INTO usuarios (nome, usuario, email, senha, tipo) VALUES (?, ?, ?, ?, 'user')",
    [nome, usuario, email, hash],
    err => {
        if(err){
            return res.json({ success:false })
        }

        res.json({ success:true })
    }
)
})

router.post("/login", (req, res) => {

    const {
        usuario,
        senha
    } = req.body

    db.query(
        "SELECT * FROM usuarios WHERE usuario = ?",
        [usuario],
        async (err, result) => {

            if(err || result.length === 0){
                return res.json({ success:false })
            }

            const user = result[0]

            const match = await bcrypt.compare(
                senha,
                user.senha
            )

            if(match){

                res.json({
                    success:true,
                    id:user.id,
                    tipo:user.tipo
                })

            } else {

                res.json({ success:false })
            }
        }
    )
})

module.exports = router