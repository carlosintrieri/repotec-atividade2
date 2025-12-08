# 🏨 ATLANTIS RESORT & HOTEL - Sistema de Gestão Completo

## 📋 Sobre o Projeto

Sistema completo de gestão para resorts e hotéis desenvolvido em TypeScript, implementando os principais padrões de projeto (Singleton, Builder, Strategy e Prototype) para gerenciamento de clientes, acomodações e hospedagens.

**Disciplina:** Técnicas de Programação II
**Atividade:** ATVIII - Sistema Atlantis Water Park  
**Tecnologia:** TypeScript + Node.js  
**Padrões de Projeto:** Singleton, Builder, Strategy, Prototype

---

## 🎯 Funcionalidades Principais

### 👥 **Gestão de Clientes**
- ✅ Cadastro completo de clientes titulares
- ✅ Cadastro de dependentes vinculados a titulares
- ✅ Edição de dados pessoais (nome, apelido, data de nascimento)
- ✅ Gerenciamento de documentos (CPF, RG, Passaporte)
- ✅ Gerenciamento de telefones
- ✅ Gerenciamento de endereços
- ✅ Remoção de clientes com validações
- ✅ Listagem de titulares
- ✅ Listagem de dependentes por titular
- ✅ Consulta de titular por dependente

### 🏨 **Gestão de Acomodações**
- ✅ Cadastro de 6 tipos de acomodações via padrão Builder
  - Solteiro Simples
  - Casal Simples
  - Família Simples
  - Família Mais
  - Família Super
  - Solteiro Mais
- ✅ Listagem completa de acomodações

### 🛎️ **Gestão de Hospedagens**
- ✅ Realizar check-in (vincular cliente + acomodação + quarto)
- ✅ Realizar check-out com cálculo de dias hospedado
- ✅ Listar hospedagens ativas e finalizadas
- ✅ Geração automática de número de quarto
- ✅ Validação de cliente já hospedado

### 📊 **Relatórios e Estatísticas**
- ✅ Taxa de ocupação do resort
- ✅ Estatísticas por tipo de acomodação
- ✅ Top 5 clientes mais frequentes
- ✅ Média de dias de permanência
- ✅ Total de hospedagens ativas e finalizadas

### 💾 **Persistência de Dados**
- ✅ Salvamento automático em JSON
- ✅ Carregamento automático ao iniciar
- ✅ Dados preservados entre sessões

---

## 🛠️ Tecnologias Utilizadas

- **TypeScript 5.9.3** - Linguagem principal
- **Node.js** - Ambiente de execução
- **ts-node 10.9.2** - Execução direta de TypeScript
- **prompt-sync 4.2.0** - Entrada de dados via terminal

