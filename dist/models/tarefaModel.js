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
exports.criarTarefa = criarTarefa;
exports.buscarTodasTarefas = buscarTodasTarefas;
exports.atualizarTarefa = atualizarTarefa;
exports.deletarTarefa = deletarTarefa;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
function criarTarefa(dadosTarefa) {
    return __awaiter(this, void 0, void 0, function* () {
        return prisma.tarefa.create({ data: dadosTarefa });
    });
}
function buscarTodasTarefas() {
    return __awaiter(this, void 0, void 0, function* () {
        return prisma.tarefa.findMany({ include: { agendamento: true } });
    });
}
function atualizarTarefa(id, dados) {
    return __awaiter(this, void 0, void 0, function* () {
        return prisma.tarefa.update({
            where: { id },
            data: dados,
        });
    });
}
function deletarTarefa(id) {
    return __awaiter(this, void 0, void 0, function* () {
        return prisma.tarefa.delete({ where: { id } });
    });
}
