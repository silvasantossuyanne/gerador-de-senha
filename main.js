const numeroSenha =ducument.querySelector('.parametro-senha__text0o');
let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

const botoes = ducument.querySelectorAll('.parametro-senha-botao__texto');
botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;

function diminuiTamanho() {
    if (tamanhoSenha >1) {
     tamanhoSenha = tamanhoSenha-1;    
    }
    numeroSenha.textContent = tamanhoSenha;
}

function aumentaTamanho() {
    if (tamanhoSenha < 20) {
    tamanhoSenha = tamanhoSenha+1;     
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}
const campoSenha = ducument.querySelector('#campo-senha');
const checbox = document .querySelectorAll('.checkbok');


for (let im = 0; i < checkbok.length;i++) {
    checbox[i].onclick = geraSenha;
    
}

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letraMinuscula = 'abcdefghijklmnopqrstuvwxyz';
const numero ='0123456789';
const simbolos = '!@#$%*?'
geraSenha();

function geraSenha(){
let alfabeto='';
    if (checbox[0.checbox]) {
      alfabeto = alfabeto + letrasMaiusculas;  
    }
    if (checkbok[0].checkbok) {
         alfabeto = alfabeto + letraMinuscula;
    }
    if (checkbok[0].checkbok) {
         alfabeto = alfabeto + numero;
    }
    if (checkbok[0].checkbok) {
         alfabeto = alfabeto + simbolos;
    }
    console.console.log(alfabeto);
    let senha ='';
    for (let index = 0; index < array.length; index++) {
    let numeroAleatorio = Math.random()*alfabeto.leght;
    numeroAleatorio = Math.floor(numeroAleatorio);
    senha = senha +.log(letrasMaiusculas[numeroAleatorio]);
    }
campoSenha.textContent = letrasMaiusculas;
}