---

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **Node.js** (versão 16 ou superior) - [Download](https://nodejs.org/)
- **npm** (geralmente vem com o Node.js)
- **Git** (opcional, para clonar o repositório)

### Verificar instalação:

# Para clonar, clone da branch-atvii

```bash
node --version
# Deve exibir: v16.x.x ou superior

npm --version
# Deve exibir: 8.x.x ou superior
```

---

## ⚡ Início Rápido (TL;DR)

Para começar rapidamente, você precisa apenas:

```bash
# 1. Criar package.json e tsconfig.json na raiz
#    (copie os arquivos fornecidos ou use o conteúdo abaixo)

# 2. Instalar tudo automaticamente
npm install

# 3. Criar pasta de dados
mkdir -p dados

# 4. Executar
npm start
```

> **Dica:** Os arquivos `package.json` e `tsconfig.json` já estão incluídos no pacote. Basta copiá-los para a raiz do projeto!

---

## 🚀 Instalação e Configuração

### **Passo 1: Configurar Arquivos Essenciais**

Para que o comando `npm install` funcione, você precisa ter os arquivos de configuração na raiz do projeto. Existem duas formas de fazer isso:

#### **Opção A: Copiar Arquivos Fornecidos (Recomendado)**

Se você recebeu os arquivos `package.json` e `tsconfig.json` junto com este README:

```bash
# Certifique-se de estar na raiz do projeto
# Copie os dois arquivos fornecidos para a raiz
cp package.json ./
cp tsconfig.json ./
```

#### **Opção B: Criar Manualmente**

Se preferir criar os arquivos do zero, siga as instruções abaixo:

##### **1.1 - Criar `package.json`**

Na raiz do projeto, crie um arquivo chamado `package.json` e cole este conteúdo:

```json
{
  "name": "atlantis-resort-hotel",
  "version": "3.0.0",
  "description": "Sistema completo de gestão para resorts e hotéis - ATVIII",
  "main": "dist/app/app.js",
  "scripts": {
    "start": "ts-node src/ts/app/app.ts",
    "build": "tsc",
    "dev": "ts-node src/ts/app/app.ts",
    "clean": "rm -rf dist"
  },
  "keywords": [
    "typescript",
    "hotel",
    "resort",
    "gestao",
    "singleton",
    "builder",
    "strategy",
    "prototype",
    "design-patterns"
  ],
  "author": "Estudante - Técnicas de Programação",
  "license": "MIT",
  "devDependencies": {
    "@types/node": "^20.10.5",
    "@types/prompt-sync": "^4.2.3",
    "ts-node": "^10.9.2",
    "typescript": "^5.9.3"
  },
  "dependencies": {
    "prompt-sync": "^4.2.0"
  },
  "engines": {
    "node": ">=16.0.0",
    "npm": ">=8.0.0"
  }
}
```

#### **1.2 - Criar `tsconfig.json`**

Na raiz do projeto, crie um arquivo chamado `tsconfig.json` e cole este conteúdo:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "moduleResolution": "node",
    "baseUrl": "./",
    "rootDir": "./src/ts",
    "outDir": "./dist",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noImplicitReturns": false,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "removeComments": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  },
  "ts-node": {
    "transpileOnly": true,
    "compilerOptions": {
      "module": "commonjs"
    }
  },
  "include": [
    "src/**/*.ts"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "**/*.spec.ts",
    "**/*.test.ts"
  ]
}
```

---

#### **📋 Verificação dos Arquivos**

Após criar ou copiar os arquivos, sua estrutura deve estar assim:

```
Atlantis-ATVIII/
├── package.json          ← Configuração do projeto
├── tsconfig.json         ← Configuração TypeScript
├── src/                  ← Código-fonte
│   └── ts/
│       ├── app/
│       ├── modelos/
│       └── ...
└── (outros arquivos)
```

**Verifique se os arquivos estão corretos:**

```bash
# Verificar se package.json existe
ls -la package.json

# Verificar se tsconfig.json existe
ls -la tsconfig.json

# Ver conteúdo do package.json
cat package.json
```

---

#### **🔍 Por que esses arquivos são necessários?**

**`package.json`:**
- Define o nome e versão do projeto
- Lista todas as **dependências** necessárias
- Define **scripts** que você pode executar (`npm start`, `npm run build`)
- Quando você executa `npm install`, o npm lê este arquivo e baixa todas as bibliotecas listadas em `dependencies` e `devDependencies`

**`tsconfig.json`:**
- Diz ao TypeScript **como compilar** o código
- Define onde está o código fonte (`src/ts/`) e para onde compilar (`dist/`)
- Ativa verificações de tipo estritas para garantir qualidade
- Configurações necessárias para `ts-node` e `tsc` funcionarem corretamente

> **💡 Resumo:** Com estes dois arquivos configurados, basta rodar `npm install` e todas as dependências serão instaladas automaticamente!

---

### **Passo 2: Instalar Dependências Automaticamente**

Agora que os arquivos de configuração estão prontos, execute:

```bash
npm install
```

Este comando irá instalar:
- TypeScript e seus tipos
- ts-node para executar TypeScript diretamente
- prompt-sync para entrada de dados no terminal
- Todas as dependências de desenvolvimento

**O que acontece ao executar `npm install`:**

1. ✅ npm lê o arquivo `package.json`
2. ✅ Identifica as dependências necessárias
3. ✅ Baixa todas as bibliotecas do registro npm
4. ✅ Cria a pasta `node_modules/` com todas as dependências
5. ✅ Cria o arquivo `package-lock.json` (versionamento exato)
6. ✅ Projeto pronto para executar!

**Saída esperada:**

```
added 50 packages, and audited 51 packages in 5s

