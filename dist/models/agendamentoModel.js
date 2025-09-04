"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adicionarAgendamento = adicionarAgendamento;
exports.atualizarStatusAgendamento = atualizarStatusAgendamento;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
function adicionarAgendamento(tarefaId, dataLimite) {
    return __awaiter(this, void 0, void 0, function* () {
        return prisma.agendamento.create({
            data: { tarefaId, dataLimite },
        });
    });
}
function atualizarStatusAgendamento() {
    return __awaiter(this, void 0, void 0, function* () {
        const agendamentos = yield prisma.agendamento.findMany();
        const agora = new Date();
        for (let ag of agendamentos) {
            const isAtrasado = agora > ag.dataLimite;
            if (ag.isAtrasado !== isAtrasado) {
                yield prisma.agendamento.update({
                    where: { id: ag.id },
                    data: { isAtrasado },
                });
            }
        }
    });
}
