document.addEventListener("DOMContentLoaded", function() {
    // 1. Lógica de Saudação Dinâmica
    const horaAtual = new Date().getHours();
    let cumprimento = "";
    
    if (horaAtual >= 5 && horaAtual < 12) {
        cumprimento = "Bom dia! ";
    } else if (horaAtual >= 12 && horaAtual < 18) {
        cumprimento = "Boa tarde! ";
    } else {
        cumprimento = "Boa noite! ";
    }
    
    const elementoTitulo = document.getElementById("mensagem-saudacao");
    if (elementoTitulo) {
        elementoTitulo.innerText = cumprimento + "Portal Natália Serviços";
    }

    // 2. Lógica da Calculadora de Preços
    
    // Função para formatar moeda
    const formatarMoeda = (valor) => {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    // Listener para inputs de horas (Babá e Diarista)
    const inputsHoras = document.querySelectorAll('.input-calc');
    inputsHoras.forEach(input => {
        input.addEventListener('input', function() {
            const precoHora = parseFloat(this.dataset.preco);
            const horas = parseInt(this.value) || 0;
            const total = precoHora * horas;
            
            // Encontra o span de total correspondente
            const idTotal = this.id === 'horas-baba' ? 'total-baba' : 'total-diarista';
            document.getElementById(idTotal).innerText = formatarMoeda(total);
        });
    });

    // Listener para select de Manicure
    const selectManicure = document.getElementById('servico-manicure');
    if (selectManicure) {
        selectManicure.addEventListener('change', function() {
            const valor = parseFloat(this.value);
            document.getElementById('total-manicure').innerText = formatarMoeda(valor);
        });
    }
});
