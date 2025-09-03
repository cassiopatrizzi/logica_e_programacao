function somarDoisValores(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;
}

function calcularMediaDoisValores(valor1, valor2) {
    const resultadoDaSomaDoisValores = somarDoisValores(valor1, valor2);
    const resultadoMediaDoisValores = resultadoDaSomaDoisValores / 2;
    return resultadoMediaDoisValores;
}

module.exports = {
    somarDoisValores
}