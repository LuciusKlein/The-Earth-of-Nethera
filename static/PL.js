function selectFile() {
    document.getElementById("files").click();
    seekValue = document.getElementById("files")
    console.log(seekValue.value)
    let changeImage = document.getElementById("select")

    const file = seekValue.files[0]
    const imageURL = URL.createObjectURL(file);

    changeImage.style.backgroundImage = `url('${imageURL}')`;   
    

}

function changePro() {
    const pro = document.getElementById("P/RO")
    const level = document.getElementById("level")

    pro.textContent = level.value
}


function changeDef() {
    const def = document.getElementById("defense")
    const agi = document.getElementById("agi")

    if (agi.value === "") {
        agi.value = 0   
    }
    def.textContent = (10 + parseInt(agi.value))
}

function combate() {
    
    document.querySelectorAll(".removable").forEach(el => el.remove())

    let div = document.createElement("div")

    div.style.width = "720px"
    div.style.height = "790px"
    div.className = "removable"
    div.style.backgroundColor = "#2f2f2f"
    div.style.position = "absolute"
    div.style.marginLeft = "20px"
    div.style.marginTop = "100px"
    div.style.border = "3px solid #B22222"

    document.getElementById("other").appendChild(div)

    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "600px"
    add.style.marginTop = "120px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Adicionar"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "24px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    add.onclick = () => {
        addInventario()
    }

    document.getElementById("other").appendChild(add)
    
}

function habilidade() {
    
    document.querySelectorAll(".removable").forEach(el => el.remove())

    let div = document.createElement("div")

    div.style.width = "720px"
    div.style.height = "790px"
    div.className = "removable"
    div.style.backgroundColor = "#2f2f2f"
    div.style.position = "absolute"
    div.style.marginLeft = "20px"
    div.style.marginTop = "100px"
    div.style.border = "3px solid #FFD700"

    document.getElementById("other").appendChild(div)

    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "600px"
    add.style.marginTop = "120px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Adicionar"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "24px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    add.onclick = () => {
        addHabilidade()
    }

    document.getElementById("other").appendChild(add)
}


function magia() {
    
    document.querySelectorAll(".removable").forEach(el => el.remove())

    let div = document.createElement("div")

    div.style.width = "720px"
    div.style.height = "790px"
    div.className = "removable"
    div.style.backgroundColor = "#2f2f2f"
    div.style.position = "absolute"
    div.style.marginLeft = "20px"
    div.style.marginTop = "100px"
    div.style.border = "3px solid #7B68EE"

    document.getElementById("other").appendChild(div)


    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "600px"
    add.style.marginTop = "120px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Adicionar"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "24px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    add.onclick = () => {
        addMagia()
    }

    document.getElementById("other").appendChild(add)




    let h1 = document.createElement("h1")

    h1.innerHTML = "DT DOS RITUAIS"
    h1.className = "removable"
    h1.style.position = "absolute"
    h1.style.marginLeft = "530px"
    h1.style.marginTop = "180px"
    h1.style.fontFamily = "Franklin Gothic Medium"
    h1.style.color = "white"
    h1.style.fontSize = "16px"

    document.getElementById("other").appendChild(h1)

    let input1 = document.createElement("input")

    input1.type = "text"
    input1.id = "DTrtl"
    input1.className = "removable texts"
    input1.style.marginLeft = "155px"
    input1.style.width = "25px"
    input1.style.height = "25px"
    input1.style.border = "1px solid white"
    input1.style.marginTop = "175px"
    input1.style.marginLeft = "660px"

    let pre = document.getElementById("pre")
    let pro = document.getElementById("level")




    input1.value = 10 + parseInt(pre.value, 10) + parseInt(pro.value, 10)

    document.getElementById("other").appendChild(input1)


    let h1_elem = document.createElement("h1")

    h1_elem.innerHTML = "Elementos <br> afinados"
    h1_elem.style.textAlign = "center"
    h1_elem.className = "removable"
    h1_elem.style.position = "absolute"
    h1_elem.style.marginLeft = "40px"
    h1_elem.style.marginTop = "120px"
    h1_elem.style.fontFamily = "Franklin Gothic Medium"
    h1_elem.style.color = "white"
    h1_elem.style.fontSize = "32px"

    document.getElementById("other").appendChild(h1_elem)

    let textarea = document.createElement("textarea")

    textarea.style.width = "150px"
    textarea.className = "removable"
    textarea.style.backgroundColor = "#202020"
    textarea.style.height = "60px"
    textarea.style.position = "absolute"
    textarea.style.marginLeft = "40px"
    textarea.style.marginTop = "200px"
    textarea.style.fontSize = "18px"
    textarea.style.color = "white"
    textarea.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other").appendChild(textarea)

    

    


}


