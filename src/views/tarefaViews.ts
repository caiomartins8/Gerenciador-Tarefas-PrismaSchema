import readline from "readline"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

function perguntar(msg: string): Promise<string> {
  return new Promise(resolve => rl.question(msg, resolve))
}

export async function exibirMenu(): Promise<string> {
  console.log("\n=== MENU DE TAREFAS ===")
  console.log("1 - Criar tarefa")
  console.log("2 - Listar tarefas")
  console.log("3 - Completar tarefa")
  console.log("4 - Remover tarefa")
  console.log("0 - Sair")
  return perguntar("Escolha uma opção: ")
}

export async function coletarDadosTarefa() {
  const titulo = await perguntar("Título: ")
  const descricao = await perguntar("Descrição (opcional): ")
  const prazoStr = await perguntar("Prazo (YYYY-MM-DD): ")
  const prazo = new Date(prazoStr)
  return { titulo, descricao, prazo }
}

export async function perguntarIdTarefa(): Promise<string> {
  return perguntar("Digite o ID da tarefa: ")
}

export function mostrarListaTarefas(tarefas: any[]) {
  console.log("\n=== LISTA DE TAREFAS ===")
  tarefas.forEach(t => {
    console.log(`ID: ${t.id}`)
    console.log(`Título: ${t.titulo}`)
    console.log(`Descrição: ${t.descricao || "—"}`)
    console.log(`Completa: ${t.isCompleta ? "✅" : "❌"}`)
    if (t.agendamento) {
      console.log(`Prazo: ${t.agendamento.dataLimite}`)
      console.log(`Atrasada: ${t.agendamento.isAtrasado ? "⚠️ Sim" : "Não"}`)
    }
    console.log("---------------")
  })
}

export function mensagemSucesso(msg: string) {
  console.log(`\n✔️ ${msg}`)
}
