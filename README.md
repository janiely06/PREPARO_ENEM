# PREPARO_ENEM - AprovaIA

AprovaIA é uma plataforma completa de preparação para o ENEM com landing page moderna, sistema de planos personalizados e interface intuitiva.

## 🎯 O que é AprovaIA?

Uma plataforma de IA que oferece:
- Cronogramas inteligentes e personalizados
- Simulados estratégicos com questões reais do ENEM
- Correção automática de redações com feedback de IA
- Relatórios detalhados de desempenho
- Tutor IA disponível 24/7
- Comunidade de estudantes

## 📁 Estrutura do Projeto

```
├── index.html                      # Landing page principal
├── planos.html                     # Página de planos personalizados
├── README.md                       # Este arquivo
├── MELHORIAS_IMPLEMENTADAS.md     # Documentação das melhorias na tela inicial
├── DOCUMENTACAO_PLANOS.md         # Documentação completa da página de planos
│
└── codigo/
    ├── css/
    │   ├── style.css              # Estilos principais (compartilhados)
    │   └── planos.css             # Estilos específicos da página de planos
    ├── js/
    │   ├── app.js                 # Interatividade da landing page
    │   └── planos.js              # Interatividade da página de planos
    └── docs/                      # Documentação adicional
```

## 🎨 Páginas Disponíveis

### 1. **index.html** - Landing Page Principal
A tela inicial melhorada com:
- ✨ Hero section com social proof e CTAs duplos
- 🎯 Seção "Por Que Escolher AprovaIA?" com 6 destaques
- 📚 Seção de Recursos expandida (6 recursos detalhados)
- ⏱️ Timeline visual "Como Funciona" (4 passos)
- 💬 Depoimentos de alunos
- 📋 Seção de contato com formulário

**Acesso:** Abra `index.html` no navegador

---

### 2. **planos.html** - Página de Planos Personalizados
Uma página interativa para escolher o plano ideal:
- 🎛️ Filtros personalizáveis (tempo, meta, foco)
- 💰 4 níveis de planos (Básico, Standard, Pro, Premium)
- 📊 Tabela comparativa completa
- ✨ Benefícios exclusivos por plano
- ❓ FAQ com 6 perguntas frequentes
- 🤖 Recomendação inteligente de plano

**Recursos:**
- **Plano Básico:** Gratuito (50 questões, 1 simulado/mês)
- **Plano Standard:** R$ 49,90/mês (500+ questões, 2 simulados/mês) ⭐ Recomendado
- **Plano Pro:** R$ 99,90/mês (Ilimitado, 4 simulados/mês)
- **Plano Premium:** R$ 199,90/mês (Tudo + Mentoria 1-a-1)

**Acesso:** [planos.html](planos.html) ou clique em "Planos" no menu

---

## 🚀 Como Usar

### Visualizar Localmente
1. Clone ou baixe este repositório
2. Abra `index.html` ou `planos.html` no navegador
3. Navegue usando os links do menu

### Estrutura de Navegação
```
index.html
├── Início (seção hero)
├── Recursos (planos e funcionalidades)
├── Como Funciona (4 passos)
├── Contato (formulário)
└── Menu → Planos (link para planos.html)

planos.html
├── Hero (Planos Personalizados)
├── Filtros (Customize seu plano)
├── Planos (4 opções)
├── Comparativa (Tabela)
├── Benefícios
├── FAQ
└── CTA Final
```

---

## ✨ Principais Recursos

### Landing Page (index.html)
- ✅ Design moderno com gradientes roxos
- ✅ Animações suaves (float, hover effects)
- ✅ Layout totalmente responsivo
- ✅ Social proof com estatísticas
- ✅ Múltiplas seções de valor
- ✅ Formulário de contato funcional

### Página de Planos (planos.html)
- ✅ Filtros personalizáveis e dinâmicos
- ✅ Recomendação inteligente de plano
- ✅ Cards de plano com destaque visual
- ✅ Tabela comparativa completa
- ✅ FAQ interativo (accordion)
- ✅ Responsivo em todos os dispositivos

---

## 🎨 Design System

