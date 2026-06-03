let textoWhatsApp = "";

document.getElementById('formDiarista').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const endereco = document.getElementById('endereco').value;
    const tamanho = document.getElementById('tamanho').value;
    const quartos = document.getElementById('quartos').value;
    const banheiros = document.getElementById('banheiros').value;
    const quintal = document.getElementById('quintal').value;
    const animais = document.getElementById('animais').value;

    let estimativa = "";
    if(tamanho.includes("Pequena")) estimativa = "R$ 120,00 a R$ 140,00";
    if(tamanho.includes("Média")) estimativa = "R$ 150,00 a R$ 170,00";
    if(tamanho.includes("Grande")) estimativa = "R$ 180,00 a R$ 200,00 ou mais";

    document.getElementById('confirmaNome').innerText = nome;
    document.getElementById('valorCalculado').innerText = "Valor Estimado:\n" + estimativa;

    textoWhatsApp = `Olá Natália! Gostaria de um orçamento para o *Serviço de Diarista*:%0A%0A*Nome:* ${nome}%0A*Telefone:* ${telefone}%0A*Endereço:* ${endereco}%0A%0A*--- Detalhes do Imóvel ---*%0A*Tamanho:* ${tamanho}%0A*Quartos:* ${quartos}%0A*Banheiros:* ${banheiros}%0A*Quintal:* ${quintal}%0A*Animais:* ${animais}%0A%0A*Estimativa do Sistema:* ${estimativa}%0A%0AAguardo seu retorno!`;

    document.getElementById('areaFormulario').style.display = 'none';
    document.getElementById('areaConfirmacao').style.display = 'block';
});

document.getElementById('btnEnviarZap').addEventListener('click', function() {
    window.open(`https://wa.me/5531986672594?text=${textoWhatsApp}`, '_blank');
});