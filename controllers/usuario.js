import { Usuario } from "../model/index.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const JWT_SECRET = process.env.JWT_SECRET;

export async function registrarUsuario(req, res) {
  try {
    const { nome, email, senha, perfil } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ mensagem: "Todos os campos (nome, email, senha) são obrigatórios." });
    }
    
    if (perfil && perfil.toLowerCase() === 'tecnico') {
        return res.status(403).json({ mensagem: "Não é permitido registrar-se com o perfil de técnico." });
    }

    const usuarioExistente = await Usuario.findOne({ where: { email } });
    if (usuarioExistente) {
      return res.status(409).json({ mensagem: "Email já cadastrado." });
    }

    const salt = await bcrypt.genSalt(10);
    const senhaCriptografada = await bcrypt.hash(senha, salt);

    const novoUsuario = await Usuario.create({
      nome,
      email,
      senha: senhaCriptografada,
      perfil: 'usuario',
    });

    res.status(201).json({ mensagem: "Usuário criado com sucesso.", usuario: { id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email } });

  } catch (err) {
    console.error("Erro ao registrar usuário:", err);
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({ mensagem: err.errors.map(e => e.message).join(', ') });
    }
    res.status(500).json({ mensagem: "Erro interno no servidor." });
  }
}

export async function login(req, res) {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) {
      return res.status(400).json({ mensagem: "Email e senha são obrigatórios." });
    }

    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) {
      return res.status(404).json({ mensagem: "Usuário não encontrado." });
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) {
      return res.status(401).json({ mensagem: "Credenciais inválidas." });
    }

    const payload = {
      id: usuario.id,
      perfil: usuario.perfil,
    };

    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: "1d",
    });
    
    return res.status(200).json({
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        perfil: usuario.perfil
      }
    });

  } catch (err) {
    console.error("Erro no login:", err);
    res.status(500).json({ mensagem: "Erro interno no servidor." });
  }
}