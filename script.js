// Scroll suave para seções
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Formulário de Agendamento
const agendamentoForm = document.getElementById('agendamento-form');
const agendamentoMensagem = document.getElementById('agendamento-mensagem');

if (agendamentoForm) {
    agendamentoForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obter dados do formulário
        const nomePet = document.getElementById('nome-pet').value;
        const tipoPet = document.getElementById('tipo-pet').value;
        const servico = document.getElementById('servico').value;
        const data = document.getElementById('data').value;
        const hora = document.getElementById('hora').value;
        const telefone = document.getElementById('telefone').value;

        // Validar data (não pode ser no passado)
        const dataAgendamento = new Date(data);
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        if (dataAgendamento < hoje) {
            mostrarMensagem(agendamentoMensagem, 'A data não pode ser no passado!', 'erro');
            return;
        }

        // Simular envio para servidor
        console.log('Agendamento:', {
            nomePet,
            tipoPet,
            servico,
            data,
            hora,
            telefone
        });

        // Mostrar mensagem de sucesso
        mostrarMensagem(
            agendamentoMensagem,
            `✓ Agendamento confirmado para ${nomePet}!\nEstaremos aguardando você em ${data} às ${hora}.`,
            'sucesso'
        );

        // Limpar formulário
        agendamentoForm.reset();

        // Esconder mensagem após 5 segundos
        setTimeout(() => {
            agendamentoMensagem.style.display = 'none';
        }, 5000);
    });
}

// Formulário de Contato
const contatoForm = document.getElementById('contato-form');
const contatoMensagem = document.getElementById('contato-mensagem');

if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obter dados do formulário
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone-contato').value;
        const assunto = document.getElementById('assunto').value;
        const mensagem = document.getElementById('mensagem').value;

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            mostrarMensagem(contatoMensagem, 'Por favor, insira um email válido!', 'erro');
            return;
        }

        // Simular envio para servidor
        console.log('Contato:', {
            nome,
            email,
            telefone,
            assunto,
            mensagem
        });

        // Mostrar mensagem de sucesso
        mostrarMensagem(
            contatoMensagem,
            `✓ Obrigado, ${nome}!\nSua mensagem foi enviada com sucesso. Responderemos em breve!`,
            'sucesso'
        );

        // Limpar formulário
        contatoForm.reset();

        // Esconder mensagem após 5 segundos
        setTimeout(() => {
            contatoMensagem.style.display = 'none';
        }, 5000);
    });
}

// Função auxiliar para mostrar mensagens
function mostrarMensagem(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.className = `mensagem ${tipo}`;
    elemento.style.display = 'block';
}

// Adicionar efeito de animação ao carregar a página
window.addEventListener('load', function() {
    const elementos = document.querySelectorAll('section');
    elementos.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
    });

    elementos.forEach((el, index) => {
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Animar elementos quando entram na viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease';
        }
    });
}, observerOptions);

document.querySelectorAll('.servico-card, .galeria-item').forEach(el => {
    observer.observe(el);
});

// Adicionar animação CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);