function inventario() {
    
    document.querySelectorAll(".removable").forEach(el => el.remove())

    let div = document.createElement("div")

    div.style.width = "720px"
    div.style.height = "790px"
    div.className = "removable"
    div.style.backgroundColor = "#2f2f2f"
    div.style.position = "absolute"
    div.style.marginLeft = "20px"
    div.style.marginTop = "100px"
    div.style.border = "3px solid #556B2F"

    document.getElementById("other").appendChild(div)

    let add = document.createElement("button")

    add.style.width = "auto"
    add.style.height = "35px"
    add.style.position = "absolute"
    add.style.marginLeft = "600px"
    add.style.marginTop = "120px"
    add.style.border = "none"
    add.style.backgroundColor = "#a347ff"
    add.textContent = "Adicionar"
    add.style.fontFamily = "Franklin Gothic Medium"
    add.style.fontSize = "24px"
    add.style.color = "white"
    add.style.cursor = "pointer"

    add.onclick = () => {
        addInventario()
    }

    document.getElementById("other").appendChild(add)


    let h2 = document.createElement("h2")

    h2.textContent = "Dinheiro:"
    h2.style.color = "white"
    h2.style.width = "300px"
    h2.style.position = "absolute"
    h2.style.marginLeft = "50px"
    h2.style.marginTop = "200px"
    h2.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other"). appendChild(h2)


    let h2_ = document.createElement("h2")

    h2_.textContent = "Título:"
    h2_.style.color = "white"
    h2_.style.width = "100px"
    h2_.style.position = "absolute"
    h2_.style.marginLeft = "480px"
    h2_.style.marginTop = "200px"
    h2_.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other"). appendChild(h2_)



    let h2_lmtC = document.createElement("h2")

    h2_lmtC.textContent = "Limite de Categoria:"
    h2_lmtC.style.color = "white"
    h2_lmtC.style.width = "300px"
    h2_lmtC.style.position = "absolute"
    h2_lmtC.style.marginLeft = "50px"
    h2_lmtC.style.marginTop = "300px"
    h2_lmtC.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other"). appendChild(h2_lmtC)


    let h2_NInv = document.createElement("h2")

    h2_NInv.textContent = "Itens no Inventário:"
    h2_NInv.style.color = "white"
    h2_NInv.style.width = "300px"
    h2_NInv.style.position = "absolute"
    h2_NInv.style.marginLeft = "50px"
    h2_NInv.style.marginTop = "330px"
    h2_NInv.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other"). appendChild(h2_NInv)

    let h2_Carga = document.createElement("h2")

    h2_Carga.textContent = "Carga:"
    h2_Carga.style.color = "white"
    h2_Carga.style.width = "50px"
    h2_Carga.style.position = "absolute"
    h2_Carga.style.marginLeft = "480px"
    h2_Carga.style.marginTop = "400px"
    h2_Carga.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other"). appendChild(h2_Carga)

}

