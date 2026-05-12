function cadastrar(){

    const nome = document.getElementById("nome").value

    const usuario = document.getElementById("usuario").value

    const email = document.getElementById("email").value

    const senha = document.getElementById("senha").value

    // validações

    if(nome.trim() === ""){
        alert("Digite o nome")
        return
    }

    if(usuario.trim() === ""){
        alert("Digite o usuário")
        return
    }

    if(email.trim() === ""){
        alert("Digite o email")
        return
    }

    if(senha.trim() === ""){
        alert("Digite a senha")
        return
    }

    fetch("/auth/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            nome,
            usuario,
            email,
            senha
        })
    })

    .then(r => r.json())

    .then(data => {

        if(data.success){

            alert("Cadastro realizado com sucesso!")

            location.href = "/index.html"

        } else {

            document.getElementById("result").innerText =
                "Erro ao cadastrar"
        }
    })

    .catch(err => {

        console.log(err)

        document.getElementById("result").innerText =
            "Erro no servidor"
    })
}