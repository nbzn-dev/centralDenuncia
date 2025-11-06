// Espera o documento HTML ser completamente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Contador de Caracteres ---
    const textarea = document.getElementById('descricao_ocorrencia');
    const charCounter = document.getElementById('char_counter');
    // Pega o maxlength definido no HTML (ex: "2000")
    const maxLength = textarea.getAttribute('maxlength');

    textarea.addEventListener('input', function() {
        const currentLength = textarea.value.length;
        charCounter.textContent = `${currentLength}/${maxLength}`;
        
        // Opcional: Mudar a cor quando estiver perto do limite
        if (currentLength > maxLength * 0.9) {
            charCounter.style.color = 'red';
        } else {
            charCounter.style.color = '#666'; // Cor padrão (secondary-text-color)
        }
    });


    // --- 2. Mostrar/Esconder Campos de Identificação ---
    const radioAnonimo = document.getElementById('denuncia_anonima');
    const radioIdentificado = document.getElementById('denuncia_identificada');
    const camposIdentificacao = document.getElementById('identificacao_campos');

    // Função para verificar qual radio está marcado
    function toggleIdentificacaoFields() {
        if (radioIdentificado.checked) {
            camposIdentificacao.classList.remove('hidden');
        } else {
            camposIdentificacao.classList.add('hidden');
        }
    }
    // Adiciona o "ouvinte" de evento para os dois botões
    radioAnonimo.addEventListener('change', toggleIdentificacaoFields);
    radioIdentificado.addEventListener('change', toggleIdentificacaoFields);


    // --- 3. Exibir Nomes dos Arquivos Selecionados ---
    const fileInput = document.getElementById('file_input');
    const fileUploadText = document.getElementById('file-upload-text'); // O texto "Clique para..."
    const fileDisplay = document.getElementById('file-names-display');  // A lista <ul>

    fileInput.addEventListener('change', function() {
        fileDisplay.innerHTML = ''; // Limpa a lista anterior
        
        if (this.files.length > 0) {
            fileUploadText.style.display = 'none'; // Esconde o texto "Clique para..."
            
            // Cria um item <li> para cada arquivo selecionado
            for (const file of this.files) {
                const li = document.createElement('li');
                li.textContent = file.name + ` (${(file.size / 1024 / 1024).toFixed(2)} MB)`; // Nome (Tamanho em MB)
                fileDisplay.appendChild(li);
            }
        } else {
            fileUploadText.style.display = 'block'; // Mostra o texto novamente se o usuário cancelar
        }
    });


    // --- 4. Validação e Envio do Formulário (ATUALIZADO) ---
    const form = document.getElementById('report_form');
    form.addEventListener('submit', function(event) {
        // Impede o recarregamento da página (comportamento padrão do form)
        event.preventDefault(); 

        // Pega os campos obrigatórios
        const tipoCrime = document.getElementById('tipo_crime');
        const descricao = document.getElementById('descricao_ocorrencia');
        const local = document.getElementById('local_ocorrencia');
        
        // Pega os campos condicionais (Radio e Email)
        const email = document.getElementById('email');
        // (radioIdentificado já foi pego na Seção 2)
        
        let isValid = true;
        let errorMessages = [];

        // Validação 1: Tipo de Crime
        if (tipoCrime.value === "") { // Se o valor for o placeholder ("Selecione...")
            isValid = false;
            errorMessages.push('O campo "Tipo de Crime" é obrigatório.');
            tipoCrime.style.borderColor = 'red'; // Destaca o campo
        } else {
            tipoCrime.style.borderColor = '#ccc'; // Reseta a borda
        }

        // Validação 2: Descrição
        if (descricao.value.trim().length < 10) { // Ex: Mínimo de 10 caracteres
            isValid = false;
            errorMessages.push('O campo "Descrição do Ocorrido" deve ter pelo menos 10 caracteres.');
            descricao.style.borderColor = 'red';
        } else {
            descricao.style.borderColor = '#ccc';
        }

        // Validação 3: Local
        if (local.value.trim().length === 0) {
            isValid = false;
            errorMessages.push('O campo "Local do Ocorrido" é obrigatório.');
            local.style.borderColor = 'red';
        } else {
            local.style.borderColor = '#ccc';
        }
        
        // Validação 4: Email (Condicional)
        if (radioIdentificado.checked) {
            // Regex simples para validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
            
            if (email.value.trim().length === 0) {
                isValid = false;
                errorMessages.push('O campo "Email" é obrigatório quando você se identifica.');
                email.style.borderColor = 'red';
            } else if (!emailRegex.test(email.value)) {
                isValid = false;
                errorMessages.push('O formato do "Email" é inválido.');
                email.style.borderColor = 'red';
            } else {
                email.style.borderColor = '#ccc'; // Reseta a borda
            }
        } else {
            email.style.borderColor = '#ccc'; // Reseta se o usuário voltou para anônimo
        }

        // --- Resultado da Validação ---
// --- Resultado da Validação ---
if (isValid) {
    // Monta o objeto com os dados do formulário
    const denunciaData = {
        tipo_relato: radioIdentificado.checked ? 'identificado' : 'anonimo',
        id_tipo_fk: tipoCrime.value,
        descricao_ocorrencia: descricao.value.trim(),
        local_ocorrencia: local.value.trim(),
        data_hora_ocorrencia: null, // pode adicionar um campo se quiser
        nome_completo: radioIdentificado.checked ? document.getElementById('nome_completo').value.trim() : null,
        email: radioIdentificado.checked ? email.value.trim() : null,
        telefone: radioIdentificado.checked ? document.getElementById('telefone').value.trim() : null
    };

    // Envia para o backend
    fetch('http://localhost:3000/api/denuncias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(denunciaData)
    })
    .then(response => response.json())
    .then(data => {
        alert(`✅ ${data.message}\n\nProtocolo: ${data.protocolo}`);
        form.reset();
        charCounter.textContent = `0/${maxLength}`;
        fileDisplay.innerHTML = '';
        fileUploadText.style.display = 'block';
        toggleIdentificacaoFields();
    })
    .catch(error => {
        console.error('Erro ao enviar denúncia:', error);
        alert('❌ Ocorreu um erro ao enviar sua denúncia.');
    });
}

    });
});