function perfil() {
    
    document.querySelectorAll(".removable").forEach(el => el.remove())

    let div = document.createElement("div")

    div.style.width = "720px"
    div.style.height = "790px"
    div.className = "removable"
    div.style.backgroundColor = "#2f2f2f"
    div.style.position = "absolute"
    div.style.marginLeft = "20px"
    div.style.marginTop = "100px"
    div.style.border = "3px solid #708090"

    document.getElementById("other").appendChild(div)

    let h1 = document.createElement("h1")

    h1.innerHTML = "Classe: <br> Trilha: <br> Origem: <br> Raça:"
    h1.className = "removable"
    h1.style.position = "absolute"
    h1.style.marginLeft = "30px"
    h1.style.marginTop = "120px"
    h1.style.fontFamily = "Franklin Gothic Medium"
    h1.style.color = "white"

    document.getElementById("other").appendChild(h1)

    let h1_ = document.createElement("h1")

    h1_.innerHTML = "Karma <br> <br> Tendência"
    h1_.style.textAlign = "center"
    h1_.className = "removable"
    h1_.style.position = "absolute"
    h1_.style.marginLeft = "500px"
    h1_.style.marginTop = "120px"
    h1_.style.fontFamily = "Franklin Gothic Medium"
    h1_.style.color = "white"

    document.getElementById("other").appendChild(h1_)

    let tendencia = document.createElement("input")

    tendencia.type = "text"
    tendencia.className = "removable texts"
    tendencia.style.marginLeft = "465px"
    tendencia.style.textAlign = "center"
    tendencia.style.marginTop = "235px"

    document.getElementById("other").appendChild(tendencia)

    let karma = document.createElement("input")

    karma.type = "text"
    karma.className = "removable texts"
    karma.style.marginLeft = "545px"
    karma.style.textAlign = "center"
    karma.style.marginTop = "165px"
    karma.style.width = "40px"

    document.getElementById("other").appendChild(karma)

    let classe = document.createElement("button")

    classe.textContent = "Classe"
    classe.className = "inputButton  removable"
    classe.id = "clss"
    classe.style.height = "25px"
    classe.style.width = "220px"
    classe.style.position = "absolute"
    classe.style.marginLeft = "155px"
    classe.style.marginTop = "130px"
    classe.style.fontSize = "21px"

    classe.onclick = () => {

        if (document.getElementById("classe")) {
            return;
        } 

        let div = document.createElement("div")

        div.style.width = "fit-content"
        div.style.height = "fit-content"
        div.style.display = "flex"
        div.style.flexDirection = "column"
        div.style.justifyContent = "flex-start"
        div.style.border = "1px solid black"
        div.style.backgroundColor = "#202020"
        div.style.position = "absolute"
        div.style.marginLeft = "215px"
        div.style.marginTop = "170px"
        div.style.gap = "10px"
        div.className = "removable"
        div.id="classe"

        document.getElementById("other").appendChild(div)

        let arcnst = document.createElement("button")


        arcnst.textContent = "Arcanista"
        arcnst.className = "inputButton  removable"
        arcnst.style.backgroundColor = "#202020"
        arcnst.style.fontSize = "21px"

        arcnst.onclick = () => {
            let destroy = document.getElementById("classe")
            let change = document.getElementById("clss")

            change.textContent = "Arcanista"
            profci()
            destroy.remove()
        }

        document.getElementById("classe").appendChild(arcnst)

        

        let vrsd = document.createElement("button")


        vrsd.textContent = "Versado"
        vrsd.className = "inputButton removable"
        vrsd.style.backgroundColor = "#202020"
        vrsd.style.fontSize = "21px"

        vrsd.onclick = () => {
            let destroy = document.getElementById("classe")
            let change = document.getElementById("clss")

            change.textContent = "Versado"
            profci()
            destroy.remove()
        }

        document.getElementById("classe").appendChild(vrsd)

        let btlhst = document.createElement("button")


        btlhst.textContent = "Batalhador"
        btlhst.className = "inputButton removable"
        btlhst.style.backgroundColor = "#202020"
        btlhst.style.fontSize = "21px"

        btlhst.onclick = () => {
            let destroy = document.getElementById("classe")
            let change = document.getElementById("clss")

            change.textContent = "Batalhador"
            profci()
            destroy.remove()
        }

        document.getElementById("classe").appendChild(btlhst)
    }

    document.getElementById("other").appendChild(classe)







    let Trilha = document.createElement("button")

    Trilha.textContent = "Trilha"
    Trilha.className = "inputButton  removable"
    Trilha.id = "clss"
    Trilha.style.height = "25px"
    Trilha.style.width = "220px"
    Trilha.style.position = "absolute"
    Trilha.style.marginLeft = "155px"
    Trilha.style.marginTop = "165px"
    Trilha.style.fontSize = "21px"

    Trilha.onclick = () => {

        if (document.getElementById("Trilha")) {
            return;
        } 

        let div = document.createElement("div")

        div.style.width = "fit-content"
        div.style.height = "fit-content"
        div.style.display = "flex"
        div.style.flexDirection = "column"
        div.style.justifyContent = "flex-start"
        div.style.border = "1px solid black"
        div.style.backgroundColor = "#202020"
        div.style.position = "absolute"
        div.style.marginLeft = "215px"
        div.style.marginTop = "170px"
        div.style.gap = "10px"
        div.className = "removable"
        div.id="classe"

        document.getElementById("other").appendChild(div)

        let arcnst = document.createElement("button")


        arcnst.textContent = "Arcanista"
        arcnst.className = "inputButton  removable"
        arcnst.style.backgroundColor = "#202020"
        arcnst.style.fontSize = "21px"

        arcnst.onclick = () => {
            let destroy = document.getElementById("classe")
            let change = document.getElementById("clss")

            change.textContent = "Arcanista"
            change.value = "a"
            destroy.remove()
        }

        document.getElementById("classe").appendChild(arcnst)

        

        let vrsd = document.createElement("button")


        vrsd.textContent = "Versado"
        vrsd.className = "inputButton removable"
        vrsd.style.backgroundColor = "#202020"
        vrsd.style.fontSize = "21px"

        vrsd.onclick = () => {
            let destroy = document.getElementById("classe")
            let change = document.getElementById("clss")

            change.textContent = "Versado"
            destroy.remove()
        }

        document.getElementById("classe").appendChild(vrsd)

        let btlhst = document.createElement("button")


        btlhst.textContent = "Batalhador"
        btlhst.className = "inputButton removable"
        btlhst.style.backgroundColor = "#202020"
        btlhst.style.fontSize = "21px"

        btlhst.onclick = () => {
            let destroy = document.getElementById("classe")
            let change = document.getElementById("clss")

            change.textContent = "Batalhador"
            destroy.remove()
        }

        document.getElementById("classe").appendChild(btlhst)
    }

    document.getElementById("other").appendChild(Trilha)








    let input3 = document.createElement("input")

    input3.type = "text"
    input3.className = "removable texts"
    input3.style.marginLeft = "155px"
    input3.style.marginTop = "200px"

    document.getElementById("other").appendChild(input3)

    let input4 = document.createElement("input")

    input4.type = "text"
    input4.className = "removable texts"
    input4.style.marginLeft = "155px"
    input4.style.marginTop = "235px"

    document.getElementById("other").appendChild(input4)

    let label1 = document.createElement("label")

    label1.textContent = "Anotações"
    label1.style.color = "white"
    label1.className = "removable Laba"
    label1.id="anotacoes"
    label1.style.position = "absolute"
    label1.style.marginLeft = "30px"
    label1.style.marginTop = "350px"
    label1.style.fontSize = "32px"
    label1.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other").appendChild(label1)

    let button1 = document.createElement("button")

    button1.type="radio"
    button1.name="perfil"
    button1.className = "removable aba"
    button1.style.display = "none"

    document.getElementById("anotacoes").appendChild(button1)

    button1.onclick = () => {
        createAnot()
    }

    let label2 = document.createElement("label")

    label2.textContent = "Traços e Personalidade"
    label2.style.color = "white"
    label2.className = "removable Laba"
    label2.id="trcprs"
    label2.style.position = "absolute"
    label2.style.marginLeft = "30px"
    label2.style.marginTop = "400px"
    label2.style.fontSize = "32px"
    label2.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other").appendChild(label2)

    let button2 = document.createElement("button")

    button2.type="radio"
    button2.name="perfil"
    button2.className = "removable aba"
    button2.style.display = "none"

    document.getElementById("trcprs").appendChild(button2)

    button2.onclick = () => {
        createtrcprs()
    }

    let label3 = document.createElement("label")

    label3.textContent = "Aparência"
    label3.style.color = "white"
    label3.className = "removable Laba"
    label3.id="apar"
    label3.style.position = "absolute"
    label3.style.marginLeft = "30px"
    label3.style.marginTop = "450px"
    label3.style.fontSize = "32px"
    label3.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other").appendChild(label3)

    let button3 = document.createElement("button")

    button3.type="radio"
    button3.name="perfil"
    button3.className = "removable aba"
    button3.style.display = "none"

    document.getElementById("apar").appendChild(button3)
    
    button3.onclick = () => {
        createApar()
    }

    let label4 = document.createElement("label")

    label4.textContent = "História, Origem e Passado"
    label4.style.color = "white"
    label4.className = "removable Laba"
    label4.id="histPass"
    label4.style.position = "absolute"
    label4.style.marginLeft = "30px"
    label4.style.marginTop = "500px"
    label4.style.fontSize = "32px"
    label4.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other").appendChild(label4)

    let button4 = document.createElement("button")

    button4.type="radio"
    button4.name="perfil"
    button4.className = "removable aba"
    button4.style.display = "none"

    document.getElementById("histPass").appendChild(button4)

    button4.onclick = () => {
        createhistPass()
    }

    let label5 = document.createElement("label")

    label5.textContent = "Relacionamentos e Alianças"
    label5.style.color = "white"
    label5.className = "removable Laba"
    label5.id="RelAli"
    label5.style.position = "absolute"
    label5.style.marginLeft = "30px"
    label5.style.marginTop = "550px"
    label5.style.fontSize = "32px"
    label5.style.fontFamily = "Franklin Gothic Medium"

    document.getElementById("other").appendChild(label5)

    let button5 = document.createElement("button")

    button5.type="radio"
    button5.name="perfil"
    button5.className = "removable aba"
    button5.style.display = "none"

    document.getElementById("RelAli").appendChild(button5)

    button5.onclick = () => {
        createRelAli()
    }

}

