// Funzioni comuni per i quiz

let risposteUtente = {};
let numeroCorrette = 0;

function initQuiz(quizData) {
    generaQuiz(quizData);
    aggiornaStats(quizData);
    document.getElementById('totalDomande').textContent = quizData.length;
}

function generaQuiz(quizData) {
    const container = document.getElementById('quizContainer');
    container.innerHTML = '';
    
    quizData.forEach((q) => {
        const div = document.createElement('div');
        div.className = 'quiz-question';
        
        const badgeClass = `difficolta-${q.difficolta}`;
        
        let html = `
            <div class="quiz-numero">Domanda ${q.numero}</div>
            <span class="difficolta-badge ${badgeClass}">${q.difficolta.toUpperCase()}</span>
            <div class="quiz-testo">${q.domanda}</div>
            <div id="risposte-${q.numero}">
        `;
        
        q.risposte.forEach((r, idx) => {
            const id = `risposta-${q.numero}-${idx}`;
            html += `
                <div class="risposta-option">
                    <label>
                        <input type="radio" name="domanda-${q.numero}" value="${idx}" id="${id}" 
                               ${risposteUtente[q.numero] === idx ? 'checked' : ''}>
                        <span>${r.testo}</span>
                    </label>
                </div>
            `;
        });
        
        html += `</div>
            <button class="bottone-invia" onclick="verificaRisposta(${q.numero}, quizData)">Verifica Risposta</button>
            <div class="feedback" id="feedback-${q.numero}"></div>
        `;
        
        div.innerHTML = html;
        container.appendChild(div);
        
        if (risposteUtente[q.numero] !== undefined) {
            mostraFeedback(q.numero, quizData);
        }
    });
}

function verificaRisposta(numeroQ, quizData) {
    const selectedRadio = document.querySelector(`input[name="domanda-${numeroQ}"]:checked`);
    
    if (!selectedRadio) {
        alert('Seleziona una risposta prima di verificare');
        return;
    }
    
    const idxRisposta = parseInt(selectedRadio.value);
    risposteUtente[numeroQ] = idxRisposta;
    
    mostraFeedback(numeroQ, quizData);
    aggiornaStats(quizData);
}

function mostraFeedback(numeroQ, quizData) {
    const q = quizData.find(x => x.numero === numeroQ);
    const r = q.risposte[risposteUtente[numeroQ]];
    const feedbackDiv = document.getElementById(`feedback-${numeroQ}`);
    
    feedbackDiv.style.display = 'block';
    feedbackDiv.className = `feedback ${r.corretto ? 'corretto' : 'sbagliato'}`;
    
    const titolo = r.corretto ? '✅ Corretto!' : '❌ Sbagliato!';
    feedbackDiv.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 8px;">${titolo}</div>
        <div style="font-size: 14px; line-height: 1.6;">${r.spiegazione}</div>
    `;
    
    document.querySelectorAll(`input[name="domanda-${numeroQ}"]`).forEach(rb => {
        rb.disabled = true;
    });
    
    const btn = document.querySelector(`button[onclick="verificaRisposta(${numeroQ}, quizData)"]`);
    if (btn) btn.style.display = 'none';
}

function aggiornaStats(quizData) {
    numeroCorrette = 0;
    for (const [num, idx] of Object.entries(risposteUtente)) {
        const q = quizData.find(x => x.numero === parseInt(num));
        if (q && q.risposte[idx].corretto) {
            numeroCorrette++;
        }
    }
    
    const percentuale = quizData.length > 0 ? Math.round((numeroCorrette / quizData.length) * 100) : 0;
    
    document.getElementById('corretteCount').textContent = numeroCorrette;
    document.getElementById('percentuale').textContent = percentuale + '%';
    
    const progressBar = document.getElementById('progressBar');
    if (progressBar) progressBar.style.width = percentuale + '%';
    
    if (Object.keys(risposteUtente).length === quizData.length) {
        mostraResume(quizData);
    }
}

function mostraResume(quizData) {
    const percentage = Math.round((numeroCorrette / quizData.length) * 100);
    let messaggio = '';
    
    if (percentage === 100) {
        messaggio = `🎉 Perfetto! Hai totalizzato ${numeroCorrette}/${quizData.length}. Sei pronto per l'esame!`;
    } else if (percentage >= 80) {
        messaggio = `🌟 Ottimo lavoro! ${numeroCorrette}/${quizData.length} (${percentage}%). Continua così!`;
    } else if (percentage >= 60) {
        messaggio = `👍 Buon inizio! ${numeroCorrette}/${quizData.length} (${percentage}%). Studia i concetti meno chiari.`;
    } else {
        messaggio = `📚 Hai ${numeroCorrette}/${quizData.length} (${percentage}%). Rivedi i concetti fondamentali.`;
    }
    
    document.getElementById('resumeText').textContent = messaggio;
    document.getElementById('resumeSection').style.display = 'block';
}
