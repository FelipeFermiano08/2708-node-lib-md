import chalk from 'chalk';
import fs from 'fs'
import pegaArquivo from './index.js'
import listaValidada from './http-validacao.js';    

const caminho = process.argv;

async function imprimeLista(valida, resultados, identificador = '') {

    if (valida) {
      console.log(
        chalk.yellow('lista validada'), 
        chalk.black.bgGreen(identificador),
        await listaValidada(resultados));  
    } else {
        console.log(
            chalk.yellow('lista de links'), 
            chalk.black.bgGreen(identificador),
            resultados);
    }

}


async function processaTexto(argumentos) {
    const caminho = argumentos[2];
    const valida = argumentos[3] === '--valida';

    try {
fs.lstatSync(caminho);
    } catch (erro) {
if (erro.code === 'ENOENT') {
    console.log('Arquivo ou diretório não existe');
    return
    }
}

if (fs.lstatSync(caminho).isFile()) {
    const resultados = await pegaArquivo(argumentos[2]);
    imprimeLista(valida, resultados);
} else if (fs.lstatSync(caminho).isDirectory()) {
    const arquivos = await fs.promises.readdir(caminho);
    arquivos.forEach(async (nomeArquivo) => {
        const lista = await pegaArquivo(`${caminho}/${nomeArquivo}`);
        imprimeLista(valida, lista, nomeArquivo);
    })
  }
}

processaTexto(caminho);