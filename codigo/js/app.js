const form = document.getElementById('cadastro');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const meta = form.querySelector('input[type="number"]').value.trim();

    if (!nome || !email || !meta) {
        feedback.textContent = 'Preencha todos os campos para continuar.';
        feedback.classList.add('error');
        return;
    }

    alert('Cadastro realizado com sucesso!');
    feedback.textContent = '';
    feedback.classList.remove('error');
    form.reset();
});
