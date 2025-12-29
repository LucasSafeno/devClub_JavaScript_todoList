const button = document.querySelector('.button-add-task');
const input = document.querySelector('.input-task');
const listaCompleta = document.querySelector('.list-tasks');

let minhaListaDeItems = [];

function adicionarNovaTarefa() {
  minhaListaDeItems.push({
    tarefa: input.value,
    concluida: false,
  });

  input.value = '';

  mostrarTarefas();
}

function mostrarTarefas() {
  // <li class="task">
  //   <img src="./img/checked.png" alt="Check na tarefa" />
  //   <p>Dar like e se inscrever</p>
  //   <img src="./img/trash.png" alt="tarefa para o lixo" />
  // </li>;

  let novaLi = '';

  minhaListaDeItems.forEach((item, posicao) => {
    novaLi =
      novaLi +
      `
       <li class="task ${item.concluida && 'done'}">
          <img  src="./img/checked.png" alt="Check na tarefa" onclick="concluirTarefa(${posicao})"/>
          <p>${item.tarefa}</p>
          <img src="./img/trash.png" alt="tarefa para o lixo" onclick="deletarItem(${posicao})"/>
       </li>
    `;
  });

  listaCompleta.innerHTML = novaLi;

  localStorage.setItem('lista', JSON.stringify(minhaListaDeItems));
}

function concluirTarefa(posicao) {
  minhaListaDeItems[posicao].concluida = !minhaListaDeItems[posicao].concluida;
  mostrarTarefas();
}

function deletarItem(posicao) {
  minhaListaDeItems.splice(posicao, 1);
  mostrarTarefas();
}

function recarregarTela() {
  const tarefasDoLocalStorage = localStorage.getItem('lista');
  minhaListaDeItems = JSON.parse(tarefasDoLocalStorage);

  mostrarTarefas();
}

recarregarTela();
button.addEventListener('click', adicionarNovaTarefa);
