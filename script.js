// JavaScript para funcionalidades do portfólio
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfólio carregado');
    
    // Inicializar funcionalidades (navegação removida)
    initProjectModals();
    initCertificationsModal();
});

// Esconder texto scroll quando começar a rolar
let scrollTextHidden = false;

window.addEventListener('scroll', function() {
    if (!scrollTextHidden) {
        document.body.classList.add('scroll-hidden');
        scrollTextHidden = true;
    }
    
    // Mostrar texto scroll quando voltar ao topo
    if (window.scrollY === 0) {
        document.body.classList.remove('scroll-hidden');
        scrollTextHidden = false;
    }
});

// Navegação removida - apenas design visual da navbar

// Função de easing para animações suaves (mantida para compatibilidade)
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}


// Funções de navegação removidas - apenas design visual




// Modais de projetos
function initProjectModals() {
    // Dados dos projetos
    const projects = {
        artemis: {
            title: "Login and Registration Application",
            description: "Complete interface with navigation and authentication developed in React Native using Expo Snack. Includes login, registration, dashboard, and user profile screens.",
            technologies: ["React Native", "Expo Snack", "JavaScript", "Navigation"],
            features: ["Authentication", "Navigation", "Carousel", "UI/UX"],
            github: "https://github.com/trezentos-it/artemis-app",
            demo: "https://snack.expo.dev/@trezentos-it/artemis"
        },
        grego: {
            title: "User Control System",
            description: "Application in academic development for user control and management using React.",
            technologies: ["React", "JavaScript", "CSS", "HTML"],
            features: ["CRUD", "Permissions", "Dashboard", "Responsive"],
            github: "https://github.com/trezentos-it/grego-system",
            demo: "#"
        },
        website: {
            title: "Professional Website",
            description: "Creation of a professional website for personal use and for testing before launching it online.",
            technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
            features: ["HTML", "CSS", "JavaScript", "Accessibility"],
            github: "https://github.com/trezentos-it/portfolio",
            demo: "https://trezentos-it.github.io/portfolio"
        }
    };
    
    // Função para abrir modal de projeto
    window.openProjectModal = function(projectId) {
        const project = projects[projectId];
        if (!project) return;
        
        const modal = document.getElementById('projectModal');
        const modalContent = document.getElementById('modalContent');
        
        modalContent.innerHTML = `
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            
            <h3>Tecnologias:</h3>
            <div class="tech-tags">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            
            <h3>Características:</h3>
            <div class="feature-tags">
                ${project.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
            </div>
            
            <div class="project-links">
                <a href="${project.github}" target="_blank" class="project-link">
                    <i class="fab fa-github"></i> Ver Código
                </a>
                ${project.demo !== '#' ? `<a href="${project.demo}" target="_blank" class="project-link">
                    <i class="fas fa-external-link-alt"></i> Ver Demo
                </a>` : ''}
            </div>
        `;
        
        modal.style.display = 'block';
    };
    
    // Função para fechar modal de projeto
    window.closeProjectModal = function() {
        document.getElementById('projectModal').style.display = 'none';
    };
}

// Modal de certificações
function initCertificationsModal() {
    window.openCertificationsModal = function() {
        document.getElementById('certificationsModal').style.display = 'block';
    };
    
    window.closeCertificationsModal = function() {
        document.getElementById('certificationsModal').style.display = 'none';
    };
}

// Fechar modais clicando fora
window.addEventListener('click', function(event) {
    const projectModal = document.getElementById('projectModal');
    const certificationsModal = document.getElementById('certificationsModal');
    
    if (event.target === projectModal) {
        projectModal.style.display = 'none';
    }
    
    if (event.target === certificationsModal) {
        certificationsModal.style.display = 'none';
    }
});

// Fechar modais com tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        document.getElementById('projectModal').style.display = 'none';
        document.getElementById('certificationsModal').style.display = 'none';
    }
});