### Cores
```
--bg: #111827               (Fundo principal)
--surface: #0f172a          (Surface)
--text: #e5e7eb             (Texto)
--primary: #7c3aed          (Roxo principal)
--primary-strong: #a855f7   (Roxo claro)
--border: rgba(255,255,255,0.08)
```

### Tipografia
- **Font:** Inter, system-ui
- **Escalas:** Fluidas com `clamp()` para responsividade
- **Pesos:** 500 (regular), 600 (semi-bold), 800 (extra-bold)

### Componentes
- **Botões:** Gradient roxo, shadow, hover effect
- **Cards:** Background gradiente, border roxo, hover elevation
- **Tabelas:** Linhas alternadas com hover
- **Forms:** Input com focus ring roxo
- **FAQ:** Accordion expandível

---

## 📱 Responsividade

### Desktop (1024px+)
- 4 colunas em grids
- Tabela completa
- Layout full

### Tablet (768px - 1023px)
- 2 colunas em grids
- Filtros ajustados
- Navegação adaptada

### Mobile (≤ 767px)
- 1 coluna
- Stack vertical
- Otimizado para toque

---

## 🔧 Tecnologias Utilizadas

- **HTML5:** Estrutura semântica
- **CSS3:** Gradientes, animações, flexbox, grid
- **JavaScript Vanilla:** Interatividade sem dependências
- **Responsivo:** Mobile-first approach
- **Acessibilidade:** ARIA labels, semantic HTML

---

## 📚 Documentação Adicional

- 📄 [MELHORIAS_IMPLEMENTADAS.md](MELHORIAS_IMPLEMENTADAS.md) - Detalhes das melhorias na tela inicial
- 📄 [DOCUMENTACAO_PLANOS.md](DOCUMENTACAO_PLANOS.md) - Documentação completa da página de planos

---

## ✅ Checklist de Funcionalidades

### Landing Page
- ✓ Hero section aprimorada com badge
- ✓ Social proof (15K+ alunos, +150 pontos, 4.9★)
- ✓ Dual CTAs (Começar Grátis + Ver Demo)
- ✓ 6 Destaques principais
- ✓ 6 Recursos com detalhes
- ✓ Timeline visual de 4 passos
- ✓ Depoimentos de alunos
- ✓ Formulário de contato
- ✓ Footer com informações

### Página de Planos
- ✓ Hero específico para planos
- ✓ Filtros de customização (4 tipos)
- ✓ 4 Planos com características
- ✓ Tabela comparativa 5x9
- ✓ 3 Cards de benefícios
- ✓ FAQ com 6 itens
- ✓ Recomendação inteligente
- ✓ CTA final
- ✓ Totalmente responsivo

---

## 🚀 Próximas Etapas Recomendadas

1. **Backend & Autenticação**
   - Sistema de login/registro
   - Banco de dados de usuários
   - Integração com Payment Gateway

2. **Dashboard do Aluno**
   - Página pessoal do usuário
   - Progresso dos estudos
   - Histórico de simulados
   - Análise de redações

3. **Funcionalidades Avançadas**
   - Tutor IA interativo (chatbot)
   - Gerador de cronogramas
   - Banco de questões com filtros
   - Sistema de simulados

4. **Marketing & Analytics**
   - Google Analytics
   - Pixel do Facebook
   - Email marketing
   - Testes A/B

5. **Mobile & PWA**
   - Aplicativo web progressivo
   - Modo offline
   - Push notifications

---

## 👥 Contribuindo

Sinta-se livre para:
- Reportar bugs
- Sugerir melhorias
- Criar novas páginas
- Otimizar performance

---

## 📄 Licença

Projeto em desenvolvimento - 2026

---

## 📞 Contato

Para dúvidas ou sugestões sobre a plataforma AprovaIA:
- 📧 Email: contato@aprovaia.com
- 🔗 Website: www.aprovaia.com
- 💬 Comunidade: Discord do AprovaIA

---

**Última atualização:** 12 de Agosto de 2026  
**Versão:** 2.0  
**Status:** ✅ Landing Page + Página de Planos Implementadas