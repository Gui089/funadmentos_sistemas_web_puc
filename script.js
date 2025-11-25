/* script.js - Lógica do sistema */

// Função executada quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Função Temporal: Atualizar ano no rodapé automaticamente
    const anoSpan = document.getElementById("ano-atual");
    if(anoSpan) {
        const dataAtual = new Date();
        anoSpan.textContent = dataAtual.getFullYear();
    }

    // 2. Lógica do Formulário de Agendamento (contact.html)
    const formAgendamento = document.getElementById("form-agendamento");
    
    if (formAgendamento) {
        formAgendamento.addEventListener("submit", function(event) {
            event.preventDefault(); // Impede o envio real para fins de demonstração

            // Captura de dados para validação simples
            const nomeCliente = document.getElementById("nome").value;
            const nomePet = document.getElementById("nomePet").value;
            const servico = document.getElementById("servico").value;
            const dataAgendamento = document.getElementById("dataAgendamento").value;
            
            // Verifica qual radio button de transporte foi selecionado
            const tipoTransporte = document.querySelector('input[name="transporte"]:checked');

            if (!tipoTransporte) {
                alert("Por favor, selecione o método de transporte (Tele-busca ou Entrega no Local).");
                return;
            }

            // Simulação de sucesso
            alert(`Sucesso!\n\nAgendamento realizado para o cliente ${nomeCliente} e o pet ${nomePet}.\nServiço: ${servico}\nData: ${dataAgendamento}\nMétodo: ${tipoTransporte.value}`);
            
            // Limpa o formulário após "envio"
            formAgendamento.reset();
        });
    }
});