7 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

> **✅ Sucesso!** Se você viu essa mensagem, todas as dependências foram instaladas corretamente.

---

### **Passo 3: Criar Diretório de Dados**

O sistema precisa de um diretório para salvar os dados:

```bash
mkdir -p dados
```

O arquivo `atlantis-data.json` será criado automaticamente na primeira vez que você salvar dados.

### **Passo 4: Compilar o Projeto (Opcional)**

Para compilar o TypeScript para JavaScript:

```bash
npx tsc
```

Isso criará uma pasta `dist/` com os arquivos JavaScript compilados.

---

## ▶️ Executando o Sistema

### **Opção 1: Executar com ts-node (Recomendado para desenvolvimento)**

```bash
npm start
```

ou

```bash
npx ts-node src/ts/app/app.ts
```

### **Opção 2: Executar após compilação**

```bash
# Primeiro compile
npx tsc

# Depois execute
node dist/app/app.js
```

---

## 🏗️ Estrutura do Projeto

```
Atlantis-ATVIII/
│
├── dados/                          # Persistência de dados
│   └── atlantis-data.json         # Arquivo JSON com todos os dados
│
├── src/ts/                        # Código-fonte TypeScript
│   ├── abstracoes/                # Classes abstratas
│   │   ├── diretor.ts            # Padrão Builder - Diretor abstrato
│   │   └── processo.ts           # Padrão Strategy - Processo abstrato
│   │
│   ├── app/                       # Ponto de entrada
│   │   └── app.ts                # Aplicação principal
│   │
│   ├── construtores/              # Padrão Builder
│   │   └── construtorAcomodacao.ts  # Builder de acomodações
│   │
│   ├── diretores/                 # Padrão Builder - Diretores concretos
│   │   ├── diretorSolteiroSimples.ts
│   │   ├── diretorCasalSimples.ts
│   │   ├── diretorFamiliaSimples.ts
│   │   ├── diretorFamiliaMais.ts
│   │   ├── diretorFamiliaSuper.ts
│   │   └── diretorSolteiroMais.ts
│   │
│   ├── dominio/                   # Padrão Singleton
│   │   └── armazem.ts            # Singleton - Gerenciador central de dados
│   │
│   ├── enumeracoes/               # Enumerações
│   │   ├── TipoDocumento.ts      # CPF, RG, Passaporte
│   │   └── NomeAcomadacao.ts     # Tipos de acomodações
│   │
│   ├── impressores/               # Formatação de saída
│   │   ├── impressorCliente.ts
│   │   ├── impressorAcomodacao.ts
│   │   ├── impressorHospedagem.ts
│   │   ├── impressorDocumentos.ts
│   │   ├── impressorTelefones.ts
│   │   └── impressorEndereco.ts
│   │
│   ├── interfaces/                # Interfaces
│   │   ├── menu.ts               # Padrão Strategy - Interface Menu
│   │   ├── impressor.ts          # Interface Impressor
│   │   └── prototipo.ts          # Padrão Prototype
│   │
│   ├── io/                        # Entrada/Saída
│   │   └── entrada.ts            # Captura entrada do usuário
│   │
│   ├── menus/                     # Padrão Strategy - Menus concretos
│   │   ├── menuPrincipal.ts      # Menu principal do sistema
│   │   ├── menuModificarTitular.ts
│   │   ├── menuModificarDependente.ts
│   │   └── ...
│   │
│   ├── modelos/                   # Modelos de domínio
│   │   ├── cliente.ts            # Modelo Cliente
│   │   ├── acomodacao.ts         # Modelo Acomodação
│   │   ├── hospedagem.ts         # Modelo Hospedagem
│   │   ├── documento.ts          # Modelo Documento
│   │   ├── endereco.ts           # Modelo Endereço (Prototype)
│   │   └── telefone.ts           # Modelo Telefone
│   │
│   └── processos/                 # Padrão Strategy - Processos concretos
│       ├── cadastroClienteTitularCompleto.ts
│       ├── cadastrarClienteDependente.ts
│       ├── cadastroAcomodacaoCompleto.ts
│       ├── cadastroHospedagem.ts
│       ├── checkOutHospedagem.ts
│       ├── listagemTitulares.ts
│       ├── listagemHospedagens.ts
│       ├── relatoriosHospedagem.ts
│       ├── modificarTitulares.ts
│       ├── modificarDependentes.ts
│       ├── removerTitulares.ts
│       └── removerDependentes.ts
│
├── package.json                   # Configurações do projeto
├── tsconfig.json                  # Configurações TypeScript
└── README.md                      # Este arquivo
```

