// Importar pacotes/bibliotecas
import express from "express";
import dotenv from "dotenv";

// Importar Lista de Array
import dados from "./src/data/dados.js";
const { bruxos, varinhas, pocoes, animais } = dados;

// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

// Rota principal GET para "/"
app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});

app.get("/bruxos", (req, res) => {
    const { casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;

    if (casa) {
        resultado = resultado.filter((b) => b.casa.toLowerCase().includes(casa.toLowerCase()));
    }

    if (ano) {
        resultado = resultado.filter((b) => b.ano == ano);
    }

    if (especialidade) {
        resultado = resultado.filter((b) => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }

    if (nome) {
        resultado = resultado.filter((b) => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
});

// Adicionar o bruxo na minha lista 
// E usar o BODY para capturar a info
// Mudar o nodemon para node no package 
// Verbo: POST 

app.post("/bruxos", (req, res) => {
    const { nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } = req.body;

    // Quais itens seriam obrigatórias?
    if (!nome || !casa) {
        return res.status(400).json({
            success: false,
            message: "Nome e casa são obrigatórios para um bruxo!"
        });
    }

    // Criar o bruxo
    const novoBruxo = {
        id: bruxos.length + 1,
        nome,
        casa,
        ano: parseInt(ano),
        varinha,
        mascote,
        patrono,
        especialidade: especialidade || "Ainda não atribuído!",
        vivo: vivo
    }

    // Adicionar na lista 
    bruxos.push(novoBruxo);

    res.status(201).json({
        success: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo,
    });
});

// Tarefa 1.2: Filtrar varinhas - Material e núcleo
app.get("/varinhas", (req, res) => {
    const { material, nucleo } = req.query;
    let filtroVarinhas = varinhas;

    if (material) {
        filtroVarinhas = filtroVarinhas.filter((m) => m.material.toLowerCase().includes(material.toLowerCase()));
    }
    if (nucleo) {
        filtroVarinhas = filtroVarinhas.filter((n) => n.nucleo.toLowerCase().includes(nucleo.toLowerCase()));
    }

    res.status(200).json({
        total: filtroVarinhas.length,
        data: filtroVarinhas,
    });

});

// Tarefa 1.3: Filtrar poções - Nome e Efeito
app.get("/pocoes", (req, res) => {
    const { nome, efeito } = req.query;
    let filtroPocoes = pocoes;

    if (nome) {
        filtroPocoes = filtroPocoes.filter((n) => n.nome.toLowerCase().includes(nome.toLowerCase()));
    }
    if (efeito) {
        filtroPocoes = filtroPocoes.filter((e) => e.efeito.toLowerCase().includes(efeito.toLowerCase()));
    }

    res.status(200).json({
        total: filtroPocoes.length,
        data: filtroPocoes,
    });
});

// Tarefa 1.4: Filtrar animais - Tipo e Nome
app.get("/animais", (req, res) => {
    const { tipo, nome } = req.query;
    let filtroAnimais = animais;

    if (tipo) {
        filtroAnimais = filtroAnimais.filter((t) => t.tipo.toLowerCase().includes(tipo.toLowerCase()));
    }
    if (nome) {
        filtroAnimais = filtroAnimais.filter((n) => n.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    res.status(200).json({
        total: filtroAnimais.length,
        data: filtroAnimais,
    });

});

// Tarefa 2.1: Adicionar Nova Varinha
app.post("/varinhas", (req, res) => {
    const { material, nucleo, comprimento } = req.body;

    // Itens obrigatórios 
    if (!material || !nucleo || !comprimento) {
        return res.status(400).json({
            success: false,
            message: "Material, núcleo e comprimento são essenciais para a nova varinha!"
        });
    }

    // Criar a varinha
    const novaVarinha = {
        id: varinhas.length + 1,
        material,
        nucleo,
        comprimento,
    }

    // Adicionar na lista 
    varinhas.push(novaVarinha);

    res.status(201).json({
        success: true,
        message: "Nova varinha adicionada!",
        data: novaVarinha,
    });
});

// Iniciar servidor escutando na porta definida
app.listen(serverPort, () => {
    console.log(`🎇 Servidor rodando em http://localhost:${serverPort}`);
});