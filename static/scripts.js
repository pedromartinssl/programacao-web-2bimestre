function mensagem(){
    alert('Olá Mundo!')
    alert(document.getElementById('item1').value)
}

function mais(){
    novo = document.createElement("input");
    novo.name = "item";
    novo.type = "text"
    itens = document.getElementsByName("item");
    novo.id = "item"+itens.length;
    div_itens = document.getElementById("div-itens");
    div_itens.appendChild(novo);
    br = document.createElement("br");
    div_itens.appendChild(br);
    novo.addEventListener("Keypress", function(){mudarCor(this)})
}

function mudarCor(obj) {
    obj.style.backgroundcolor = "yellow"
}