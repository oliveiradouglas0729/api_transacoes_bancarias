const express = require('express');
const app = express();

// Middleware: Essencial para ler o que vem no corpo (body) do Postman
app.use(express.json());

// Nosso "Banco de Dados" em memória
let transacoes = [
    { id: 1, tipo: 'entrada', valor: 1500.00, descricao: 'Salário' },
    { id: 2, tipo: 'saida', valor: 200.00, descricao: 'Energia elétrica' }
];

// 1. Rota Raiz (Para testar se o servidor está vivo)
app.get('/', (req, res) => {
    res.send("API de Transações Bancárias Online!");
});

// 2. Rota GET: Listar todas as transações
app.get('/transacoes', (req, res) => {
    res.status(200).json(transacoes);
});

// 3. Rota GET: Resumo do Saldo (Uso do método Reduce)
app.get('/transacoes/saldo', (req, res) => {
    const saldo = transacoes.reduce((acc, atual) => {
        return atual.tipo === 'entrada' ? acc + atual.valor : acc - atual.valor;
    }, 0);

    res.json({ 
        saldo_atual: saldo,
        total_transacoes: transacoes.length 
    });
});

// 4. Rota POST: Criar transação com Validação (Regra de Negócio)
app.post('/transacoes', (req, res) => {
    const { tipo, valor, descricao } = req.body;

    // Validação de Campos Obrigatórios
    if (!tipo || !valor || !descricao) {
        return res.status(400).json({ 
            erro: "Dados incompletos!",
            dica: "Certifique-se de enviar tipo, valor e descricao." 
        });
    }

    // Validação de Valor Negativo (Regra Bancária)
    if (valor <= 0) {
        return res.status(400).json({ erro: "O valor deve ser positivo." });
    }

    const novaTransacao = {
        id: transacoes.length + 1,
        tipo,
        valor,
        descricao
    };

    transacoes.push(novaTransacao);
    res.status(201).json(novaTransacao);
});

// Configuração da Porta
const PORTA = 2000;
app.listen(PORTA, () => {
    console.log(`=========================================`);
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
    console.log(`=========================================`);
});