function createAnot() {

    let div = document.createElement("div")

    div.style.width = "700px"
    div.style.height = "530px"
    div.className = "removable"
    div.id = "anot"
    div.style.backgroundColor = "#202020"
    div.style.border = "3px solid #708090"
    div.style.position ="absolute"
    div.style.marginLeft="30px"
    div.style.marginTop="350px"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "25px"
    btn.style.height= "25px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#2f2f2f"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "710px"
    btn.style.marginTop= "325px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other").appendChild(btn)

    let anot = document.createElement("textarea")

    anot.style.width = "650px"
    anot.style.height = "480px"
    anot.style.marginLeft = "20px"
    anot.style.marginTop =  "20px"
    anot.style.backgroundColor ="#2f2f2f"
    anot.style.color = "white"
    anot.style.fontSize = "24px"
    anot.style.border = "3px solid black"
    anot.id = "anotTEXT"


    document.getElementById("anot").appendChild(anot)

    btn.onclick = () => {
        btn.remove()
        div.remove()
        anot.remove()
    }
}


function createtrcprs() {

    let div = document.createElement("div")

    div.style.width = "700px"
    div.style.height = "530px"
    div.className = "removable"
    div.id = "anot"
    div.style.backgroundColor = "#202020"
    div.style.border = "3px solid #708090"
    div.style.position ="absolute"
    div.style.marginLeft="30px"
    div.style.marginTop="350px"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "25px"
    btn.style.height= "25px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#2f2f2f"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "710px"
    btn.style.marginTop= "325px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other").appendChild(btn)

    let anot = document.createElement("textarea")

    anot.style.width = "650px"
    anot.style.height = "480px"
    anot.style.marginLeft = "20px"
    anot.style.marginTop =  "20px"
    anot.style.backgroundColor ="#2f2f2f"
    anot.style.color = "white"
    anot.style.fontSize = "24px"
    anot.style.border = "3px solid black"
    anot.id = "trcprsTEXT"


    document.getElementById("anot").appendChild(anot)

    btn.onclick = () => {
        btn.remove()
        div.remove()
        anot.remove()
    }
}

