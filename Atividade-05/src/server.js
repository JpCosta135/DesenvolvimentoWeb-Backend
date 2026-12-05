require('dotenv').config();
const express = require('express');
const app = express();
const crypto = require('crypto');
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.post('/auth/register', (req, res) => {
    const {name, email, password} = req.body;
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({error: 'Nome deve ter ao menos 2 caracteres.'});
    }
    if (!email || typeof email !== 'string' || email.includes('@')) {
        return res.status(400).json({error: 'Email inválido.' });
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({error: 'senha deve ter ao menos 6 caracteres'})
    }
    const normalizedEmail = email.trim().toLowerCase();
    const emailExists = users.some((u) => u.email === normalizedEmail);
    if (emailExists) {
        return res.status(409).json({error: 'este e-mail já está cadastrado.'})
    }
    const user = {
        id: nextUserId++,
        name: name.trim(),
        email: normalizedEmail,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString()
    };
    users.push(user);
    return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
    });
});
app.post('/auth/login', async (req, res) => {
    try {
        const {email, senha} = req.body;
    if (!email || !senha) {
        return res.status(400).json({erro: "Email e senha são obrigatórios."});
    }
    const usuario = await buscarUsuarioPorEmail(email);
    const senhaOk = usuario && (await bcrypt.compare(senha, usuario.senhaHash))
    if (!senhaOk) {
        return res.status(401).json({erro: "Credenciais inválidas."});
    }
    const token = jwt.sign(
        {sub: usuario.id},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    );
    return res.status(200).json({
        token,
        usuario: {id: usuario.id, nome: usuario.nome, email: usuario.email},
    });
} catch (err) {
    console.log(err);
    return res.status(500).json({ erro: "Erro interno do servidor." });
}
});
app.post('/expenses', async (req, res) => {
    try {
        const { descricao, valor, categoria , data } = req.body;
        if (!descricao || typeof descricao !== 'string') {
            return res.status(400).json({erro: "Descrição é obrigatória."});
        }
        if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) {
            return res.status(400).json({erro: "Valor deve ser um número maior que zero."});
        }

        const dataDespesa = data ? new Date(data) : new Date();
        if (isNaN(dataDespesa.getTime())) {
            return res.status(400).json({erro: "Data inválida."});
        }

        const despesa = await salvarDespesa({
            descricao: descricao.trim(),
            valor,
            categoria: categoria ?? "outros",
            data: dataDespesa,
            usuarioId: req.usuarioId,
        });
        return res.status(201).json(despesa)
    } catch (err) {
        console.log(err);
        return res.status(500).json({erro: "Erro interno do servidor."});
    }
})

app.get('/categories', (req, res) => {

})
app.get('/expenses', (req, res) => {

})
app.get('/expenses/:id', (req, res) => {

})

app.put('/expenses/:id', (req, res) => {

})

app.delete('/expenses/:id', (req, res) => {

})

app.listen(PORT, () => {})