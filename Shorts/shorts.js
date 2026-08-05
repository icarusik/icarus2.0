//============================
// BANCO DE IMAGENS
//============================

const produtos = {

    preta: [

        "shorts preto.jpeg",
          "pretoloiro.jpeg",
        "shortslo.jpeg",
        "trioshorts.jpeg",      

        
        
       
    ],

    cinza: [
        "shorts cinza (2).jpeg",  
        "shortsnay.jpeg",
        "shortsenzo.jpeg",
        "femeas shorts.jpeg",      

        

       
    ],

     azul: [
        "shorts azull.jpeg",  
        "tuishorts.jpeg",
        "shortscloe.jpeg", 
        "trioshorts.jpeg",      
     
    ],

};


//============================
// ELEMENTOS
//============================

const imagemPrincipal = document.getElementById("imagemPrincipal");

const thumbs = document.querySelectorAll(".thumb");

const botoesCor = document.querySelectorAll(".cor");

const nomeCor = document.getElementById("nomeCor");

const botoesTamanho = document.querySelectorAll(".tamanhos button");

const menos = document.querySelector(".quantidade button:first-child");

const mais = document.querySelector(".quantidade button:last-child");

const quantidadeTexto = document.querySelector(".quantidade span");

const btnCarrinho = document.querySelector(".btn-carrinho");

const btnComprar = document.querySelector(".btn-comprar");


//============================
// VARIÁVEIS
//============================

let corSelecionada = "preta";

let tamanhoSelecionado = "";

let quantidade = 1;

let carrinho = [];


//============================
// TROCAR FOTO PELAS MINIATURAS
//============================

thumbs.forEach((thumb)=>{

    thumb.onclick = ()=>{

        imagemPrincipal.src = thumb.src;

        thumbs.forEach(img=>img.classList.remove("active"));

        thumb.classList.add("active");

    }

});


//============================
// TROCAR COR
//============================

botoesCor.forEach(botao => {

    botao.onclick = () => {

        corSelecionada = botao.dataset.cor;

        nomeCor.innerText =
            corSelecionada.charAt(0).toUpperCase() +
            corSelecionada.slice(1);

        imagemPrincipal.src = produtos[corSelecionada][0];

        thumbs.forEach((thumb, index) => {
            thumb.src = produtos[corSelecionada][index];
        });

    };

});


//============================
// ESCOLHER TAMANHO
//============================

botoesTamanho.forEach(botao=>{

    botao.onclick=()=>{

        botoesTamanho.forEach(b=>{

            b.classList.remove("ativo");

        });

        botao.classList.add("ativo");

        tamanhoSelecionado = botao.innerText;

    }

});


//============================
// QUANTIDADE
//============================

mais.onclick=()=>{

    quantidade++;

    quantidadeTexto.innerText=quantidade;

}

menos.onclick=()=>{

    if(quantidade>1){

        quantidade--;

        quantidadeTexto.innerText=quantidade;

    }

}


//============================
// ADICIONAR AO CARRINHO
//============================

btnCarrinho.onclick=()=>{

    if(tamanhoSelecionado==""){

        alert("Escolha um tamanho.");

        return;

    }

    carrinho.push({

        produto:"CALÇA IK",

        preco:89,

        cor:corSelecionada,

        tamanho:tamanhoSelecionado,

        quantidade:quantidade

    });

    alert("Produto adicionado ao carrinho!");

    console.log(carrinho);

}


//============================
// FINALIZAR COMPRA
//============================

btnComprar.onclick=()=>{

    if(carrinho.length==0){

        alert("Seu carrinho está vazio.");

        return;

    }

    let texto="🦅 *PEDIDO ICARUS*%0A%0A";

    let total=0;

    carrinho.forEach(item=>{

        texto+=
`• ${item.produto}%0A
Cor: ${item.cor}%0A
Tamanho: ${item.tamanho}%0A
Quantidade: ${item.quantidade}%0A
Subtotal: R$ ${item.preco*item.quantidade}%0A%0A`;

        total += item.preco * item.quantidade;

    });

    texto += `💰 Total: R$ ${total}`;

    const numero="5543991399567"; //COLOQUE O SEU NÚMERO

    window.open(

`https://wa.me/${numero}?text=${texto}`,

"_blank"

    );

}