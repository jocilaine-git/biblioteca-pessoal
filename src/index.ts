const titulos: string[] = ["Livro 1", "Livro 2", "Livro 3"]
const autores: string[] = ["Autor 1", "Autor 2", "Autor 3"]
const anos: number[] = [2020, 2015, 2008]
const paginas: number[] = [120, 180, 250]
const lido: boolean[] = [true, false, true]
const avaliacoes: number[] = [5, 0, 4]

function exibirBiblioteca(): void {
  console.log("=== MINHA BIBLIOTECA ===")

  titulos.forEach(function(titulo: string, indice: number): void {
    let status: string = "PENDENTE"

    if (lido[indice] === true) {
      status = "LIDO (" + avaliacoes[indice] + "/5)"
    }

    console.log(
      (indice + 1) + ". " + titulo + " (" + anos[indice] + ") - " +
      autores[indice] + " - " + paginas[indice] + " pag - " + status
    )
  })
}

function adicionarLivro(titulo: string, autor: string, ano: number, qtdPaginas: number): void {
  if (ano <= 0 || qtdPaginas <= 0) {
    console.log("Dados inválidos")
    return
  }

  titulos.push(titulo)
  autores.push(autor)
  anos.push(ano)
  paginas.push(qtdPaginas)
  lido.push(false)
  avaliacoes.push(0)

  console.log("Livro adicionado: " + titulo)
}

function removerLivro(indice: number): void {
  if (indice < 0 || indice >= titulos.length) {
    console.log("Índice inválido")
    return
  }

  console.log("Livro removido: " + titulos[indice])

  titulos.splice(indice, 1)
  autores.splice(indice, 1)
  anos.splice(indice, 1)
  paginas.splice(indice, 1)
  lido.splice(indice, 1)
  avaliacoes.splice(indice, 1)
}

function buscarPorTitulo(termo: string): number[] {
  const encontrados: number[] = []

  titulos.forEach(function(titulo: string, indice: number): void {
    if (titulo.toLowerCase().includes(termo.toLowerCase())) {
      encontrados.push(indice)
    }
  })

  return encontrados
}

function listarPorAutor(autor: string): string[] {
  const resultado: string[] = autores
    .map(function(nome: string, indice: number): string {
      if (nome.toLowerCase().includes(autor.toLowerCase())) {
        return titulos[indice]
      }

      return ""
    })
    .filter(function(titulo: string): boolean {
      return titulo !== ""
    })

  return resultado
}

function marcarComoLido(indice: number, avaliacao: number): void {
  if (indice < 0 || indice >= titulos.length) {
    console.log("Índice inválido")
    return
  }

  if (avaliacao < 1 || avaliacao > 5) {
    console.log("Avaliação inválida")
    return
  }

  lido[indice] = true
  avaliacoes[indice] = avaliacao

  console.log("Livro marcado como lido: " + titulos[indice])
}

function listarLidos(): string[] {
  return titulos.filter(function(titulo: string, indice: number): boolean {
    return lido[indice] === true
  })
}

function listarPendentes(): string[] {
  return titulos.filter(function(titulo: string, indice: number): boolean {
    return lido[indice] === false
  })
}

function totalLivros(): number {
  return titulos.length
}

function totalLidos(): number {
  return lido.filter(function(item: boolean): boolean {
    return item === true
  }).length
}

function percentualLidos(): number {
  return totalLidos() / totalLivros() * 100
}

function mediaAvaliacoes(): number {
  const notas: number[] = avaliacoes.filter(function(nota: number): boolean {
    return nota > 0
  })

  const soma: number = notas.reduce(function(total: number, nota: number): number {
    return total + nota
  }, 0)

  return soma / notas.length
}

function livroMaiorAvaliacao(): string {
  const melhorIndice: number = avaliacoes.reduce(function(indiceMaior: number, nota: number, indice: number): number {
    if (nota > avaliacoes[indiceMaior]) {
      return indice
    }

    return indiceMaior
  }, 0)

  return titulos[melhorIndice]
}

function totalPaginasLidas(): number {
  const paginasLidas: number[] = paginas.filter(function(qtd: number, indice: number): boolean {
    return lido[indice] === true
  })

  const total: number = paginasLidas.reduce(function(soma: number, qtd: number): number {
    return soma + qtd
  }, 0)

  return total
}

function exibirPorDecada(): void {
  console.log("=== POR DÉCADA ===")

  const decadas: number[] = []

  anos.forEach(function(ano: number): void {
    const decada: number = Math.floor(ano / 10) * 10

    if (decadas.includes(decada) === false) {
      decadas.push(decada)
    }
  })

  decadas.forEach(function(decada: number): void {
    const livros: string[] = titulos.filter(function(titulo: string, indice: number): boolean {
      return Math.floor(anos[indice] / 10) * 10 === decada
    })

    console.log(decada + "s: " + livros.join(", "))
  })
}

console.log("")
exibirBiblioteca()

console.log("")
console.log("=== CADASTRO ===")
adicionarLivro("Livro 4", "Autor 4", 2023, 190)

console.log("")
console.log("=== REMOÇÃO ===")
removerLivro(1)

console.log("")
console.log("=== BIBLIOTECA ATUALIZADA ===")
exibirBiblioteca()

console.log("")
console.log("=== BUSCAS ===")
console.log("Busca por título:", buscarPorTitulo("Livro"))
console.log("Livros do Autor 1:", listarPorAutor("Autor 1"))

console.log("")
console.log("=== STATUS DE LEITURA ===")
marcarComoLido(1, 5)
console.log("Lidos:", listarLidos())
console.log("Pendentes:", listarPendentes())

console.log("")
console.log("=== ESTATÍSTICAS ===")
console.log("Total de livros: " + totalLivros())
console.log("Livros lidos: " + totalLidos() + " (" + percentualLidos().toFixed(2) + "%)")
console.log("Média das avaliações: " + mediaAvaliacoes().toFixed(2))
console.log("Livro melhor avaliado: " + livroMaiorAvaliacao())
console.log("Total de páginas lidas: " + totalPaginasLidas())

console.log("")
exibirPorDecada()