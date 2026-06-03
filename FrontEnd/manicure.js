let textoWhatsApp = "";

document.getElementById('formManicure').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const mao = document.getElementById('mao').value;
    const pe = document.getElementById('pe').value;
    const adesivo = document.getElementById('adesivo').value;
    const data = document.getElementById('data').value.split('-').reverse().join('/');
    const horario = document.getElementById('horario').value;

    let total = 0;
    if(mao === 'Sim') total += 25;
    if(pe === 'Sim') total += 30;
    if(adesivo === 'Sim') total += 2;

    document.getElementById('confirmaNome').innerText = nome;
    document.getElementById('valorCalculado').innerText = `Total Calculado:\nR$ ${total},00`;

    textoWhatsApp = `Olá Natália! Gostaria de agendar o *Serviço de Manicure*:%0A%0A*Nome:* ${nome}%0A*Telefone:* ${telefone}%0A%0A*--- Serviços ---*%0A*Mão:* ${mao}%0A*Pé:* ${pe}%0A*Adesivo:* ${adesivo}%0A%0A*Data:* ${data} às ${horario}%0A*Total Estimado:* R$ ${total},00%0A%0AAguardo confirmação!`;

    document.getElementById('areaFormulario').style.display = 'none';
    document.getElementById('areaConfirmacao').style.display = 'block';
});

document.getElementById('btnEnviarZap').addEventListener('click', function() {
    window.open(`https://wa.me/5531981063970?text=${textoWhatsApp}`, '_blank');
});