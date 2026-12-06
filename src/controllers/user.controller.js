import Repository from "../repository/repository.js"

const userRegister = (req, res) => {
    const {nome, email, senha} = req.body;
    if (!nome || typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({
            error: 'Nome deve ter ao menos 2 caracteres.'
            });
    }
    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({
            error: 'Email inválido.'
        });
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({
            error: 'senha deve ter ao menos 6 caracteres'
        });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const emailExists = users.some((u) => u.email === normalizedEmail);
    if (emailExists) {
        return res.status(409).json({error: 'este e-mail já está cadastrado.'})
    }
    const user = {
        id: nextUserId++,
        nome: nome.trim(),
        email: normalizedEmail,
        senhaHash: senhaHash(senha),
        createdAt: new Date().toISOString()
    };
    users.push(user);
    return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
    });
};

const userLogin = async (req, res) => {
    try {
        const {email, senha} = req.body;
        if (!email || !senha) {
            return res.status(400).json({
                erro: "Email e senha são obrigatórios."
            });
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
};

export {userRegister, userLogin}