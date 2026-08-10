# PREPARO_ENEM


AprovaIA é uma landing page inicial para ajudar estudantes a se preparar para o ENEM.

Este repositório contém a estrutura básica da página de entrada, incluindo:

- Header com logo e navegação
- Botão principal "Começar Agora"
- Seções iniciais de recursos, funcionamento e contato

## Arquivos

- `index.html` — estrutura inicial da landing page
- `README.md` — documentação do projeto

Abra `index.html` no seu navegador para visualizar a página.

    <div class="card">
        <h3>📚 Cronograma Inteligente</h3>
        <p>Receba um plano de estudos personalizado.</p>
    </div>

    <div class="card">
        <h3>📝 Correção de Redação</h3>
        <p>Feedback detalhado para melhorar sua nota.</p>
    </div>

    <div class="card">
        <h3>🎯 Simulados Estratégicos</h3>
        <p>Questões inspiradas no ENEM.</p>
    </div>

    <div class="card">
        <h3>📊 Relatórios</h3>
        <p>Acompanhe seu desempenho em tempo real.</p>
    </div>

    <div class="card">
        <h3>🤖 Tutor IA</h3>
        <p>Tire dúvidas sempre que precisar.</p>
    </div>

</div>

</section><section id="funciona"><h2 class="section-title">Como Funciona</h2>

<div class="steps">

    <div class="step">
        <h3>1</h3>
        <p>Crie sua conta.</p>
    </div>

    <div class="step">
        <h3>2</h3>
        <p>Defina sua meta de nota.</p>
    </div>

    <div class="step">
        <h3>3</h3>
        <p>Receba um plano personalizado.</p>
    </div>

    <div class="step">
        <h3>4</h3>
        <p>Acompanhe sua evolução.</p>
    </div>

</div>

</section><section><h2 class="section-title">Depoimentos</h2>

<div class="cards">

    <div class="card">
        <p>"Saí de 620 para 820 pontos no ENEM."</p>
    </div>

    <div class="card">
        <p>"Minha redação passou de 700 para 960."</p>
    </div>

    <div class="card">
        <p>"Os simulados fizeram toda a diferença."</p>
    </div>

</div>

</section><section id="contato"><h2 class="section-title">Comece Agora</h2>

<form class="formulario" id="formulario">

    <input type="text" placeholder="Seu nome" required>

    <input type="email" placeholder="Seu e-mail" required>

    <input type="number" placeholder="Meta de nota no ENEM">

    <button class="btn" type="submit">
        Quero Começar
    </button>

</form>

</section><footer>
    <p>© 2026 AprovaIA - Projeto acadêmico.</p>
</footer><script>
document.getElementById("formulario")
.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Cadastro realizado com sucesso!");
});
</script></body>
</html>