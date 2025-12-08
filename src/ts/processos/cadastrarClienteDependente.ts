import Processo from "../abstracoes/processo";
import Cliente from "../modelos/cliente";
import CadastrarTelefonesCliente from "./cadastrarTelefonesCliente";
import CadastrarDocumento from "./cadastrarDocumento";
import CadastroEnderecoTitular from "./cadastroEnderecoTitular";

export default class CadastrarClienteDependente extends Processo {
    private titular: Cliente;

    constructor(titular: Cliente) {
        super();


        // Verificar se o titular Ã© vÃ¡lido
        if (!titular) {
            throw new Error("Titular invÃ¡lido fornecido ao construtor de CadastrarClienteDependente");
        }

        this.titular = titular;


        // Garantir que o titular tem array de dependentes
        if (!this.titular.Dependentes) {
            this.titular.Dependentes = [];
        }
    }

    processar(): void {

        try {
            console.clear();
            console.log('==============================================');
            console.log('|       SISTEMA DE GESTÃƒO DE CLIENTES       |');
            console.log('|         CADASTRO DE DEPENDENTE            |');
            console.log('==============================================');
            console.log(`Titular: ${this.titular.Nome}`);
            console.log('==============================================');

            // Verificar novamente se o titular Ã© vÃ¡lido
            if (!this.titular) {
                console.log('Erro crÃ­tico: Titular nÃ£o informado.');
                return;
            }

            // Cadastro de dados bÃ¡sicos
            console.log("\nDados pessoais do dependente:");
            let nome = this.entrada.receberTexto('Nome completo do dependente:');
            let apelido = this.entrada.receberTexto('Apelido do dependente:');
            let dataNascimento = this.entrada.receberData('Data de nascimento:');



            // Criar objeto do dependente
            let dependente = new Cliente(nome, apelido, dataNascimento);


            // Garantir que os arrays necessÃ¡rios existam
            if (!dependente.Documentos) {

                dependente.Documentos = [];
            }

            if (!dependente.Telefones) {
                dependente.Telefones = [];
            }

            // EndereÃ§o - pergunta se quer usar o mesmo do titular
            console.log('\nEndereÃ§o do dependente:');
            console.log('1 - Utilizar o mesmo endereÃ§o do titular');
            console.log('2 - Cadastrar novo endereÃ§o');
            let opcaoEndereco = this.entrada.receberNumero('Escolha uma opÃ§Ã£o:');

            if (opcaoEndereco === 1 && this.titular.Endereco) {

                dependente.Endereco = this.titular.Endereco;
                console.log('EndereÃ§o do titular copiado para o dependente.');
            } else {
                console.log('\nCadastrando novo endereÃ§o para o dependente:');
                this.processo = new CadastroEnderecoTitular(dependente);
                this.processo.processar();
            }

            // Cadastro de documentos
            console.log('\nDocumentos do dependente:');
            this.processo = new CadastrarDocumento(dependente);
            this.processo.processar();


            // Cadastro de telefones
            console.log('\nTelefones do dependente:');
            this.processo = new CadastrarTelefonesCliente(dependente);
            this.processo.processar();


            // Adicionar o dependente ao titular
            this.titular.Dependentes.push(dependente);


            // Mostrar ID do dependente cadastrado
            let idDependente = this.titular.Dependentes.length;

            console.log(`\n==============================================`);
            console.log(`|      CADASTRO DE DEPENDENTE CONCLUÃDO      |`);
            console.log(`==============================================`);
            console.log(`ID do dependente: ${idDependente}`);
            console.log(`Nome: ${nome}`);
            console.log(`Apelido: ${apelido}`);
            console.log(`Data de nascimento: ${this.formatarData(dataNascimento)}`);
            console.log(`VÃ­nculo: Dependente de ${this.titular.Nome}`);
            console.log(`Total de documentos: ${dependente.Documentos.length}`);
            console.log(`Total de telefones: ${dependente.Telefones.length}`);
            console.log(`==============================================\n`);

            // Pequena pausa para o usuÃ¡rio ler a mensagem
            console.log('Pressione ENTER para continuar...');
            this.entrada.receberTexto('');

        } catch (error) {
            console.log("\n==== ERRO CRÃTICO NO CADASTRO DE DEPENDENTE ====");
            console.log(error);
            console.log("Por favor entre em contato com o suporte.");
            console.log("================================================\n");
        }
    }

    private formatarData(data: Date): string {
        if (!data) return "Data não disponÃ­vel";

        try {
            const dia = String(data.getDate()).padStart(2, '0');
            const mes = String(data.getMonth() + 1).padStart(2, '0');
            const ano = data.getFullYear();

            return `${dia}/${mes}/${ano}`;
        } catch (erro) {
            return "Data invÃ¡lida";
        }
    }
}