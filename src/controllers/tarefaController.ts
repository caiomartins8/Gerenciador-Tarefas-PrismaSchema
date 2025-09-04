import * as tarefaModel from "../models/tarefaModel"
import * as agendamentoModel from "../models/agendamentoModel"
import * as view from "../views/tarefaViews"

export async function adicionarNovaTarefa() {
  const dados = await view.coletarDadosTarefa()
  const tarefa = await tarefaModel.criarTarefa({
    titulo: dados.titulo,
    descricao: dados.descricao,
  })
  await agendamentoModel.adicionarAgendamento(tarefa.id, dados.prazo)
  view.mensagemSucesso("Tarefa criada com sucesso!")
}

export async function listarTodasTarefas() {
  await agendamentoModel.atualizarStatusAgendamento()
  const tarefas = await tarefaModel.buscarTodasTarefas()
  view.mostrarListaTarefas(tarefas)
}

export async function completarTarefa() {
  const id = await view.perguntarIdTarefa()
  await tarefaModel.atualizarTarefa(id, { isCompleta: true })
  view.mensagemSucesso("Tarefa marcada como completa!")
}

export async function removerTarefa() {
  const id = await view.perguntarIdTarefa()
  await tarefaModel.deletarTarefa(id)
  view.mensagemSucesso("Tarefa removida com sucesso!")
}
