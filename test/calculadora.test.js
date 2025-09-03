const { somarDoisValores } = require('../src/calculadora');
const { expect } = require('chai');

describe('Testes da Função de Soma', function() {
    it('A função deve ser capaz de somar dois números positivos', function() {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisValores(10, 20);

        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(30);
    });

    it('A função deve ser capaz de somar um número positivo e um negativo', function() {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisValores(50, -15);
        
        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(35);
    });
    
    it('A função deve ser capaz de somar dois números negativos', function() {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisValores(-50, -15);
        
        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(-65);
    });
    
    it('A função deve ser capaz de somar o zero', function() {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisValores(50, 0);
        
        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(50);
    });
});