---

## 🎨 Padrões de Projeto Implementados

### **1. Singleton - Armazém**

**Propósito:** Garantir que existe apenas uma instância do gerenciador de dados em todo o sistema.

**Implementação:**
```typescript
export default class Armazem {
    private static instanciaUnica: Armazem;
    private clientes: Cliente[] = [];
    private acomodacoes: Acomodacao[] = [];
    private hospedagens: Hospedagem[] = [];

    // Construtor privado - não pode usar 'new Armazem()'
    private constructor() {
        this.carregarDados();
    }

    // Única forma de obter a instância
    public static get InstanciaUnica(): Armazem {
        if (!Armazem.instanciaUnica) {
            Armazem.instanciaUnica = new Armazem();
        }
        return Armazem.instanciaUnica;
    }
}
```

**Uso:**
```typescript
const armazem = Armazem.InstanciaUnica;
armazem.Clientes.push(novoCliente);
armazem.salvarDados();
```

---

### **2. Builder - Acomodações**

**Propósito:** Construir objetos complexos (acomodações) passo a passo, permitindo diferentes configurações.

**Estrutura:**
- **Produto:** `Acomodacao` (o objeto a ser construído)
- **Builder:** `ConstrutorAcomodacao` (define os passos de construção)
- **Diretor Abstrato:** `Diretor<T>` (orquestra a construção)
- **Diretores Concretos:** 6 classes que implementam configurações específicas

**Implementação de um Diretor:**
```typescript
export default class DiretorFamiliaSuper extends Diretor<Acomodacao> {
    constructor() {
        super();
        this.construtor = new ConstrutorAcomodacao();
    }

    public construir(): Acomodacao {
        let builder = this.construtor as ConstrutorAcomodacao;
        builder.NomeAcomodacao = NomeAcomadacao.FamiliaSuper;
        builder.CamaSolteiro = 6;
        builder.CamaCasal = 2;
        builder.Suite = 3;
        builder.Climatizacao = true;
        builder.Garagem = 2;
        return builder.construir();
    }
}
```

**Uso:**
```typescript
const diretor = new DiretorFamiliaSuper();
const acomodacao = diretor.construir();
Armazem.InstanciaUnica.Acomodacoes.push(acomodacao);
```

**Tipos de Acomodações:**

