import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({
                erro: "Token não informado."
            });
        }

        const [tipo, token] = authorization.split(" ");

        if (tipo !== "Bearer" || !token) {
            return res.status(401).json({
                erro: "Formato do token inválido."
            });
        }

        const segredo = process.env.JWT_SECRET;

        if (!segredo) {
            return res.status(500).json({
                erro: "Configuração de autenticação ausente."
            });
        }

        const payload = jwt.verify(token, segredo);

        req.usuarioId = Number(payload.sub);

        if (!Number.isInteger(req.usuarioId) || req.usuarioId <= 0) {
            return res.status(401).json({
                erro: "Token inválido."
            });
        }

        next();

    } catch (err) {
        return res.status(401).json({
            erro: "Token inválido ou expirado."
        });
    }
};

export default auth;