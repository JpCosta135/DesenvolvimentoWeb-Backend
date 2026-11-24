import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {

    const authHeader = req.headers.authorization

    if(!authHeader) {
        return res.status(401).json({error: "Token não informado."})
    }

    const [ scheme, token] = authHeader.split(" ");

    if(scheme !== "Bearer" || !token) {
        return res.status(401).json({error: "Formato inválido. Use: Bearer <token>"});
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        return next();
    } catch(error) {
        const message = error.name == "TokenExpiredError" ? "Token expirado." : "Token inválido.";
        return res.status(401).json({error: message});
    }
    
}