| Tipo | Cama Solteiro | Cama Casal | Suítes | Climatização | Garagens |
|------|---------------|------------|--------|--------------|----------|
| Solteiro Simples | 1 | 0 | 1 | ✅ | 0 |
| Casal Simples | 0 | 1 | 1 | ✅ | 1 |
| Família Simples | 2 | 1 | 1 | ✅ | 1 |
| Família Mais | 5 | 1 | 2 | ✅ | 2 |
| Família Super | 6 | 2 | 3 | ✅ | 2 |
| Solteiro Mais | 0 | 1 | 1 | ✅ | 1 |

---

### **3. Strategy - Menu e Processo**

**Propósito:** Definir uma família de algoritmos (processos de negócio) e torná-los intercambiáveis.

**Estrutura:**
- **Interface Strategy:** `Menu` (define o contrato)
- **Context Abstrato:** `Processo` (classe abstrata que usa a strategy)
- **Strategies Concretas:** Cada processo e menu implementa a interface

**Implementação:**
```typescript
// Interface Menu (Strategy)
export default interface Menu {
    mostrar(): void;
}

// Classe abstrata Processo (Context)
export default abstract class Processo {
    protected opcao!: number;
    protected menu!: Menu;
    protected entrada = new Entrada();
    protected processo!: Processo;
    protected execucao!: boolean;

    abstract processar(): void;
}

// Processo Concreto (Strategy Concreta)
export default class CadastroHospedagem extends Processo {
    processar(): void {
        // Implementação específica do check-in
    }
}
```

**Uso:**
```typescript
let processo: Processo;
processo = new CadastroHospedagem();
processo.processar();
```

---

### **4. Prototype - Endereço**

**Propósito:** Permitir a clonagem de objetos sem depender de suas classes concretas.

**Implementação:**
```typescript
export default class Endereco implements Prototipo {
    private rua: string;
    private bairro: string;
    private cidade: string;
    private estado: string;
    private pais: string;
    private codigoPostal: string;

    constructor(rua: string, bairro: string, cidade: string, 
                estado: string, pais: string, codigoPostal: string) {
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
        this.estado = estado;
        this.pais = pais;
        this.codigoPostal = codigoPostal;
    }

    public clonar(): Endereco {
        return new Endereco(
            this.rua,
            this.bairro,
            this.cidade,
            this.estado,
            this.pais,
            this.codigoPostal
        );
    }
}
```

**Uso (ao cadastrar dependente):**
```typescript
// Copia o endereço do titular para o dependente
if (opcaoEndereco === 1 && titular.Endereco) {
    dependente.Endereco = titular.Endereco.clonar();
}
```

---

## 🔄 Fluxo de Funcionamento

### **1. Inicialização do Sistema**

```
┌─────────────────────────────────────────┐
│  1. Aplicação inicia (app.ts)          │
│  2. Armazém Singleton é criado         │
│  3. Dados são carregados do JSON       │
│  4. Menu Principal é exibido           │
└─────────────────────────────────────────┘
```

### **2. Fluxo de Cadastro de Cliente Titular**

```
Usuario escolhe opção 1
    ↓
Sistema solicita: nome, apelido, data nascimento
    ↓
Cria objeto Cliente
    ↓
Processo: CadastroEnderecoTitular
    ↓
Processo: CadastrarDocumento
    ↓
Processo: CadastrarTelefonesCliente
    ↓
Cliente adicionado ao Armazém
    ↓
Armazém.salvarDados() → JSON atualizado
    ↓
Confirmação exibida ao usuário
```

### **3. Fluxo de Cadastro de Acomodação**

```
Usuario escolhe opção 6
    ↓
Sistema exibe 6 tipos disponíveis
    ↓
Usuario seleciona tipo (ex: Família Super)
    ↓
Sistema instancia DiretorFamiliaSuper
    ↓
Diretor.construir() cria Acomodação
    ↓
Acomodação adicionada ao Armazém
    ↓
Armazém.salvarDados() → JSON atualizado
    ↓
Confirmação com ID da acomodação
```

### **4. Fluxo de Check-in (Hospedagem)**

