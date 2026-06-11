// Controle de navegação das abas/paineis laterais
function mudarPainel(tipo) {
    // Remove classe ativa de todos os links da sidebar
    const links = document.querySelectorAll('.menu a');
    links.forEach(link => link.classList.remove('active'));
    
    // Adiciona classe ativa ao elemento clicado (via evento)
    event.target.classList.add('active');

    const painel = document.getElementById('painel-dinamico');

    // Altera o conteúdo baseado na aba selecionada
    if (tipo === 'geral') {
        painel.innerHTML = `
            <h2>O Conceito do Equilíbrio</h2>
            <p>A agricultura moderna não escolhe entre produzir ou preservar. Através de dados, biotecnologia e manejo correto, o agro forte se torna o maior aliado do futuro sustentável.</p>
            <div class="interactive-zone">
                <h3>Simule uma Ação de Manejo:</h3>
                <div class="action-buttons">
                    <button class="btn-dash" onclick="atualizarStatus('reflorestar')">Adicionar Corredor Ecológico</button>
                    <button class="btn-dash" onclick="atualizarStatus('bioinsumo')">Adotar Bioinsumos</button>
                </div>
            </div>
        `;
    } else if (tipo === 'producao') {
        painel.innerHTML = `
            <h2>Foco em Alta Produtividade</h2>
            <p>Garantir a segurança alimentar do planeta exige eficiência. O uso de sementes geneticamente otimizadas, análise de solo via satélite e maquinários automatizados evitam a expansão desnecessária de novas terras territoriais.</p>
        `;
    } else if (tipo === 'ambiente') {
        painel.innerHTML = `
            <h2>Preservação Ativa</h2>
            <p>Áreas de Preservação Permanente (APPs) e Reservas Legais protegem os recursos hídricos, polinizadores naturais e controlam o microclima local, devolvendo estabilidade ambiental para as próprias lavouras.</p>
        `;
    }
}

// Interatividade dos botões de ação (Simulador rápido)
function atualizarStatus(acao) {
    const painel = document.getElementById('painel-dinamico');
    
    if (acao === 'reflorestar') {
        painel.innerHTML = `
            <h2>Corredor Ecológico Adicionado!</h2>
            <p style="color: #00e676; font-weight: bold;">[Sucesso] Conectividade biológica restaurada.</p>
            <p style="margin-top: 15px;">A fauna local agora circula livremente. Isso aumenta a presença de predadores naturais de pragas, diminuindo a necessidade de intervenções químicas na lavoura.</p>
            <button class="btn-dash" style="margin-top: 20px;" onclick="mudarPainel('geral')">Voltar</button>
        `;
    } else if (acao === 'bioinsumo') {
        painel.innerHTML = `
            <h2>Uso de Bioinsumos Implementado!</h2>
            <p style="color: #00e676; font-weight: bold;">[Sucesso] Solo enriquecido com microrganismos vivos.</p>
            <p style="margin-top: 15px;">Ao substituir fertilizantes sintéticos por fixadores naturais de nitrogênio, a saúde do ecossistema subterrâneo melhora e a pegada de carbono despenca.</p>
            <button class="btn-dash" style="margin-top: 20px;" onclick="mudarPainel('geral')">Voltar</button>
        `;
    }
}