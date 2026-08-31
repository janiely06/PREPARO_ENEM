const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-navigation');
const demoTrigger = document.getElementById('demo-trigger');
const demoDialog = document.getElementById('demo-dialog');
const demoClose = document.getElementById('demo-close');
const form = document.getElementById('cadastro');
const feedback = document.getElementById('form-feedback');

if (menuToggle && navigation) {
    menuToggle.addEventListener('click', function() {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        navigation.classList.toggle('is-open', !isOpen);
    });

    navigation.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            menuToggle.setAttribute('aria-expanded', 'false');
            navigation.classList.remove('is-open');
        });
    });
}

if (demoTrigger && demoDialog && demoClose) {
    demoTrigger.addEventListener('click', function() {
        demoDialog.showModal();
    });

    demoClose.addEventListener('click', function() {
        demoDialog.close();
    });

    demoDialog.addEventListener('click', function(event) {
        if (event.target === demoDialog) {
            demoDialog.close();
        }
    });
}

if (form && feedback) {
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
}