```
Usuario escolhe opção 8
    ↓
Sistema lista clientes titulares
    ↓
Usuario seleciona cliente
    ↓
Sistema valida se já está hospedado
    ↓
Sistema lista acomodações disponíveis
    ↓
Usuario seleciona acomodação
    ↓
Sistema gera número de quarto aleatório
    ↓
Sistema cria objeto Hospedagem
    ↓
Hospedagem adicionada ao Armazém
    ↓
Armazém.salvarDados() → JSON atualizado
    ↓
Confirmação com número do quarto
```

### **5. Fluxo de Check-out**

```
Usuario escolhe opção 9
    ↓
Sistema lista hospedagens ativas
    ↓
Usuario seleciona hospedagem
    ↓
Sistema calcula dias hospedado
    ↓
Sistema exibe resumo
    ↓
Usuario confirma check-out
    ↓
Hospedagem.realizarCheckOut()
    ↓
Armazém.salvarDados() → JSON atualizado
    ↓
Confirmação e agradecimento
```

---

## 💾 Mecanismo de Persistência

### **Formato do Arquivo JSON**

O sistema salva todos os dados em `dados/atlantis-data.json`:

```
{
  "clientes": [
    {
      "nome": "João Silva",
      "apelido": "João",
      "dataNascimento": "1990-05-15T00:00:00.000Z",
      "dataCadastro": "2025-12-07T19:00:00.000Z",
      "endereco": {
        "rua": "Rua das Flores",
        "bairro": "Centro",
        "cidade": "São Paulo",
        "estado": "SP",
        "pais": "Brasil",
        "codigoPostal": "01000-000"
      },
      "telefones": [
        { "ddd": "11", "numero": "99999-9999" }
      ],
      "documentos": [
        {
          "numero": "123.456.789-00",
          "tipo": "CPF",
          "dataExpedicao": "2020-01-01T00:00:00.000Z"
        }
      ],
      "dependentes": []
    }
  ],
  "acomodacoes": [
    {
      "nomeAcomodacao": "Família Super",
      "camaSolteiro": 6,
      "camaCasal": 2,
      "suite": 3,
      "climatizacao": true,
      "garagem": 2
    }
  ],
  "hospedagens": [
    {
      "clienteNome": "João Silva",
      "acomodacaoNome": "Família Super",
      "numeroQuarto": 456,
      "dataCheckIn": "2025-12-07T10:00:00.000Z",
      "dataCheckOut": null,
      "ativa": true
    }
  ],
  "dataUltimaAtualizacao": "2025-12-07T19:00:00.000Z"
}
```

### **Processo de Serialização**

1. **Serializar Cliente:**
   - Converte datas para ISO string
   - Serializa endereço, telefones e documentos
   - Serializa dependentes recursivamente

2. **Serializar Acomodação:**
   - Extrai propriedades simples
   - Mantém configuração completa

3. **Serializar Hospedagem:**
   - Salva referências (nome do cliente e acomodação)
   - Converte datas para ISO string
   - Mantém estado (ativa/finalizada)

### **Processo de Reconstrução**

1. **Reconstruir Cliente:**
   - Converte ISO strings de volta para Date
   - Recria objetos Endereco, Telefone e Documento
   - Reconstrói dependentes recursivamente
   - Vincula dependentes ao titular

2. **Reconstruir Acomodação:**
   - Cria nova instância
   - Popula propriedades

3. **Reconstruir Hospedagem:**
   - Busca cliente pelo nome
   - Busca acomodação pelo nome
   - Recria objeto Hospedagem
   - Restaura datas e estado

### **Auto-Save**

O sistema salva automaticamente após:
- ✅ Cadastro de cliente titular
- ✅ Cadastro de cliente dependente
- ✅ Cadastro de acomodação
- ✅ Check-in (nova hospedagem)
- ✅ Check-out
- ✅ Modificação de titular
- ✅ Modificação de dependente
- ✅ Remoção de titular
- ✅ Remoção de dependente

