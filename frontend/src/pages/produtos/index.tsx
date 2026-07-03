import { api } from "@/api/axiosInstance"
import Link from "next/link"
import { useEffect, useState } from "react"

type Produto = {
  id: number
  nome: string
  descricao: string | null
  preco: number
  quantidade: number
}

export default function Produtos() {
  // TODO: estado para guardar a lista de produtos vinda da API

  const [produtos, setProdutos] = useState<Produto[]>([])
  const [busca, setBusca] = useState("")

  const buscarProdutos = async (q = "") => {
    const response = await api.get("/produtos", {
      params: q ? { q } : {},
    })

    setProdutos(response.data)
  }

  useEffect(() => {
    // TODO: buscar os produtos (GET /produtos) ao carregar a página

    buscarProdutos()
  }, [])

  const handleExcluir = async (id: number) => {
    const confirmar = window.confirm("Deseja excluir este produto?")

    if (!confirmar) return

    await api.delete(`/produtos/${id}`)
    buscarProdutos(busca)
  }

  const handleBuscar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    buscarProdutos(busca)
  }

  return (
    <main className="min-h-screen bg-zinc-950 p-8 text-zinc-100">

      {/* TODO: link para a página de cadastro (/produtos/novo) */}

      {/* TODO: tabela listando os produtos (nome, preco, quantidade) */}
      {/* TODO: botão Editar -> leva para /produtos/[id] */}
      {/* TODO: botão Excluir -> chama DELETE /produtos/:id */}

      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Produtos</h1>

          <Link
            href="/produtos/novo"
            className="rounded bg-blue-600 px-4 py-2 font-medium hover:bg-blue-500"
          >
            Novo produto
          </Link>
        </div>

        <form onSubmit={handleBuscar} className="mb-6 flex gap-2">
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome..."
            className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="rounded bg-zinc-700 px-4 py-2 hover:bg-zinc-600"
          >
            Buscar
          </button>
        </form>

        <div className="overflow-x-auto rounded border border-zinc-800">
          <table className="w-full text-left">
            <thead className="bg-zinc-900">
              <tr>
                <th className="p-3">Nome</th>
                <th className="p-3">Preço</th>
                <th className="p-3">Quantidade</th>
                <th className="p-3">Ações</th>
              </tr>
            </thead>

            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id} className="border-t border-zinc-800">
                  <td className="p-3">{produto.nome}</td>
                  <td className="p-3">
                    {Number(produto.preco).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </td>
                  <td className="p-3">{produto.quantidade}</td>
                  <td className="flex gap-2 p-3">
                    <Link
                      href={`/produtos/${produto.id}`}
                      className="rounded bg-yellow-600 px-3 py-1 text-sm hover:bg-yellow-500"
                    >
                      Editar
                    </Link>

                    <button
                      onClick={() => handleExcluir(produto.id)}
                      className="rounded bg-red-700 px-3 py-1 text-sm hover:bg-red-600"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {produtos.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-zinc-400">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}