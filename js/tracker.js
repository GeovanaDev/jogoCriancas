/**
 * tracker.js — Sistema de Rastreamento de Desempenho
 * Mundo do Aprender
 *
 * Armazena acertos/erros por matéria no localStorage para
 * alimentar o painel de análise de desempenho.
 */

const STORAGE_KEY = 'mundoAprender_scores';

function getScores() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        try { return JSON.parse(data); } catch (e) {}
    }
    return {
        matematica: { correct: 0, wrong: 0, history: [] },
        portugues:  { correct: 0, wrong: 0, history: [] },
        ingles:     { correct: 0, wrong: 0, history: [] }
    };
}

function saveScores(scores) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

function detectSubject() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('matematica')) return 'matematica';
    if (path.includes('portugues'))  return 'portugues';
    if (path.includes('ingles'))     return 'ingles';
    return null;
}

function trackCorrect() {
    const subject = detectSubject();
    if (!subject) return;
    const scores = getScores();
    scores[subject].correct++;
    scores[subject].history.push({ type: 'correct', time: Date.now() });
    // Mantém histórico com máximo de 100 entradas por matéria
    if (scores[subject].history.length > 100) {
        scores[subject].history = scores[subject].history.slice(-100);
    }
    saveScores(scores);
}

function trackWrong() {
    const subject = detectSubject();
    if (!subject) return;
    const scores = getScores();
    scores[subject].wrong++;
    scores[subject].history.push({ type: 'wrong', time: Date.now() });
    if (scores[subject].history.length > 100) {
        scores[subject].history = scores[subject].history.slice(-100);
    }
    saveScores(scores);
}

function resetScores() {
    localStorage.removeItem(STORAGE_KEY);
}

// Expõe globalmente
window.MundoTracker = { getScores, trackCorrect, trackWrong, resetScores, detectSubject };
