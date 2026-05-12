if(!localStorage.getItem("userId")){

    location.href = "/index.html"
}

let latitude = ""
let longitude = ""

function deslogar(){

    localStorage.clear()

    location.href = "/index.html"
}

function pegarLocalizacao(){

    if(!navigator.geolocation){

        alert("Geolocalização não suportada")

        return
    }

    navigator.geolocation.getCurrentPosition(

        pos => {

            latitude = pos.coords.latitude

            longitude = pos.coords.longitude

            document.getElementById("local").innerHTML = `

                <strong>Localização capturada</strong><br>

                Latitude: ${latitude}<br>

                Longitude: ${longitude}
            `
        },

        erro => {

            console.log(erro)

            alert("Erro ao pegar localização")
        }
    )
}

function enviar(){

    const tipo = document.getElementById("tipo").value

    const descricao =
        document.getElementById("descricao").value

    const imagem =
        document.getElementById("imagem").files[0]

    // validações

    if(tipo === ""){

        alert("Selecione o tipo do problema")

        return
    }

    if(descricao.trim() === ""){

        alert("Digite uma descrição")

        return
    }

    if(latitude === "" || longitude === ""){

        alert("Capture a localização")

        return
    }

    if(!imagem){

        alert("Tire ou selecione uma foto")

        return
    }

    const formData = new FormData()

    formData.append("tipo", tipo)

    formData.append("descricao", descricao)

    formData.append("latitude", latitude)

    formData.append("longitude", longitude)

    formData.append(
        "usuario_id",
        localStorage.getItem("userId")
    )

    formData.append("imagem", imagem)

    fetch("/reports/create", {

        method:"POST",

        body: formData
    })

    .then(r => r.json())

    .then(data => {

        if(data.success){

            alert("Reporte enviado com sucesso!")

            // limpar formulário

            document.getElementById("tipo").value = ""

            document.getElementById("descricao").value = ""

            document.getElementById("imagem").value = ""

            document.getElementById("local").innerHTML = ""

            latitude = ""

            longitude = ""

        } else {

            alert("Erro ao enviar reporte")
        }
    })

    .catch(err => {

        console.log(err)

        alert("Erro no servidor")
    })
}