function createApar() {

    let div = document.createElement("div")

    div.style.width = "700px"
    div.style.height = "530px"
    div.className = "removable"
    div.id = "anot"
    div.style.backgroundColor = "#202020"
    div.style.border = "3px solid #708090"
    div.style.position ="absolute"
    div.style.marginLeft="30px"
    div.style.marginTop="350px"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "25px"
    btn.style.height= "25px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#2f2f2f"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "710px"
    btn.style.marginTop= "325px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other").appendChild(btn)

    let anot = document.createElement("textarea")

    anot.style.width = "650px"
    anot.style.height = "480px"
    anot.style.marginLeft = "20px"
    anot.style.marginTop =  "20px"
    anot.style.backgroundColor ="#2f2f2f"
    anot.style.color = "white"
    anot.style.fontSize = "24px"
    anot.style.border = "3px solid black"
    anot.id = "AparTEXT"


    document.getElementById("anot").appendChild(anot)

    btn.onclick = () => {
        btn.remove()
        div.remove()
        anot.remove()
    }
}

function createhistPass() {

    let div = document.createElement("div")

    div.style.width = "700px"
    div.style.height = "530px"
    div.className = "removable"
    div.id = "anot"
    div.style.backgroundColor = "#202020"
    div.style.border = "3px solid #708090"
    div.style.position ="absolute"
    div.style.marginLeft="30px"
    div.style.marginTop="350px"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "25px"
    btn.style.height= "25px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#2f2f2f"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "710px"
    btn.style.marginTop= "325px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other").appendChild(btn)

    let anot = document.createElement("textarea")

    anot.style.width = "650px"
    anot.style.height = "480px"
    anot.style.marginLeft = "20px"
    anot.style.marginTop =  "20px"
    anot.style.backgroundColor ="#2f2f2f"
    anot.style.color = "white"
    anot.style.fontSize = "24px"
    anot.style.border = "3px solid black"
    anot.id = "histPassTEXT"


    document.getElementById("anot").appendChild(anot)

    btn.onclick = () => {
        btn.remove()
        div.remove()
        anot.remove()
    }
}

