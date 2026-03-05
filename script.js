const loginForm = document.getElementById('loginForm');
const btn = document.getElementById('btnLogin');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio padrão

    resetErrors();

    let hasError = false;

    // Validação de E-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        showError(emailInput, 'E-mail inválido');
        hasError = true;
    }

    // Validação de Senha
    if (passwordInput.value.length < 6) {
        showError(passwordInput, 'Mínimo de 6 caracteres');
        hasError = true;
    }

    // Se não houver erros, inicia o carregamento
    if (!hasError) {
        startLoading();
    }
});

function showError(input, message) {
    input.classList.add('error-input');
    const errorSpan = document.createElement('span');
    errorSpan.className = 'error-message';
    errorSpan.innerText = message;
    input.parentNode.appendChild(errorSpan);
}

function resetErrors() {
    const messages = document.querySelectorAll('.error-message');
    messages.forEach(msg => msg.remove());
    emailInput.classList.remove('error-input');
    passwordInput.classList.remove('error-input');
}

function startLoading() {
    btn.disabled = true;
    const originalText = btn.innerText;
    btn.innerText = 'Carregando...';

    // Simulando uma requisição ao servidor de 2 segundos
    setTimeout(() => {
        alert('Dados enviados! Agora você seria redirecionado.');
        btn.disabled = false;
        btn.innerText = originalText;
    }, 2000);
}