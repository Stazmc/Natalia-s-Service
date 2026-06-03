let textoWhatsApp = "";

document.getElementById('formBaba').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const endereco = document.getElementById('endereco').value;
    const qtdCriancas = document.getElementById('qtdCriancas').value;
    const idades = document.getElementById('idades').value;
    const periodo = document.getElementById('periodo').value;
    const data = document.getElementById('data').value.split('-').reverse().join('/');
    const horario = document.getElementById('horario').value;

    let estimativa = "";
    if(periodo === "1 Dia") estimativa = "R$ 100,00 (Fixo)";
    if(periodo === "1 Semana") estimativa = "R$ 120,00 a R$ 140,00";
    if(periodo === "2 Semanas") estimativa = "R$ 150,00 a R$ 170,00";
    if(periodo === "4 Semanas") estimativa = "R$ 180,00 a R$ 200,00 ou mais";
    if(periodo === "1 Mês") estimativa = "R$ 500,00 (Fixo)";

    document.getElementById('confirmaNome').innerText = nome;
    document.getElementById('valorCalculado').innerText = "Valor Estimado:\n" + estimativa;

    textoWhatsApp = `Olá Natália! Gostaria de solicitar o *Serviço de Babá*:%0A%0A*Nome:* ${nome}%0A*Telefone:* ${telefone}%0A*Endereço:* ${endereco}%0A*Crianças:* ${qtdCriancas} (Idades: ${idades})%0A*Período:* ${periodo}%0A*Data:* ${data} às ${horario}%0A%0A*Estimativa do Sistema:* ${estimativa}%0A%0AAguardo seu retorno para confirmação!`;

    document.getElementById('areaFormulario').style.display = 'none';
    document.getElementById('areaConfirmacao').style.display = 'block';
});

document.getElementById('btnEnviarZap').addEventListener('click', function() {
    window.open(`https://wa.me/5531986672594?text=${textoWhatsApp}`, '_blank');
});