// ==============================
// RIFA PONTE TRIÂNGULO
// script.js
// PARTE 1
// ==============================

const TOTAL_NUMEROS = 550;
const STORAGE = "rifa-ponte-triangulo";

const grade = document.getElementById("grade");

const modal = document.getElementById("modal");

const numeroSelecionado = document.getElementById("numeroSelecionado");

const nome = document.getElementById("nome");

const contato = document.getElementById("contato");

const vendedor = document.getElementById("vendedor");

const salvar = document.getElementById("salvar");

const liberar = document.getElementById("liberar");

const fechar = document.getElementById("fechar");

const buscar = document.getElementById("buscar");

const vendidos = document.getElementById("vendidos");

const disponiveis = document.getElementById("disponiveis");

const btnTodos = document.getElementById("todos");

const btnLivres = document.getElementById("livres");

const btnVendidos = document.getElementById("vendidosBtn");

const btnSortear = document.getElementById("sortear");

let numeroAtual = null;

let filtroAtual = "todos";

let rifa = {};



carregar();

criarGrade();

atualizarContadores();



function carregar(){

    const dados = localStorage.getItem(STORAGE);

    if(dados){

        rifa = JSON.parse(dados);

    }

}



function salvarStorage(){

    localStorage.setItem(

        STORAGE,

        JSON.stringify(rifa)

    );

}



function criarGrade(){

    grade.innerHTML="";

    for(let i=1;i<=TOTAL_NUMEROS;i++){

        criarNumero(i);

    }

}



function criarNumero(numero){

    const card=document.createElement("div");

    card.className="numero";



    const codigo=String(numero).padStart(3,"0");



    if(rifa[numero]){

        card.classList.add("vendido");

    }



    const comprador=rifa[numero]

        ?rifa[numero].nome

        :"Livre";



    card.innerHTML=`

        <h3>${codigo}</h3>

        <p>${comprador}</p>

    `;



    card.onclick=()=>abrir(numero);



    grade.appendChild(card);

}



function abrir(numero){

    numeroAtual=numero;



    numeroSelecionado.innerHTML=

        String(numero).padStart(3,"0");



    if(rifa[numero]){

        nome.value=rifa[numero].nome;

        contato.value=rifa[numero].contato;

        vendedor.value=rifa[numero].vendedor;

        liberar.style.display="block";

    }

    else{

        nome.value="";

        contato.value="";

        vendedor.value="";

        liberar.style.display="none";

    }



    modal.classList.add("ativo");

}



fechar.onclick=()=>{

    modal.classList.remove("ativo");

};



window.onclick=(e)=>{

    if(e.target===modal){

        modal.classList.remove("ativo");

    }

};



contato.addEventListener("input",()=>{

    let v=contato.value.replace(/\D/g,"");



    if(v.length>11)

        v=v.substring(0,11);



    if(v.length>6){

        v=v.replace(

            /(\d{2})(\d{5})(\d+)/,

            "($1) $2-$3"

        );

    }

    else if(v.length>2){

        v=v.replace(

            /(\d{2})(\d+)/,

            "($1) $2"

        );

    }



    contato.value=v;

});
// ==============================
// PARTE 2
// ==============================

salvar.onclick = () => {

    if(nome.value.trim() === ""){

        alert("Informe o nome do comprador.");

        return;

    }

    if(vendedor.value.trim() === ""){

        alert("Informe quem vendeu.");

        return;

    }

    rifa[numeroAtual] = {

        nome: nome.value.trim(),

        contato: contato.value.trim(),

        vendedor: vendedor.value.trim(),

        status: "vendido"

    };

    salvarStorage();

    modal.classList.remove("ativo");

    atualizarGrade();

    atualizarContadores();

};



liberar.onclick = () => {

    if(confirm("Deseja realmente liberar este número?")){

        delete rifa[numeroAtual];

        salvarStorage();

        modal.classList.remove("ativo");

        atualizarGrade();

        atualizarContadores();

    }

};



function atualizarGrade(){

    grade.innerHTML="";

    for(let i=1;i<=TOTAL_NUMEROS;i++){

        if(filtroAtual==="livres" && rifa[i]){

            continue;

        }

        if(filtroAtual==="vendidos" && !rifa[i]){

            continue;

        }

        criarNumero(i);

    }

}



function atualizarContadores(){

    let vendidosTotal = Object.keys(rifa).length;

    vendidos.innerHTML = vendidosTotal;

    disponiveis.innerHTML = TOTAL_NUMEROS - vendidosTotal;

}



buscar.addEventListener("keyup", ()=>{

    const texto = buscar.value.toLowerCase();

    const cards = document.querySelectorAll(".numero");

    cards.forEach(card=>{

        const conteudo = card.innerText.toLowerCase();

        if(conteudo.includes(texto)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});



btnTodos.onclick = ()=>{

    filtroAtual="todos";

    atualizarGrade();

};



btnLivres.onclick = ()=>{

    filtroAtual="livres";

    atualizarGrade();

};



btnVendidos.onclick = ()=>{

    filtroAtual="vendidos";

    atualizarGrade();

};
// ==============================
// PARTE 3
// ==============================

btnSortear.onclick = () => {

    const vendidosLista = Object.keys(rifa);

    if(vendidosLista.length === 0){

        alert("Ainda não há números vendidos.");

        return;

    }

    btnSortear.disabled = true;

    btnSortear.innerHTML = "Sorteando...";

    let contador = 0;

    const animacao = setInterval(()=>{

        const aleatorio = vendidosLista[
            Math.floor(Math.random()*vendidosLista.length)
        ];

        btnSortear.innerHTML =
        "🎉 " + String(aleatorio).padStart(3,"0");

        contador++;

        if(contador >= 25){

            clearInterval(animacao);

            const vencedor = vendidosLista[
                Math.floor(Math.random()*vendidosLista.length)
            ];

            const dados = rifa[vencedor];

            alert(

                "🏆 VENCEDOR DA RIFA\n\n" +

                "Número: " +

                String(vencedor).padStart(3,"0") +

                "\n\nComprador: " +

                dados.nome +

                "\nContato: " +

                dados.contato +

                "\nVendido por: " +

                dados.vendedor

            );

            btnSortear.disabled = false;

            btnSortear.innerHTML = "🎉 Sortear";

        }

    },90);

};



document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        modal.classList.remove("ativo");

    }

});



window.addEventListener("beforeunload",()=>{

    salvarStorage();

});



atualizarGrade();

atualizarContadores();

console.log("Rifa Ponte Triângulo carregada com sucesso.");
// ===== COPIAR CHAVE PIX =====

const copiarPix = document.getElementById("copiarPix");

if(copiarPix){

    copiarPix.onclick = async () => {

        try{

            await navigator.clipboard.writeText("pontetriangulo@gmail.com");

            copiarPix.innerHTML = "Copiado ✓";

            setTimeout(()=>{

                copiarPix.innerHTML = "Copiar";

            },2000);

        }catch{

            alert("Chave Pix: pontetriangulo@gmail.com");

        }

    };

}