---

## 📖 Como Usar o Sistema

### **Menu Principal**

Ao iniciar, você verá:

```
✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨
✨           SISTEMA ATLANTIS - RESORT & HOTEL            ✨
✨                  MENU PRINCIPAL                       ✨
✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨✨

 GESTÃO DE CLIENTES:
1  - Cadastrar cliente titular
2  - Cadastrar cliente dependente
3  - Listar clientes titulares
4  - Listar dependentes (selecionar titular)
5  - Consultar titular por dependente

 GESTÃO DE ACOMODAÇÕES:
6  - Cadastrar acomodação
7  - Listar acomodações

  GESTÃO DE HOSPEDAGEM:
8  - Realizar check-in (nova hospedagem)
9  - Realizar check-out
10 - Listar hospedagens
11 - Relatórios e estatísticas

0  - Sair do sistema
```

### **Exemplo de Uso Completo**

**Cenário:** Cadastrar um cliente e fazer check-in

1. **Opção 1** - Cadastrar cliente titular
   - Informar nome, apelido, data nascimento
   - Cadastrar endereço
   - Cadastrar documentos (CPF, RG)
   - Cadastrar telefones
   - Cliente salvo automaticamente

2. **Opção 6** - Cadastrar acomodação
   - Escolher tipo (ex: Família Simples)
   - Acomodação criada e salva

3. **Opção 8** - Realizar check-in
   - Selecionar cliente da lista
   - Selecionar acomodação da lista
   - Sistema gera número de quarto
   - Confirmar
   - Hospedagem criada e salva

4. **Opção 10** - Listar hospedagens
   - Ver hospedagem ativa
   - Ver dados completos

5. **Opção 9** - Realizar check-out
   - Selecionar hospedagem ativa
   - Sistema calcula dias
   - Confirmar
   - Check-out realizado e salvo

---

## 🎓 Conceitos de Programação Aplicados

### **1. Orientação a Objetos**
- Encapsulamento (propriedades privadas)
- Herança (Processo abstrato)
- Polimorfismo (diferentes processos)
- Abstração (interfaces e classes abstratas)

### **2. SOLID Principles**
- **S**ingle Responsibility: Cada classe tem uma responsabilidade
- **O**pen/Closed: Extensível via herança, fechado para modificação
- **L**iskov Substitution: Processos são intercambiáveis
- **I**nterface Segregation: Interfaces pequenas e específicas
- **D**ependency Inversion: Depende de abstrações (Menu, Processo)

### **3. Clean Code**
- Nomes descritivos e significativos
- Métodos pequenos e focados
- Comentários apenas quando necessário
- Formatação consistente
- Tratamento de erros

---

## 🐛 Solução de Problemas

### **Erro: "Cannot find module"**

```bash
# Instalar dependências
npm install

# Instalar tipos do Node.js
npm install --save-dev @types/node
```

### **Erro: "No package.json found"**

**Causa:** Arquivo `package.json` não está na raiz do projeto  
**Solução:**

```bash
# Verificar se está no diretório correto
pwd

# Listar arquivos
ls -la

# Se package.json não existir, crie conforme Passo 1
```

### **Erro: "Cannot read property 'compilerOptions'"**

**Causa:** Arquivo `tsconfig.json` inválido ou ausente  
**Solução:**

```bash
# Verificar se arquivo existe
cat tsconfig.json

# Se não existir ou estiver vazio, recrie conforme Passo 1
```

### **Erro: "Module not found: Error: Can't resolve 'fs'"**

**Causa:** Falta tipos do Node.js  
**Solução:**

```bash
npm install --save-dev @types/node
```

### **Erro ao executar `npm install`**

**Possíveis causas e soluções:**