function createRelAli() {

    let div = document.createElement("div")

    div.style.width = "700px"
    div.style.height = "530px"
    div.className = "removable"
    div.id = "anot"
    div.style.backgroundColor = "#202020"
    div.style.border = "3px solid #708090"
    div.style.position ="absolute"
    div.style.marginLeft="30px"
    div.style.marginTop="350px"

    document.getElementById("other").appendChild(div)

    let btn = document.createElement("button")

    btn.style.width= "25px"
    btn.style.height= "25px"
    btn.className = "removable"
    btn.style.backgroundImage=`url('static/close.png')`
    btn.style.backgroundColor="#2f2f2f"
    btn.style.backgroundSize= "cover"
    btn.style.position= "absolute"
    btn.style.marginLeft= "710px"
    btn.style.marginTop= "325px"
    btn.style.border= "none"
    btn.style.cursor= "pointer"

    document.getElementById("other").appendChild(btn)

    let anot = document.createElement("textarea")

    anot.style.width = "650px"
    anot.style.height = "480px"
    anot.style.marginLeft = "20px"
    anot.style.marginTop =  "20px"
    anot.style.backgroundColor ="#2f2f2f"
    anot.style.color = "white"
    anot.style.fontSize = "24px"
    anot.style.border = "3px solid black"
    anot.id = "RelAli   TEXT"


    document.getElementById("anot").appendChild(anot)

    btn.onclick = () => {
        btn.remove()
        div.remove()
        anot.remove()
    }
}


















function changeHP() {
    if (document.getElementById("clss")) {

        let classe = document.getElementById("clss")
        let vig = document.getElementById("vig")
        let pro = document.getElementById("P/RO")
        let hp = document.getElementById("hp")

        const proval = parseInt(pro.textContent, 10) -1
        const vigval = parseInt(vig.value, 10) 

        if (classe.textContent === "Classe") {
            hp.value = ((1 + vigval) * proval) + 8 + vigval
        }
        
        if (classe.textContent === "Arcanista") {
            hp.value = ((2 + vigval) * proval) + 12 + vigval
        } 

        if (classe.textContent === "Versado") {
            hp.value = ((3 + vigval) * proval) + 16 + vigval
        } 

        if (classe.textContent === "Batalhador") {
            hp.value = ((4 + vigval) * proval) + 20 + vigval
        } 
    }
}

function changePE() {

        console.log("batata")
        let pre = document.getElementById("pre")
        let pro = document.getElementById("P/RO")
        let pe = document.getElementById("pe")

        const proval = parseInt(pro.textContent, 10) -1
        const preval = parseInt(pre.value, 10) 

        
        pe.value = ((3 + preval) * proval) + 3 + preval

    }


    function changePM() {
    if (document.getElementById("clss")) {

        let classe = document.getElementById("clss")
        let pro = document.getElementById("P/RO")
        let pm = document.getElementById("pm")

        const proval = parseInt(pro.textContent, 10) -1
        const vigval = parseInt(vig.value, 10) 

        if (classe.textContent === "Classe") {
            pm.value = (1 * proval) + 1 
        }
        
        if (classe.textContent === "Arcanista") {
            pm.value = (4 * proval) + 4 
        } 

        if (classe.textContent === "Versado") {
            pm.value = (3 * proval) + 3 
        } 

        if (classe.textContent === "Batalhador") {
            pm.value = (2 * proval) + 2 
        } 
    }
}










function changeDT() {

    if (document.getElementById("DTrtl")) {
        let dt = document.getElementById("DTrtl")
        let pre = document.getElementById("pre")
        let pro = document.getElementById("level")


        dt.value = 10 + parseInt(pre.value, 10) + parseInt(pro.value, 10)
    }
    
    

}


function profci() {
    changeHP()
    changePE()
    changePM()

    let classe = document.getElementById("clss")
    let prfoc = document.getElementById("prfoc")

        if (classe.textContent === "Classe") {
            prfoc.value = "Armas Simples"
        }
        
        if (classe.textContent === "Arcanista") {
            prfoc.value = "Armas Simples"
        } 

        if (classe.textContent === "Versado") {
            prfoc.value = "Armas Simples e Proteções Simples"
        } 

        if (classe.textContent === "Batalhador") {
            prfoc.value = "Armas Simples, Táticas e Proteções Simples"
        } 

}