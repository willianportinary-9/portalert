if(localStorage.getItem("tipo") !== "admin"){

    location.href = "/index.html"
}

let listaGlobal = []

function deslogar(){

    localStorage.clear()

    location.href = "/index.html"
}

function carregar(){

    fetch("/reports")

    .then(r => r.json())

    .then(lista => {

        listaGlobal = lista

        renderizar(lista)
    })
}

function renderizar(lista){

    const painel = document.getElementById("painel")

    painel.innerHTML = ""

    if(lista.length === 0){

        painel.innerHTML = `
            <div class="card">
                <h3>Nenhum reporte encontrado</h3>
            </div>
        `

        return
    }

    lista.forEach(i => {

        let classeStatus = ""

        if(i.status === "pendente"){
            classeStatus = "pendente"
        }

        if(i.status === "em andamento"){
            classeStatus = "andamento"
        }

        if(i.status === "concluído"){
            classeStatus = "concluido"
        }

        painel.innerHTML += `

        <div class="card">

            <h3>${i.tipo}</h3>

            <p>
                <strong>Descrição:</strong><br>
                ${i.descricao}
            </p>

            <div class="status ${classeStatus}">
                ${i.status}
            </div>

            <p>
                <strong>Usuário:</strong>
                ${i.nome}
            </p>

            <p>
                <strong>Latitude:</strong>
                ${i.latitude}
            </p>

            <p>
                <strong>Longitude:</strong>
                ${i.longitude}
            </p>

            <p>
                <strong>Data:</strong><br>
                ${new Date(i.data_criacao).toLocaleString()}
            </p>

            <img
            src="/uploads/${i.imagem}"
            class="foto"
            >

            <div class="acoes">

                <button
                class="btn-warning"
                onclick="alterar(${i.id}, 'pendente')"
                >
                    Pendente
                </button>

                <button
                class="btn-primary"
                onclick="alterar(${i.id}, 'em andamento')"
                >
                    Em andamento
                </button>

                <button
                class="btn-success"
                onclick="alterar(${i.id}, 'concluído')"
                >
                    Concluído
                </button>

            </div>

        </div>
        `
    })
}

function alterar(id, status){

    fetch(`/reports/status/${id}`, {

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify({
            status
        })
    })

    .then(r => r.json())

    .then(data => {

        if(data.success){

            carregar()
        }
    })
}

function filtrar(tipo){

    if(tipo === "todos"){

        renderizar(listaGlobal)

    } else {

        const filtrado = listaGlobal.filter(i => i.status === tipo)

        renderizar(filtrado)
    }
}

carregar()