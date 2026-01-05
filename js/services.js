// js/services.js
import { addDoc, getDocs, query, orderBy, deleteDoc, doc, updateDoc, Timestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { relatoriosCol } from "./config.js";

export const RelatorioService = {
    // Cria ou Atualiza (se tiver ID)
    async salvar(dados, id = null) {
        try {
            const dadosFinais = { 
                ...dados, 
                atualizadoEm: Timestamp.now() 
            };

            if (id) {
                // Atualizar existente
                await updateDoc(doc(relatoriosCol, id), dadosFinais);
                return id;
            } else {
                // Criar novo
                dadosFinais.criadoEm = Timestamp.now();
                const docRef = await addDoc(relatoriosCol, dadosFinais);
                return docRef.id;
            }
        } catch (error) {
            console.error("Erro Service:", error);
            throw error;
        }
    },

    async listarTodos() {
        try {
            const q = query(relatoriosCol, orderBy("criadoEm", "desc"));
            const snapshot = await getDocs(q);
            return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        } catch (error) {
            throw error;
        }
    },

    async excluir(id) {
        await deleteDoc(doc(relatoriosCol, id));
    }
};