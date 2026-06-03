// Importa a instância do Supabase
import { supabase } from './config.js';

document.addEventListener("DOMContentLoaded", () => {
    const btnConfirmar = document.getElementById('btnConfirmarAgenda');
    const grid = document.getElementById('gridHorarios');
    const dataAgendaInput = document.getElementById('dataAgenda');
    const formAgenda = document.getElementById('formAgenda');

    // 1. Monitora quando o cliente escolhe uma data
    dataAgendaInput.addEventListener('change', async function() {
        const dataEscolhida = this.value;
        
        grid.innerHTML = '<p>Carregando horários...</p>';
        document.getElementById('horarioSelecionado').value = '';
        btnConfirmar.style.display = 'none';

        if (!dataEscolhida) {
            grid.innerHTML = '';
            return;
        }

        const { data: agendamentos, error } = await supabase
            .from('agendamentos')
            .select('hora')
            .eq('data', dataEscolhida);

        if (error) {
            console.error("Erro ao buscar horários:", error.message);
            grid.innerHTML = '<p>Erro ao carregar horários.</p>';
            return;
        }

        const horariosOcupados = agendamentos.map(item => item.hora.substring(0, 5));

        grid.innerHTML = ''; 
        const horariosDisponiveis = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

        horariosDisponiveis.forEach(hora => {
            const btn = document.createElement('div');
            btn.innerText = hora;
            
            if (horariosOcupados.includes(hora)) {
                btn.className = 'horario-btn ocupado';
            } else {
                btn.className = 'horario-btn';
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.horario-btn.selecionado').forEach(b => b.classList.remove('selecionado'));
                    btn.classList.add('selecionado');
                    document.getElementById('horarioSelecionado').value = hora;
                    btnConfirmar.style.display = 'block';
                });
            }
            grid.appendChild(btn);
        });
    });

    // 2. Ação do Botão Confirmar (Submit)
    formAgenda.addEventListener('submit', async function(event) {
        event.preventDefault(); 

        // Captura o select de serviços (certifique-se que o id no HTML é 'servicoAgenda')
        const servicoSelect = document.getElementById('servicoAgenda');
        const servicoId = parseInt(servicoSelect.value);
        const servicoNome = servicoSelect.options[servicoSelect.selectedIndex].text;
        
        const data = document.getElementById('dataAgenda').value;
        const hora = document.getElementById('horarioSelecionado').value;

        if (!hora) {
            alert("Por favor, selecione um horário livre.");
            return;
        }

        // Envia para o Supabase
        const { data: resultado, error } = await supabase
          .from('agendamentos')
          .insert([
            { 
              cliente_id: 1, 
              servico_id: servicoId, // Agora usa o valor dinâmico do select
              data: data,
              hora: hora + ":00",
              status: 'pendente'
            },
          ]);

        if (error) {
            console.error("Erro no insert:", error);
            alert("Erro ao agendar: " + error.message);
        } else {
            // Sucesso! Agora dispara o fluxo do WhatsApp
            alert("Sucesso! Agendamento enviado. Vamos confirmar no WhatsApp?");
            
            const msg = `Olá Natália, gostaria de confirmar meu agendamento de ${servicoNome} no dia ${data} às ${hora}.`;
            const linkWhatsApp = `https://wa.me/5531981063970?text=${encodeURIComponent(msg)}`;
            
            window.open(linkWhatsApp, '_blank');
            
            // Recarrega os horários
            dataAgendaInput.dispatchEvent(new Event('change'));
        }
    });
});// Importa a instância do Supabase
import { supabase } from './config.js';

document.addEventListener("DOMContentLoaded", () => {
    const btnConfirmar = document.getElementById('btnConfirmarAgenda');
    const grid = document.getElementById('gridHorarios');
    const dataAgendaInput = document.getElementById('dataAgenda');
    const formAgenda = document.getElementById('formAgenda');

    // 1. Monitora quando o cliente escolhe uma data
    dataAgendaInput.addEventListener('change', async function() {
        const dataEscolhida = this.value;
        
        grid.innerHTML = '<p>Carregando horários...</p>';
        document.getElementById('horarioSelecionado').value = '';
        btnConfirmar.style.display = 'none';

        if (!dataEscolhida) {
            grid.innerHTML = '';
            return;
        }

        const { data: agendamentos, error } = await supabase
            .from('agendamentos')
            .select('hora')
            .eq('data', dataEscolhida);

        if (error) {
            console.error("Erro ao buscar horários:", error.message);
            grid.innerHTML = '<p>Erro ao carregar horários.</p>';
            return;
        }

        const horariosOcupados = agendamentos.map(item => item.hora.substring(0, 5));

        grid.innerHTML = ''; 
        const horariosDisponiveis = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

        horariosDisponiveis.forEach(hora => {
            const btn = document.createElement('div');
            btn.innerText = hora;
            
            if (horariosOcupados.includes(hora)) {
                btn.className = 'horario-btn ocupado';
            } else {
                btn.className = 'horario-btn';
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.horario-btn.selecionado').forEach(b => b.classList.remove('selecionado'));
                    btn.classList.add('selecionado');
                    document.getElementById('horarioSelecionado').value = hora;
                    btnConfirmar.style.display = 'block';
                });
            }
            grid.appendChild(btn);
        });
    });

    // 2. Ação do Botão Confirmar (Submit)
    formAgenda.addEventListener('submit', async function(event) {
        event.preventDefault(); 

        // Captura o select de serviços (certifique-se que o id no HTML é 'servicoAgenda')
        const servicoSelect = document.getElementById('servicoAgenda');
        const servicoId = parseInt(servicoSelect.value);
        const servicoNome = servicoSelect.options[servicoSelect.selectedIndex].text;
        
        const data = document.getElementById('dataAgenda').value;
        const hora = document.getElementById('horarioSelecionado').value;

        if (!hora) {
            alert("Por favor, selecione um horário livre.");
            return;
        }

        // Envia para o Supabase
        const { data: resultado, error } = await supabase
          .from('agendamentos')
          .insert([
            { 
              cliente_id: 1, 
              servico_id: servicoId, // Agora usa o valor dinâmico do select
              data: data,
              hora: hora + ":00",
              status: 'pendente'
            },
          ]);

        if (error) {
            console.error("Erro no insert:", error);
            alert("Erro ao agendar: " + error.message);
        } else {
            // Sucesso! Agora dispara o fluxo do WhatsApp
            alert("Sucesso! Agendamento enviado. Vamos confirmar no WhatsApp?");
            
            const msg = `Olá Natália, gostaria de confirmar meu agendamento de ${servicoNome} no dia ${data} às ${hora}.`;
            const linkWhatsApp = `https://wa.me/5531981063970?text=${encodeURIComponent(msg)}`;
            
            window.open(linkWhatsApp, '_blank');
            
            // Recarrega os horários
            dataAgendaInput.dispatchEvent(new Event('change'));
        }
    });
});