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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.exibirMenu = exibirMenu;
exports.coletarDadosTarefa = coletarDadosTarefa;
exports.perguntarIdTarefa = perguntarIdTarefa;
exports.mostrarListaTarefas = mostrarListaTarefas;
exports.mensagemSucesso = mensagemSucesso;
const readline_1 = __importDefault(require("readline"));
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function perguntar(msg) {
    return new Promise(resolve => rl.question(msg, resolve));
}
function exibirMenu() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log("\n=== MENU DE TAREFAS ===");
        console.log("1 - Criar tarefa");
        console.log("2 - Listar tarefas");
        console.log("3 - Completar tarefa");
        console.log("4 - Remover tarefa");
        console.log("0 - Sair");
        return perguntar("Escolha uma opção: ");
    });
}
function coletarDadosTarefa() {
    return __awaiter(this, void 0, void 0, function* () {
        const titulo = yield perguntar("Título: ");
        const descricao = yield perguntar("Descrição (opcional): ");
        const prazoStr = yield perguntar("Prazo (YYYY-MM-DD): ");
        const prazo = new Date(prazoStr);
        return { titulo, descricao, prazo };
    });
}
function perguntarIdTarefa() {
    return __awaiter(this, void 0, void 0, function* () {
        return perguntar("Digite o ID da tarefa: ");
    });
}
function mostrarListaTarefas(tarefas) {
    console.log("\n=== LISTA DE TAREFAS ===");
    tarefas.forEach(t => {
        console.log(`ID: ${t.id}`);
        console.log(`Título: ${t.titulo}`);
        console.log(`Descrição: ${t.descricao || "—"}`);
        console.log(`Completa: ${t.isCompleta ? "✅" : "❌"}`);
        if (t.agendamento) {
            console.log(`Prazo: ${t.agendamento.dataLimite}`);
            console.log(`Atrasada: ${t.agendamento.isAtrasado ? "⚠️ Sim" : "Não"}`);
        }
        console.log("---------------");
    });
}
function mensagemSucesso(msg) {
    console.log(`\n✔️ ${msg}`);
}