| Erro | Causa | Solução |
|------|-------|---------|
| `ENOENT: no such file or directory` | package.json não existe | Criar arquivo conforme Passo 1 |
| `Invalid JSON` | Erro de sintaxe no package.json | Verificar vírgulas, chaves e aspas |
| `EACCES: permission denied` | Falta de permissão | `sudo npm install` (Linux/Mac) |
| `npm ERR! code ERESOLVE` | Conflito de dependências | `npm install --legacy-peer-deps` |

### **Verificar se instalação está correta:**

```bash
# Verificar Node.js
node --version

# Verificar npm
npm --version

# Verificar TypeScript instalado
npx tsc --version

# Verificar ts-node instalado
npx ts-node --version

# Listar dependências instaladas
npm list --depth=0
```

**Saída esperada:**

```
atlantis-resort-hotel@3.0.0
├── prompt-sync@4.2.0
├── @types/node@20.10.5
├── @types/prompt-sync@4.2.3
├── ts-node@10.9.2
└── typescript@5.9.3
```

### **Limpar e reinstalar tudo:**

Se nada funcionar, tente limpar e reinstalar:

```bash
# 1. Remover node_modules
rm -rf node_modules

# 2. Remover package-lock.json
rm package-lock.json

# 3. Limpar cache do npm
npm cache clean --force

# 4. Reinstalar tudo
npm install
```

### **Permission denied" ao salvar dados**

```bash
# Dar permissões ao diretório dados
chmod -R 755 dados/
```

### **Dados não são salvos**

1. Verificar se diretório `dados/` existe
2. Verificar console para mensagens de erro
3. Verificar se `armazem.ts` tem método `salvarDados()`

### **Compilação falha**

```bash
# Limpar compilação anterior
rm -rf dist/

# Recompilar
npx tsc
```

---

## 📚 Referências

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Design Patterns - Refactoring Guru](https://refactoring.guru/design-patterns)
- Gamma, E. et al. Design Patterns: Elements of Reusable Object-Oriented Software

---

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido como atividade acadêmica para demonstrar:
- Domínio de TypeScript e programação orientada a objetos
- Aplicação prática de padrões de projeto
- Desenvolvimento de sistemas com persistência de dados
- Implementação de CRUD completo
- Validações e regras de negócio

---

## 📝 Licença

Este é um projeto acadêmico desenvolvido para fins educacionais.

---

## 📋 Resumo: Arquivos Essenciais para `npm install`

### **Checklist Pré-Instalação:**

Antes de executar `npm install`, certifique-se de que você tem:

- [ ] ✅ **package.json** na raiz do projeto
- [ ] ✅ **tsconfig.json** na raiz do projeto
- [ ] ✅ Node.js instalado (versão 16+)
- [ ] ✅ npm instalado (versão 8+)

### **Estrutura Mínima Necessária:**

```
Atlantis-ATVIII/
├── package.json          ← OBRIGATÓRIO para npm install
├── tsconfig.json         ← OBRIGATÓRIO para TypeScript
├── src/
│   └── ts/
│       └── (código-fonte)
└── dados/                ← Criar depois
```

### **Fluxo de Configuração Ideal:**

```
1. Criar/Copiar package.json      →  Define dependências
                ↓
2. Criar/Copiar tsconfig.json     →  Configura TypeScript
                ↓
3. Executar npm install           →  Instala tudo automaticamente
                ↓
4. Criar pasta dados/             →  Prepara persistência
                ↓
5. Executar npm start             →  Sistema funciona!
```

---

## ✨ Considerações Finais

O Sistema Atlantis Resort & Hotel representa uma aplicação completa de gestão hoteleira, implementando as melhores práticas de programação orientada a objetos e padrões de projeto. O sistema é totalmente funcional, com persistência de dados, validações robustas e interface de usuário intuitiva via terminal.

**Desenvolvido com dedicação para a disciplina de Técnicas de Programação** 🎓

---

**Última atualização:** Dezembro/2025  
**Versão:** 3.0 (ATVIII - Versão Final)