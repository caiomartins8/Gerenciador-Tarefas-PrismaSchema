import { PrismaClient, Agendamento } from "@prisma/client"

const prisma = new PrismaClient()

export async function adicionarAgendamento(tarefaId: string, dataLimite: Date) {
  return prisma.agendamento.create({
    data: { tarefaId, dataLimite },
  })
}

export async function atualizarStatusAgendamento() {
  const agendamentos: Agendamento[] = await prisma.agendamento.findMany()
  const agora = new Date()

  for (let ag of agendamentos) {
    const isAtrasado = agora > ag.dataLimite
    if (ag.isAtrasado !== isAtrasado) {
      await prisma.agendamento.update({
        where: { id: ag.id },
        data: { isAtrasado },
      })
    }
  }
}
