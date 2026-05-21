const BASE_URL = 'https://api.exemplo.com';

export async function enviarDadosParaServidor(dados) {
    try {
        const resposta = await fetch(`${BASE_URL}/dados`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if (!resposta.ok) throw new Error(`Erro: ${resposta.status}`);
        return await resposta.json();
    } catch (erro) {
        console.error(erro);
        throw erro;
    }
}