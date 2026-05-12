function logar(){

    const usuario = document.getElementById("user").value

    const senha = document.getElementById("senha").value

    // validações

    if(usuario.trim() === ""){

        document.getElementById("result").innerText =
            "Digite o usuário"

        return
    }

    if(senha.trim() === ""){

        document.getElementById("result").innerText =
            "Digite a senha"

        return
    }

    fetch("/auth/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            usuario,
            senha
        })
    })

    .then(r => r.json())

    .then(data => {

        if(data.success){

            // salva sessão local

            localStorage.setItem("userId", data.id)

            localStorage.setItem("tipo", data.tipo)

            // redireciona

            if(data.tipo === "admin"){

                location.href = "/admin.html"

            } else {

                location.href = "/user.html"
            }

        } else {

            document.getElementById("result").innerText =
                "Usuário ou senha inválidos"
        }
    })

    .catch(err => {

        console.log(err)

        document.getElementById("result").innerText =
            "Erro no servidor"
    })
}