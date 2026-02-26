class Cone{
    constructor(raio, altura){
        this.raio = raio
        this.altura = altura
        this.geratriz = 0
    }
    calcularAreaBase(){
        return Math.PI * this.raio * this.raio
    }
    calcularGeratriz(){
        return Math.sqrt((this.raio * this.raio) + (this.altura * this.altura))
    }
    calcularAreaLateral(){
        return Math.PI * this.raio * this.calcularGeratriz()
}
    calcularAreaTotal(){
        return Math.PI * this.raio * (this.calcularGeratriz() + this.raio)
    }
    calcularVolume(){
        return (1/3) * this.calcularAreaBase() * this.altura
    }
}

module.exports = Cone