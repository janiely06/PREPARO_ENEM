// ================================
// PÁGINA DE PLANOS - INTERATIVIDADE
// ================================

// FAQ Toggle
document.querySelectorAll('.faq-toggle').forEach(toggle => {
    toggle.addEventListener('click', function() {
        const faqItem = this.parentElement;
        faqItem.classList.toggle('active');
    });
});

// Filtros de Planos
const filtroButtons = document.querySelectorAll('.filtro-btn');
let filtrosAtivos = {
    tempo: '1',
    meta: '600',
    tempoPrep: '6',
    foco: 'equilibrio'
};

filtroButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active apenas dos botões do mesmo grupo
        const group = this.parentElement;
        group.querySelectorAll('.filtro-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        // Adiciona active ao botão clicado
        this.classList.add('active');
        
        // Atualiza o filtro ativo
        if (this.dataset.tempo) {
            filtrosAtivos.tempo = this.dataset.tempo;
        }
        if (this.dataset.meta) {
            filtrosAtivos.meta = this.dataset.meta;
        }
        if (this.dataset.tempoPrep) {
            filtrosAtivos.tempoPrep = this.dataset.tempoPrep;
        }
        if (this.dataset.foco) {
            filtrosAtivos.foco = this.dataset.foco;
        }
        
        // Aplica recomendação de plano baseado nos filtros
        recomendarPlano();
    });
});

// Função para recomendar plano baseado nos filtros
function recomendarPlano() {
    const tempo = parseInt(filtrosAtivos.tempo);
    const meta = parseInt(filtrosAtivos.meta);
    const tempoPrep = parseInt(filtrosAtivos.tempoPrep);
    
    // Pontuação para determinar qual plano recomendar
    let score = 0;
    
    // Pontuação baseada em meta de nota
    if (meta >= 900) {
        score += 40;
    } else if (meta >= 800) {
        score += 30;
    } else if (meta >= 700) {
        score += 20;
    }
    
    // Pontuação baseada em tempo disponível
    if (tempo >= 3) {
        score += 20;
    } else if (tempo >= 2) {
        score += 15;
    }
    
    // Pontuação baseada em tempo até ENEM
    if (tempoPrep >= 12) {
        score += 10;
    } else if (tempoPrep <= 6) {
        score += 15;
    }
    
    // Recomenda plano baseado na pontuação
    destacarPlanoRecomendado(score);
}

function destacarPlanoRecomendado(score) {
    // Remove destaque anterior
    document.querySelectorAll('.plano-card').forEach(card => {
        card.classList.remove('plano-popular');
    });
    
    // Adiciona destaque ao plano recomendado
    let planoRecomendado;
    
    if (score >= 60) {
        planoRecomendado = document.querySelector('.plano-premium');
    } else if (score >= 40) {
        planoRecomendado = document.querySelector('.plano-pro');
    } else if (score >= 20) {
        planoRecomendado = document.querySelector('.plano-standard');
    } else {
        planoRecomendado = document.querySelector('.plano-basico');
    }
    
    if (planoRecomendado) {
        planoRecomendado.classList.add('plano-popular');
        
        // Scroll suave até o plano recomendado
        setTimeout(() => {
            planoRecomendado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
}

// Botões de CTA
document.querySelectorAll('[class*="btn-plano"]').forEach(btn => {
    btn.addEventListener('click', function() {
        const planoNome = this.closest('.plano-card').querySelector('h3').textContent;
        
        // Mostra mensagem de ação
        console.log(`Iniciando processo de inscrição no plano: ${planoNome}`);
        
        // Aqui você pode adicionar redirecionamento para página de checkout
        // window.location.href = '/checkout?plano=' + planoNome.toLowerCase();
        
        // Por enquanto, mostra um feedback
        alert(`Você selecionou o Plano ${planoNome}! Redirecionando para checkout...`);
    });
});

// Botões CTA Final
document.querySelectorAll('.cta-buttons .btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.textContent.includes('Planos')) {
            document.querySelector('#planos-content').scrollIntoView({ behavior: 'smooth' });
        } else if (this.textContent.includes('Especialista')) {
            alert('Você será redirecionado para agendamento com um especialista...');
        }
    });
});

// Botão "Começar Agora" do header
document.querySelector('header .btn').addEventListener('click', function() {
    document.querySelector('#planos-content').scrollIntoView({ behavior: 'smooth' });
});

// Animação de entrada dos planos
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.plano-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Suavizar scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('✅ Página de Planos carregada com sucesso!');
