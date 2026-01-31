function addHabilidade () {

    let div = document.createElement("div")

    div.style.width = "1500px"
    div.style.height = "700px"
    div.className = "removable"
    div.style.backgroundColor = "#404040"
    div.style.position = "absolute"
    div.style.marginLeft = "-900px"
    div.style.marginTop = "100px"
    div.style.borderRadius = "1%"
    div.id="addH"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "40px"
    btn.style.height= "40px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#404040"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "540px"
    btn.style.marginTop= "120px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other"). appendChild(btn)

    btn.onclick = () => {
        div.remove()
        btn.remove()
        h1.remove()
        h3.remove()
        nome.remove()
        h3_.remove()
        Descrição.remove()
        add.remove()
    }

    let h1 = document.createElement("h1")

    h1.textContent = "Habilidade"
    h1.style.color = "white"
    h1.style.marginLeft = "20px"
    h1.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h1)

    let h3 = document.createElement("h3")

    h3.textContent = "Nome:"
    h3.style.color = "white"
    h3.style.marginLeft = "20px"
    h3.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h3)

    let nome = document.createElement("input")

    nome.type = "text"
    nome.className = "texts"
    nome.style.backgroundColor = "#1f1f1f"
    nome.style.border = "1px solid gray"
    nome.style.marginTop = "-5px"
    nome.style.marginLeft = "20px"

    document.getElementById("addH"). appendChild(nome)  



    

    let h3_ = document.createElement("h3")

    h3_.textContent = "Descrição"
    h3_.style.color = "white"
    h3_.style.width = "300px"
    h3_.style.marginLeft = "20px"
    h3_.style.marginTop = "100px"
    h3_.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h3_)

    let Descrição = document.createElement("textarea")

    Descrição.style.width = "1455px"
    Descrição.style.height = "380px"
    Descrição.style.marginTop = "-5px"
    Descrição.style.marginLeft = "20px"
    Descrição.style.backgroundColor = "#1f1f1f"
    Descrição.style.border = "1px solid gray"
    Descrição.style.color = "white"
    Descrição.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH").appendChild(Descrição)  

    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "-80px"
    add.style.marginTop = "405px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Concluir"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "18px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    document.getElementById("addH").appendChild(add)

    add.onclick = () => {
        div.remove()
        btn.remove()
        h1.remove()
        h3.remove()
        nome.remove()
        h3_.remove()
        Descrição.remove()
        add.remove()
    }

}















function addMagia () {

    let div = document.createElement("div")

    div.style.width = "1500px"
    div.style.height = "700px"
    div.className = "removable"
    div.style.backgroundColor = "#404040"
    div.style.position = "absolute"
    div.style.marginLeft = "-900px"
    div.style.marginTop = "100px"
    div.style.borderRadius = "1%"
    div.id="addH"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "40px"
    btn.style.height= "40px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#404040"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "540px"
    btn.style.marginTop= "120px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other"). appendChild(btn)

    btn.onclick = () => {
        div.remove()
        btn.remove()
        h1.remove()
        h3.remove()
        nome.remove()
        h3_.remove()
        Descrição.remove()
        add.remove()
    }




    
    let h1 = document.createElement("h1")

    h1.textContent = "Magia"
    h1.style.color = "white"
    h1.style.marginLeft = "20px"
    h1.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h1)

    let h3 = document.createElement("h3")

    h3.textContent = "Nome:"
    h3.style.color = "white"
    h3.style.marginLeft = "20px"
    h3.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h3)

    let nome = document.createElement("input")

    nome.type = "text"
    nome.className = "texts"
    nome.style.backgroundColor = "#1f1f1f"
    nome.style.border = "1px solid gray"
    nome.style.marginTop = "-5px"
    nome.style.marginLeft = "20px"

    document.getElementById("addH"). appendChild(nome)  



    

    let h3_ = document.createElement("h3")

    h3_.textContent = "Descrição"
    h3_.style.color = "white"
    h3_.style.width = "300px"
    h3_.style.marginLeft = "20px"
    h3_.style.marginTop = "100px"
    h3_.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h3_)

    let Descrição = document.createElement("textarea")

    Descrição.style.width = "1455px"
    Descrição.style.height = "380px"
    Descrição.style.marginTop = "-5px"
    Descrição.style.marginLeft = "20px"
    Descrição.style.backgroundColor = "#1f1f1f"
    Descrição.style.border = "1px solid gray"
    Descrição.style.color = "white"
    Descrição.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH").appendChild(Descrição)  

    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "-80px"
    add.style.marginTop = "405px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Concluir"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "18px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    document.getElementById("addH").appendChild(add)

    add.onclick = () => {
        div.remove()
        btn.remove()
        h1.remove()
        h3.remove()
        nome.remove()
        h3_.remove()
        Descrição.remove()
        add.remove()
    }

}











function addInventario () {

    let div = document.createElement("div")

    div.style.width = "1500px"
    div.style.height = "700px"
    div.className = "removable"
    div.style.backgroundColor = "#404040"
    div.style.position = "absolute"
    div.style.marginLeft = "-900px"
    div.style.marginTop = "100px"
    div.style.borderRadius = "1%"
    div.id="addH"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "40px"
    btn.style.height= "40px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#404040"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "540px"
    btn.style.marginTop= "120px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other"). appendChild(btn)

    btn.onclick = () => {
        div.remove()
        btn.remove()
        h1.remove()
        h3.remove()
        nome.remove()
        h3_.remove()
        Descrição.remove()
        add.remove()
    }

    let h1 = document.createElement("h1")

    h1.textContent = "Item"
    h1.style.color = "white"
    h1.style.marginLeft = "20px"
    h1.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h1)

    let h3 = document.createElement("h3")

    h3.textContent = "Nome:"
    h3.style.color = "white"
    h3.style.marginLeft = "20px"
    h3.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h3)

    let nome = document.createElement("input")

    nome.type = "text"
    nome.className = "texts"
    nome.style.backgroundColor = "#1f1f1f"
    nome.style.border = "1px solid gray"
    nome.style.marginTop = "-5px"
    nome.style.marginLeft = "20px"

    document.getElementById("addH"). appendChild(nome)  



    

    let h3_ = document.createElement("h3")

    h3_.textContent = "Descrição"
    h3_.style.color = "white"
    h3_.style.width = "300px"
    h3_.style.marginLeft = "20px"
    h3_.style.marginTop = "100px"
    h3_.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH"). appendChild(h3_)

    let Descrição = document.createElement("textarea")

    Descrição.style.width = "1455px"
    Descrição.style.height = "380px"
    Descrição.style.marginTop = "-5px"
    Descrição.style.marginLeft = "20px"
    Descrição.style.backgroundColor = "#1f1f1f"
    Descrição.style.border = "1px solid gray"
    Descrição.style.color = "white"
    Descrição.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("addH").appendChild(Descrição)  

    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "-80px"
    add.style.marginTop = "405px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Concluir"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "18px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    document.getElementById("addH").appendChild(add)

    add.onclick = () => {
        div.remove()
        btn.remove()
        h1.remove()
        h3.remove()
        nome.remove()
        h3_.remove()
        Descrição.remove()
        add.remove()
    }

}






