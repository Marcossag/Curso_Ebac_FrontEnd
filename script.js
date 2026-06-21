 const form = document.getElementById('formulario');
        const mensagem = document.getElementById('mensagem');

        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o envio padrão do formulário

            const valorA = parseFloat(document.getElementById('campoA').value);
            const valorB = parseFloat(document.getElementById('campoB').value);

            // 3) Validação: B deve ser maior que A
            if (valorB > valorA) {
                mensagem.textContent = 'Formulário válido! O número B é maior que o número A.';
                mensagem.className = 'mensagem sucesso';
            } else {
                mensagem.textContent = 'Formulário inválido! O número B precisa ser maior que o número A.';
                mensagem.className = 'mensagem erro';
            }
            
            mensagem.style.display = 'block';
        });