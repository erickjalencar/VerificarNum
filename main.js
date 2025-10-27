const key = "5052f3ed17d5353873b8f5c9355d9a25"


function pesquisarNum(){
    let num = document.getElementById("tel").value;
    console.log(num);
    dadosAPI(num)
}

async function dadosAPI(num) {
    let dados = await fetch(`https://apilayer.net/api/validate?access_key=5052f3ed17d5353873b8f5c9355d9a25&number=${encodeURIComponent(num)}&country_code=&format=1`)
    .then(response => response.json())
    console.log(dados); 
    trocarDados(dados)
}

function trocarDados(dados){
    document.getElementById("valido").innerHTML =  `Válido: ${dados.valid ? "Sim" : "Não"}`
    document.getElementById("numVerificado").innerHTML = "Número: " + dados.number
    document.getElementById("tipo").innerHTML = "Tipo de linha: " + dados.line_type
    document.getElementById("codigoPais").innerHTML = "Código do país: " + dados.country_code
    document.getElementById("nomePais").innerHTML = "Nome do país: " + dados.country_name
    document.getElementById("local").innerHTML = "Localização: " + dados.location
}