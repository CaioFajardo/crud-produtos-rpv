import { api } from "@/api/axiosInstance"
import { useRouter } from "next/router"
import { useState } from "react"

export default function NovoProduto() {
  // TODO: um useState para cada campo do produto (nome, descricao, preco, quantidade)

  const router = useRouter()

  const [nome, setNome] = useState("")
  const [descricao, setDescricao] = useState("")
  const [preco, setPreco] = useState("")
  const [quantidade, setQuantidade] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // TODO: POST /produtos com os dados do formulário
    // TODO: redirecionar para /produtos após sucesso (useRouter)

    await api.post("/produtos", {
      nome,
      descricao,
      preco: Number(preco),
      quantidade: Number(quantidade),
    })

    router.push("/produtos")
  }

  return (
    <main className="min-h-screen bg-zinc-950 p-8 text-zinc-100">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-3xl font-bold">Novo produto</h1>

        <form onSubmit={handleSubmit} className="space-y-4 rounded border border-zinc-800 bg-zinc-900 p-6">
          {/* TODO: inputs controlados para nome, descricao, preco e quantidade */}
          {/* TODO: botão de submit */}
          <div>
            <label className="mb-1 block">Nome</label>
            <input
              required
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded border border-zinc-700 bg-zinc-950 p-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block">Descrição</label>
            <textarea
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              className="w-full rounded border border-zinc-700 bg-zinc-950 p-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block">Preço</label>
            <input
              required
              min="0"
              step="0.01"
              type="number"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              className="w-full rounded border border-zinc-700 bg-zinc-950 p-2 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block">Quantidade</label>
            <input
              required
              min="0"
              type="number"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              className="w-full rounded border border-zinc-700 bg-zinc-950 p-2 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="rounded bg-blue-600 px-4 py-2 font-medium hover:bg-blue-500"
          >
            Cadastrar produto
          </button>
        </form>
      </div>
    </main>
  )
}
