import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;

export function validarToken(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res
        .status(401)
        .send({ mensagem: "Acesso negado, token não fornecido." });
    }
    const partes = authHeader.split(" ");

    if (partes.length !== 2 || partes[0] !== "Bearer") {
      return res
        .status(401)
        .send({ mensagem: "Erro no formato do token. Use o formato 'Bearer <token>'." });
    }

    const token = partes[1];
    const conteudoToken = jwt.verify(token, JWT_SECRET);

    req.id_usuario = conteudoToken.id;
    req.perfil = conteudoToken.perfil; 
    
    next();
  } catch (err) {
    res.status(401).send({ mensagem: "Acesso negado. Token expirado ou inválido." });
  }
}