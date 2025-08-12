import fs from 'fs';
import chalk from 'chalk';

function extraiLinks(texto) { 
  const regex = /\[([^[\]]*?)\]\((https?:\/\/[^\s?#.].[^\s]*)\)/gm
  const capturas = [...texto.matchAll(regex)];
  const resultados = capturas.map(captura => ({[captura[1]]: captura[2]})); 
  return resultados. length !== 0 ? resultados : 'Não há links no arquivo';
}

function trataErro(erro) {
    console.log(erro);
    throw new Error(chalk.red(erro.code, 'não há arquivo no diretório')); 
}

async function pegaArquivo(caminhoDoArquivo) {
  try {
    const encoding = 'utf-8';
    const texto = await fs.promises.readFile (caminhoDoArquivo, encoding)
    return extraiLinks(texto);
  } catch (erro) {
    trataErro(erro)
  }
}

export default pegaArquivo;

//function pegaArquivo(caminhoDoArquivo) {
  //const encoding = 'utf-8';
  //fs.promises
  //.readFile (caminhoDoArquivo, encoding)
  //.then((texto) => console.log(chalk.green(texto)))
  //.catch(trataErro)
//}

// async/await
//function pegaArquivo(caminhoDoArquivo) {
//  const encoding = 'utf-8';
//  fs.readFile (caminhoDoArquivo, encoding, (erro, texto) => {
//  if (erro) {
//    trataErro(erro);
//  }
//    console.log (chalk.green(texto));  
//  });
// }

//const log = console.log;

//log(chalk.bgRed('Uma vez Flamengo '+
//'Sempre Flamengo '+
//'Flamengo sempre eu hei de ser '
//+
//'É meu maior prazer vê-lo brilhar '+
//'Seja na terra, seja no mar '+
//'Vencer, vencer, vencer '+

//'Uma vez Flamengo '+
//'Flamengo até morrer '));