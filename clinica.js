class Funcionario {
     #salario
    constructor(salario) {
        if(this.constructor === Funcionario){
            throw new Error("Está é uma classe abstrata, não pode ser instanciada");
        }
        this.#salario = salario;
    
    }

    get salario() {
        return this.#salario;
    }

    set salario(novoSalario) {
        return this.#salario = novoSalario;
    }

    descreverFuncao() {
        throw new Error("Este método deve ser implementado pelas subclasses");
    }
}

class Medico extends Funcionario {
    constructor(salario) {
        super(salario)
        this.especialidade = [];
    }

    adicionarEspecialidade(especialidades) {
        this.especialidade.push(especialidades);
        console.log(`A especialidade ${especialidades} foi adicionada!`)
    }

    descreverFuncao() {
        console.log(`O salário é ${this.salario} e a especialidade é ${this.especialidade}`);
        
    }
}

class Agenda {
    constructor(data, descricao, responsavel) {
        this.data = data;
        this.descricao = descricao;
        this.responsavel = responsavel;
    }
}

class Secretaria extends Funcionario {
    constructor(salario) {
        super(salario);
        this.agende = [];
    }

    criarAgenda(data, descricao, responsavel) {
        const novaAgenda = new Agenda(data, descricao, responsavel);
        this.agende.push(novaAgenda);
        return novaAgenda;
    }

    descreverFuncao() {
        console.log(`O salário de secretária é ${this.salario}`);
        
    }

    get agendas() {
        return this.agende;
    }

    
}

/*const funcionario1 = new Funcionario//("Fabrício", "5.000");
//console.log(funcionario1); */ //teste de abstração, aqui gera erro

const secretaria1 = new Secretaria("5.000");

console.log(secretaria1.salario); //salário inicial

secretaria1.salario = "6.000" //salário atualizado
console.log(`O novo salário da secretária é ${secretaria1.salario}`);
secretaria1.descreverFuncao();

secretaria1.criarAgenda('10-02-2025', 'consulta', 'Augusta');

console.log(secretaria1.agendas);

const medico = new Medico("8.000")

console.log(medico.salario); //salário incial do médico

medico.salario = "10.000"
console.log(`Salário atualizado do médico ${medico.salario}`);

const espec1 = new Medico("5.000")

espec1.adicionarEspecialidade("Cardiologista")
espec1.descreverFuncao();






