"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.adicionarNovaTarefa = adicionarNovaTarefa;
exports.listarTodasTarefas = listarTodasTarefas;
exports.completarTarefa = completarTarefa;
exports.removerTarefa = removerTarefa;
const tarefaModel = __importStar(require("../models/tarefaModel"));
const agendamentoModel = __importStar(require("../models/agendamentoModel"));
const view = __importStar(require("../views/tarefaViews"));
function adicionarNovaTarefa() {
    return __awaiter(this, void 0, void 0, function* () {
        const dados = yield view.coletarDadosTarefa();
        const tarefa = yield tarefaModel.criarTarefa({
            titulo: dados.titulo,
            descricao: dados.descricao,
        });
        yield agendamentoModel.adicionarAgendamento(tarefa.id, dados.prazo);
        view.mensagemSucesso("Tarefa criada com sucesso!");
    });
}
function listarTodasTarefas() {
    return __awaiter(this, void 0, void 0, function* () {
        yield agendamentoModel.atualizarStatusAgendamento();
        const tarefas = yield tarefaModel.buscarTodasTarefas();
        view.mostrarListaTarefas(tarefas);
    });
}
function completarTarefa() {
    return __awaiter(this, void 0, void 0, function* () {
        const id = yield view.perguntarIdTarefa();
        yield tarefaModel.atualizarTarefa(id, { isCompleta: true });
        view.mensagemSucesso("Tarefa marcada como completa!");
    });
}
function removerTarefa() {
    return __awaiter(this, void 0, void 0, function* () {
        const id = yield view.perguntarIdTarefa();
        yield tarefaModel.deletarTarefa(id);
        view.mensagemSucesso("Tarefa removida com sucesso!");
    });
}
