function calcularNaTela() {
	const inputNumero01 = document.getElementById('numero01');
	const inputNumero02 = document.getElementById('numero02');
	const inputOperador = document.getElementById('operador');
	const telaResultado = document.getElementById('tela-resultado');

	const n1 = Number(inputNumero01.value);
	const n2 = Number(inputNumero02.value);
	const op = inputOperador.value;

	let resultado;
	if (op === '+') {
		resultado = n1 + n2;
		telaResultado.innerText = 'O resultado da Soma é: ' + resultado;
	} else if (op === '-') {
		resultado = n1 - n2;
		telaResultado.innerText = 'O resultado da Subtração é: ' + resultado;
	} else if (op === '*') {
		resultado = n1 * n2;
		telaResultado.innerText = 'O resultado da Multiplicação é: ' + resultado;
	} else if (op === '/') {
		if (n2 === 0) {
			telaResultado.innerText = 'Erro: Divisão por zero';
		} else {
			resultado = n1 / n2;
			telaResultado.innerText = 'O resultado da Divisão é: ' + resultado;
		}
	} else {
		telaResultado.innerText = 'Operador inválido';
	}
}