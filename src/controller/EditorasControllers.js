import EditorasSchema from "../models/Editoras.js"

export async function listarEditoras(req, res) {
  const autores = await EditorasSchema.findAll();
  res.status(200).json(autores);
}

export async function criarEditora(req, res) {
  const autor = await EditorasSchema.create(req.body);
  res.status(201).json(autor);
}

export async function atualizarEditora(req, res) {
  const autor = await EditorasSchema.findByPk(req.params.id);
  if (!autor) return res.status(404).json({ message: 'Autor não encontrado' });

  await autor.update(req.body);
  res.status(200).json(autor);
}

export async function excluirEditora(req, res) {
  const autor = await EditorasSchema.findByPk(req.params.id);
  if (!autor) return res.status(404).json({ message: 'Autor não encontrado' });

  await autor.destroy();
  res.status(204).send();
}