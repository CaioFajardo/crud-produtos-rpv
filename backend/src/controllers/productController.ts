import { Request, Response } from 'express'
import { db } from '../database/connection'

// GET /produtos (aceitar ?q= para busca por nome, ex: whereILike igual ao exemplo de /users)
export const getProducts = async (req: Request, res: Response) => {
    // TODO: buscar todos os produtos na tabela `produtos`
    // Dica: usar req.query.q para filtrar por nome (whereILike)

    const q = req.query.q as string | undefined

    let query = db('produtos').select('*').orderBy('id', 'desc')

    if (q) {
        query = query.whereILike('nome', `%${q}%`)
    }

    const produtos = await query

    return res.status(200).json(produtos)
}

// GET /produtos/:id
export const getProductById = async (req: Request, res: Response) => {
    // TODO: buscar um produto pelo id (req.params.id)
    // Se não encontrar, retornar 404

    const { id } = req.params

    const produto = await db('produtos').where({ id }).first()

    if (!produto) {
        return res.status(404).json({ message: 'Produto não encontrado' })
    }

    return res.status(200).json(produto)
}

// POST /produtos
export const createProduct = async (req: Request, res: Response) => {
    // TODO: inserir um novo produto (req.body: nome, descricao, preco, quantidade)

    const { nome, descricao, preco, quantidade } = req.body

    const [id] = await db('produtos').insert({
        nome,
        descricao,
        preco,
        quantidade
    })

    const produto = await db('produtos').where({ id }).first()

    return res.status(201).json(produto)
}

// PUT /produtos/:id
export const updateProduct = async (req: Request, res: Response) => {
    // TODO: atualizar um produto existente (req.params.id + req.body)
    // Se não encontrar, retornar 404

    const { id } = req.params
    const { nome, descricao, preco, quantidade } = req.body

    const produtoExiste = await db('produtos').where({ id }).first()

    if (!produtoExiste) {
        return res.status(404).json({ message: 'Produto não encontrado' })
    }

    await db('produtos').where({ id }).update({
        nome,
        descricao,
        preco,
        quantidade
    })

    const produtoAtualizado = await db('produtos').where({ id }).first()

    return res.status(200).json(produtoAtualizado)
}

// DELETE /produtos/:id
export const deleteProduct = async (req: Request, res: Response) => {
    // TODO: remover um produto pelo id (req.params.id)
    // Se não encontrar, retornar 404

    const { id } = req.params

    const produtoExiste = await db('produtos').where({ id }).first()

    if (!produtoExiste) {
        return res.status(404).json({ message: 'Produto não encontrado' })
    }

    await db('produtos').where({ id }).delete()

    return res.status(200).json({ message: 'Produto removido com sucesso' })
}
