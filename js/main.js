// js/main.js
import { RelatorioService } from "./services.js";
import { UI } from "./ui.js";

document.addEventListener('DOMContentLoaded', () => {
    configurarEventos();
    UI.renderizarChecklist();
    atualizarDataExtenso();
});

function configurarEventos() {
    // 1. Salvar
    document.getElementById('form-relatorio').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-salvar');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Salvando...';
        btn.disabled = true;

        try {
            const dados = UI.lerFormulario();
            await RelatorioService.salvar(dados, UI.currentId);
            UI.toast("Relatório salvo com sucesso!");
            if(!UI.currentId) UI.limparFormulario(); // Limpa só se for novo
        } catch (error) {
            UI.toast("Erro ao salvar: " + error.message, "error");
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });

    // 2. Limpar
    document.getElementById('btn-limpar').addEventListener('click', () => {
        if(confirm("Deseja limpar todos os campos?")) {
            UI.limparFormulario();
        }
    });

    // 3. Imprimir
    document.getElementById('btn-imprimir').addEventListener('click', () => window.print());

    // 4. Calcular Idade
    document.getElementById('dataNasc').addEventListener('change', (e) => {
        document.getElementById('idade').value = UI.calcularIdade(e.target.value);
    });

    // --- MODAIS ---
    
    // Banco de Dados
    const modalBanco = document.getElementById('modal-banco');
    document.getElementById('btn-abrir-banco').addEventListener('click', async () => {
        modalBanco.classList.remove('hidden');
        carregarLista();
    });

    // Checklist Assistente
    const modalCheck = document.getElementById('modal-checklist');
    document.getElementById('btn-helper-pedagogico').addEventListener('click', () => {
        modalCheck.classList.remove('hidden');
    });

    // Botões Fechar Modal
    document.querySelectorAll('.btn-fechar-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.target.dataset.target; // "modal-banco" ou "modal-checklist"
            document.getElementById(targetId).classList.add('hidden');
        });
    });

    // Ação do Checklist (Gerar Texto)
    document.getElementById('btn-confirmar-checklist').addEventListener('click', () => {
        const checkboxes = document.querySelectorAll('#checklist-items-container input:checked');
        const frases = Array.from(checkboxes).map(c => c.value);
        
        if (frases.length > 0) {
            const textoAtual = document.getElementById('txtPedagogica').value;
            const novoTexto = frases.join('. ') + '.';
            // Adiciona ao final se já tiver texto, ou substitui
            document.getElementById('txtPedagogica').value = textoAtual ? textoAtual + "\n" + novoTexto : novoTexto;
            modalCheck.classList.add('hidden');
            UI.toast("Texto inserido na Avaliação Pedagógica");
        } else {
            UI.toast("Selecione pelo menos um item", "error");
        }
    });

    // Busca no Banco
    document.getElementById('input-busca').addEventListener('input', (e) => {
        const termo = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.card-resultado');
        cards.forEach(card => {
            const texto = card.innerText.toLowerCase();
            card.style.display = texto.includes(termo) ? 'flex' : 'none';
        });
    });
}

async function carregarLista() {
    const el = document.getElementById('lista-resultados');
    el.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
    try {
        const lista = await RelatorioService.listarTodos();
        UI.renderizarLista(lista, 
            (item) => { // Edit
                UI.preencherFormulario(item, item.id);
                document.getElementById('modal-banco').classList.add('hidden');
                UI.toast("Registro carregado.");
            },
            async (id) => { // Delete
                if(confirm("Tem certeza que deseja excluir permanentemente?")) {
                    await RelatorioService.excluir(id);
                    carregarLista(); // Recarrega
                    UI.toast("Excluído.");
                }
            }
        );
    } catch (error) {
        el.innerHTML = 'Erro ao carregar dados.';
        console.error(error);
    }
}

function atualizarDataExtenso() {
    const hoje = new Date();
    const dia = hoje.getDate();
    const meses = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
    const ano = hoje.getFullYear();
    document.getElementById('data-extenso').innerText = `${dia} de ${meses[hoje.getMonth()]} de ${ano}`;
}