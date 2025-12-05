import { Chamados } from "../model/index.js";

export async function listarChamadosUsuario(req, res) {
  try {
    const id_usuario = req.id_usuario;

    const chamadosUsuario = await Chamados.findAll({
      where: { id_usuario: id_usuario },
    });

    res.status(200).json(chamadosUsuario);

  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: "Erro interno ao listar chamados do usuário." });
  }
}

export async function listarTodosChamados(req, res) {
  try {
    if (req.perfil !== 'tecnico') {
      return res.status(403).json({ mensagem: "Acesso negado. Apenas técnicos podem ver todos os chamados." });
    }

    const todosChamados = await Chamados.findAll();
    res.status(200).json(todosChamados);

  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: "Erro interno ao listar todos os chamados." });
  }
}

export async function gerarChamado(req, res) {
  try {
    const id_usuario = req.id_usuario;
    const { titulo, descricao, categoria, prioridade } = req.body;

    if (!titulo || !descricao || !categoria) {
      return res.status(400).json({
        mensagem: "Os campos 'titulo', 'descricao' e 'categoria' são obrigatórios.",
      });
    }

    const novoChamado = await Chamados.create({
      titulo,
      descricao,
      categoria,
      prioridade,
      id_usuario: id_usuario,
    });

    res.status(201).json(novoChamado);
  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: "Erro interno ao gerar o chamado." });
  }
}

export async function atualizarChamado(req, res) {
  try {
    const { id } = req.params;
    const { id_usuario, perfil } = req;
    const dadosParaAtualizar = req.body;

    const chamado = await Chamados.findByPk(id);

    if (!chamado) {
      return res.status(404).json({ mensagem: "Chamado não encontrado." });
    }

    if (chamado.id_usuario !== id_usuario && perfil !== 'tecnico') {
      return res.status(403).json({ mensagem: "Acesso negado. Você não tem permissão para editar este chamado." });
    }

    await chamado.update(dadosParaAtualizar);
    res.status(200).json(chamado);

  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: "Erro interno ao atualizar o chamado." });
  }
}

export async function deletarChamado(req, res) {
  try {
    const { id } = req.params;
    const { id_usuario, perfil } = req;

    const chamado = await Chamados.findByPk(id);

    if (!chamado) {
      return res.status(404).json({ mensagem: "Chamado não encontrado." });
    }

    if (chamado.id_usuario !== id_usuario && perfil !== 'tecnico') {
      return res.status(403).json({ mensagem: "Acesso negado. Você não tem permissão para deletar este chamado." });
    }

    await chamado.destroy();
    res.status(200).json({ mensagem: "Chamado deletado com sucesso." });

  } catch (erro) {
    console.log(erro);
    res.status(500).json({ mensagem: "Erro interno ao deletar o chamado." });
  }
}