const resultado = document.getElementById('resultado');
const altura = document.getElementById('altura');
const peso = document.getElementById('peso');

function calcIMC() {

    if (altura.value !== '' && peso.value !== '') {

        const alturaValor = parseFloat(altura.value.replace(',', '.'));
        const pesoValor = parseFloat(peso.value.replace(',', '.'));

        const imc = pesoValor / (alturaValor * alturaValor);

        let classification = '';

        if (imc < 18.5) {
            classification = 'Abaixo do peso';
        } else if (imc < 25) {
            classification = 'Peso Normal';
        } else if (imc < 30) {
            classification = 'Acima do peso';
        } else if (imc < 35) {
            classification = 'Obesidade Grau I';
        } else if (imc < 40) {
            classification = 'Obesidade Grau II';
        } else {
            classification = 'Obesidade Grau III';
        }

        resultado.innerHTML = `IMC: ${imc.toFixed(2)} (${classification})`;

    } else {
        resultado.innerHTML = 'Preencha os campos';
    }
}