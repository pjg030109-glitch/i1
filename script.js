function generateNames() {
    const input = document.getElementById('keywords').value.trim();
    if (!input) {
        alert('Insira pelo menos uma palavra-chave!');
        return;
    }
    
    const keywords = input.split(',').map(k => k.trim());
    const prefixes = ['Pro', 'Smart', 'Eco', 'Neo', 'Ultra', 'Max', 'Prime', 'Zen', 'Vita', 'Nova'];
    const suffixes = ['Hub', 'Lab', 'Solutions', 'World', 'Net', 'Group', 'Studio', 'Box', 'Link', 'Flow'];
    
    let names = [];
    
    // Gera combinações simples
    for (let i = 0; i < keywords.length; i++) {
        for (let j = 0; j < prefixes.length; j++) {
            names.push(prefixes[j] + keywords[i]);
        }
        for (let k = 0; k < suffixes.length; k++) {
            names.push(keywords[i] + suffixes[k]);
        }
        if (keywords.length > 1) {
            names.push(keywords[i] + keywords[(i+1) % keywords.length]);
        }
    }
    
    // Embaralha e limita a 15 nomes únicos
    names = [...new Set(names)].sort(() => 0.5 - Math.random()).slice(0, 15);
    
    // Exibe resultados
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<h2>Nomes Gerados:</h2>';
    names.forEach(name => {
        resultsDiv.innerHTML += `<p class="name">${name}</p>`;
    });
}
