 // Seleciona todos os elementos com a classe "animar"
 const elementos = document.querySelectorAll('.animar');

 // Função para verificar se o elemento apareceu na tela
 function mostrarElementos() {

   elementos.forEach((elemento) => {

     const posicao = elemento.getBoundingClientRect().top;
     const alturaTela = window.innerHeight;

     // Quando o elemento entrar na tela
     if (posicao < alturaTela - 100) {
       elemento.classList.add('mostrar');
     }

   });

 }

 // Executa ao carregar
 mostrarElementos();

 // Executa ao rolar
 window.addEventListener('scroll', mostrarElementos);