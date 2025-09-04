import * as controller from "./controllers/tarefaController"
import * as view from "./views/tarefaViews"

async function main() {
  let opcao: string
  do {
    opcao = await view.exibirMenu()
    switch (opcao) {
      case "1": await controller.adicionarNovaTarefa(); break
      case "2": await controller.listarTodasTarefas(); break
      case "3": await controller.completarTarefa(); break
      case "4": await controller.removerTarefa(); break
    }
  } while (opcao !== "0")

  process.exit()
}

main()
