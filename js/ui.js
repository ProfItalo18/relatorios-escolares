// js/ui.js
import { CHECKLIST_ITENS } from "./config.js";

export const UI = {
    currentId: null, // Guarda o ID se estivermos editando

    toast(msg, tipo = 'success') {
        const container = document.getElementById('toast-container');
        const div = document.createElement('div');
        div.className = `toast ${tipo}`;
        div.innerText = msg;
        container.appendChild(div);
        setTimeout(() => div.remove(), 3000);
    },

    calcularIdade(dataStr) {
        if(!dataStr) return '';
        const hoje = new Date();
        const nasc = new Date(dataStr);
        let idade = hoje.getFullYear() - nasc.getFullYear();
        const m = hoje.getMonth() - nasc.getMonth();
        if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
        return idade + ' anos';
    },

    lerFormulario() {
        return {
            nre: document.getElementById('nre').value,
            municipio: document.getElementById('municipio').value,
            escola: document.getElementById('escola').value,
            aluno: document.getElementById('nomeAluno').value,
            filiacao: document.getElementById('filiacao').value,
            dataNasc: document.getElementById('dataNasc').value,
            idade: document.getElementById('idade').value,
            dataAvaliacao: document.getElementById('dataAvaliacao').value,
            avaliadores: document.getElementById('avaliadores').value,
            // Textos
            pedagogica: document.getElementById('txtPedagogica').value,
            clinica: document.getElementById('txtClinica').value,
            social: document.getElementById('txtSocial').value,
            conclusao: document.getElementById('txtConclusao').value,
            indicacoes: document.getElementById('txtIndicacoes').value,
            encaminhamentos: document.getElementById('txtEncaminhamentos').value,
            observacoes: document.getElementById('txtObservacoes').value
        };
    },

    preencherFormulario(dados, id) {
        this.currentId = id;
        document.getElementById('nomeAluno').value = dados.aluno || '';
        document.getElementById('filiacao').value = dados.filiacao || '';
        document.getElementById('dataNasc').value = dados.dataNasc || '';
        document.getElementById('idade').value = dados.idade || '';
        document.getElementById('dataAvaliacao').value = dados.dataAvaliacao || '';
        document.getElementById('avaliadores').value = dados.avaliadores || '';
        
        document.getElementById('txtPedagogica').value = dados.pedagogica || '';
        document.getElementById('txtClinica').value = dados.clinica || '';
        document.getElementById('txtSocial').value = dados.social || '';
        document.getElementById('txtConclusao').value = dados.conclusao || '';
        document.getElementById('txtIndicacoes').value = dados.indicacoes || '';
        document.getElementById('txtEncaminhamentos').value = dados.encaminhamentos || '';
        document.getElementById('txtObservacoes').value = dados.observacoes || '';
    },

    limparFormulario() {
        this.currentId = null;
        document.getElementById('form-relatorio').reset();
    },

    renderizarChecklist() {
        const container = document.getElementById('checklist-items-container');
        container.innerHTML = '';
        CHECKLIST_ITENS.forEach(item => {
            const div = document.createElement('div');
            div.innerHTML = `
                <label style="display:flex; align-items:center; gap:10px; margin-bottom:5px; cursor:pointer;">
                    <input type="checkbox" value="${item.label}">
                    <span style="font-size:0.9rem">[${item.cat}] ${item.label}</span>
                </label>
            `;
            container.appendChild(div);
        });
    },

    renderizarLista(lista, onEdit, onDelete) {
        const el = document.getElementById('lista-resultados');
        el.innerHTML = '';
        if(lista.length === 0) {
            el.innerHTML = '<p style="text-align:center; padding:10px;">Nenhum registro.</p>';
            return;
        }
        lista.forEach(item => {
            const div = document.createElement('div');
            div.className = 'card-resultado';
            div.innerHTML = `
                <div>
                    <strong>${item.aluno}</strong><br>
                    <small>${item.dataAvaliacao || 'Sem data'}</small>
                </div>
                <div>
                    <button class="btn-small" style="background:var(--azul-claro); margin-right:5px;">Editar</button>
                    <button class="btn-small" style="background:#c0392b;">Excluir</button>
                </div>
            `;
            // Listeners
            div.querySelectorAll('button')[0].onclick = () => onEdit(item);
            div.querySelectorAll('button')[1].onclick = () => onDelete(item.id);
            el.appendChild(div);
        });
    }
};