document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    // Dados de exemplo (podem ser substituídos por uma API real)
    const contentItems = [
        {
            title: "Matrícula",
            content: "Informações sobre como realizar matrículas para o ano letivo de 2025.",
            url: "./matricula.html"
        },
        {
            title: "Calendário Acadêmico",
            content: "Datas importantes e eventos escolares programados para este ano.",
            url: "./cursos.html"
        },
        {
            title: "Atividades Complementares",
            content: "Oferta de cursos e atividades extracurriculares disponíveis para os alunos.",
            url: "./sobre.html"
        }
    ];
    
    // Função de busca
    function performSearch(searchTerm) {
        const results = contentItems.filter(item => {
            return item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   item.content.toLowerCase().includes(searchTerm.toLowerCase());
        });
        
        displayResults(results, searchTerm);
    }
    
    // Exibir resultados
    function displayResults(results, searchTerm) {
        searchResults.innerHTML = '';
        
        if (searchTerm.length === 0) {
            searchResults.style.display = 'none';
            return;
        }
        
        if (results.length === 0) {
            searchResults.innerHTML = `<div class="no-results">Nenhum resultado encontrado para "${searchTerm}"</div>`;
            searchResults.style.display = 'block';
            return;
        }
        
        let html = '';
        results.forEach(result => {
            html += `
                <a href="${result.url}" class="result-item">
                    <div class="result-title">${result.title}</div>
                    <div class="result-snippet">${result.content.substring(0, 100)}...</div>
                </a>
            `;
        });
        
        searchResults.innerHTML = html;
        searchResults.style.display = 'block';
    }
    
    // Event listeners
    searchInput.addEventListener('input', function() {
        performSearch(this.value.trim());
    });
});
