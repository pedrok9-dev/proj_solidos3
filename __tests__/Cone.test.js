const Cone = require('../models/cone')

describe('testes da versão 1.0.0 - sólidos geométricos', ()=>{
    test('teste unitário do cálculo da área da base do cone', ()=>{
        const cone = new Cone(2, 2)
        const resultado = 12.566
        expect(cone.calcularAreaBase()).toBeCloseTo(resultado, 3)
    })
    test('teste unitário do cálculo da gerartriz', ()=>{
        const cone = new Cone(2, 2)
        const resultado = 2.828
        expect(cone.calcularGeratriz()).toBeCloseTo(resultado, 3)
    })
    test('teste unitário do cálculo da área lateral do cone', ()=>{
        const cone = new Cone(2, 2)
        const resultado = 17.772
        expect(cone.calcularAreaLateral()).toBeCloseTo(resultado, 3)
    })
    test('teste unitário do cálculo da área total do cone', ()=>{
        const cone = new Cone(2, 2)
        const resultado = 30.338
        expect(cone.calcularAreaTotal()).toBeCloseTo(resultado, 3)
    })
    test('teste unitário do cálculo do volume do cone', ()=>{
        const cone = new Cone(2, 2)
        const resultado = 8.378
        expect(cone.calcularVolume()).toBeCloseTo(resultado, 3)
    })
})