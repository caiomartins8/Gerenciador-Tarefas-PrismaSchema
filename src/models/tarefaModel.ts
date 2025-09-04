import { PrismaClient, Tarefa } from "@prisma/client"

const prisma = new PrismaClient()

export async function criarTarefa(dadosTarefa: Omit<Tarefa, "id" | "dataCriacao" | "isCompleta">) {
  return prisma.tarefa.create({ data: dadosTarefa })
}

export async function buscarTodasTarefas() {
  return prisma.tarefa.findMany({ include: { agendamento: true } })
}

export async function atualizarTarefa(id: string, dados: Partial<Tarefa>) {
  return prisma.tarefa.update({
    where: { id },
    data: dados,
  })
}

export async function deletarTarefa(id: string) {
  return prisma.tarefa.delete({ where: { id } })
}
