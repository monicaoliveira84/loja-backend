// Importa as bibliotecas instaladas
const express = require('express');
const cors = require('cors');

const app = express();

// Permite receber dados em formato JSON e aceita requisições de outras origens (CORS)
app.use(express.json());
app.use(cors());

// Nosso "Banco de Dados" temporário com o catálogo de joias
const produtos = [
    { id: 1, nome: "Anel Solitário Prata 925", preco: 189.00, img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop" },
    { id: 2, nome: "Colar Ponto de Luz Ouro 18k", preco: 450.00, img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop" },
    { id: 3, nome: "Brinco Argola Cravejada", preco: 210.00, img: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop" },
    { id: 4, nome: "Pulseira Elos Prata 925", preco: 160.00, img: "https://images.unsplash.com/photo-1611591475196-857f68c3461d?q=80&w=600&auto=format&fit=crop" }
];

// ROTA GET: O front-end chama este caminho para buscar os produtos
app.get('/api/produtos', (req, res) => {
    console.log("Servidor: Enviando lista de produtos...");
    res.json(produtos);
});

// ROTA POST: O front-end envia os dados do pedido para cá
app.post('/api/checkout', (req, res) => {
    const dadosPedido = req.body;
    
    console.log("--- NOVO PEDIDO RECEBIDO NO SERVIDOR ---");
    console.log("Cliente:", dadosPedido.nome);
    console.log("E-mail:", dadosPedido.email);
    console.log("Itens:", dadosPedido.itens);
    console.log("Total:", dadosPedido.total);
    console.log("-----------------------------------------");

    // Responde ao front-end confirmando o recebimento
    res.json({ 
        sucesso: true, 
        mensagem: "Pedido registrado no servidor com sucesso!",
        numeroPedido: Math.floor(Math.random() * 10000)
    });
});

// Liga o servidor na porta 3000
const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORTA}`);
});