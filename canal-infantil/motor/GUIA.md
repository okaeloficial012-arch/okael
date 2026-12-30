# Guia dos produtores
Episódio = `episodios/NN-nome.js`, exporta `{titulo, descricao, capa:{texto,t}, musica:{bpm,tom,melodia,baixo}, cenas:[...]}`. Veja `episodios/00-piloto.js`.
Cena: `{quem:'fuba'|'jaja'|'pipa'|'narrador', fala, pausa (s depois da fala), min (duração mínima), sons:[['pop'|'boing'|'plim'|'vup'|'tum', segundo]], desenha(A,t,e)}`.
`e`: `p` 0..1 da cena, `dur`, `boca` (use em quem fala), `falando`, `T` tempo total. A duração segue a voz e a voz PODE TROCAR: anime por `e.p` ou por tempo desde o início, nunca supondo a duração exata. Desenho determinístico (sem Math.random).
API `A` (tela 1080x1920): fundo(nome,t,cor) [campo praia noite quarto rio fazenda liso], personagem(nome,x,yDoChão,escala,{t,boca,emocao,braco,pulo,giro,olharX,olharY,andar,vira}), circulo elipse caixa poli linha estrela confete texto(s,x,y,tam,cor) grupo(x,y,escala,rot,fn), clamp lerp suave quica, c (contexto canvas).
Teste rápido: `cd motor && node render.js ../episodios/NN-nome.js --quadros` gera a folha `videos/NN-nome-quadros.png`: ABRA e olhe. Final: o mesmo comando sem `--quadros`.
## Regras
- 40 a 60 s, público 3 a 6 anos. Gancho visual nos 3 primeiros segundos. História própria com começo, meio e fim claro, piada física e pelo menos 2 perguntas com pausa de 2,5 a 3,5 s para a criança responder.
- Texto na tela: até 3 palavras, dentro de x 80..1000 e y 250..1500 (o app cobre topo, rodapé e lateral direita).
- Rosto dos personagens nunca coberto. Objetos com contorno, reconhecíveis, bem desenhados. Fala curta, português do Brasil correto.
- Se ensina algo (contar, cores), tem de estar certo: conte os objetos desenhados.
- Proibido: perigo imitável, susto, flash, humilhação, marca, música ou personagem de terceiros, pedir like/inscrição/compra, coletar dados.
- No rio, personagem fica em pedra, boia ou margem, não em pé sobre a água.
## Voz
Voz neural Piper `cadu` (pt_BR, dados CC0), com um tom por personagem. Falas de 4 palavras ou mais saem mais claras; evite interjeições soltas. O modelo não vai para o git: baixe `pt_BR-cadu-medium.onnx` e `.onnx.json` de https://huggingface.co/rhasspy/piper-voices (pasta pt/pt_BR) para `motor/vozes/`. Requer `pip install piper-tts` e `npm install`.
## Lições das revisões (vale para todo episódio novo)
- Falas com 4 palavras ou mais, sem interjeição solta nem onomatopeia. Escreva "para", não "pra".
- Fala, texto na tela e ação acontecem no mesmo instante. Nunca deixe a tela sem personagem ou objeto principal. Confete logo depois do fundo, atrás dos rostos.
- A resposta fica escondida durante a pausa da pergunta. Não corte a cena no meio de um movimento.
- Capa: `capa.t` num instante sem texto na cena, com `capa.texto` de 1 a 3 palavras; ou texto da cena e `capa.texto` vazio. Nunca os dois.
- `personagem('fuba')` sempre tem uma laranja na cabeça.
- Duração 45 a 58 s. Rode `python3 conferir.py NOME` (com HF_HUB_OFFLINE=1) até dar OK.
- Preencha `titulo` (até 40 caracteres com emoji) e `descricao` (2 ou 3 frases honestas, mais 3 hashtags) no episódio.
- A vez da criança dura de 2,5 a 3,5 s de verdade, também quando ela canta, bate palma ou imita.
- Nada cai na cabeça de ninguém. Objeto em movimento passa por trás ou ao lado do rosto. Caudas, asas, bicos e braços ficam dentro da tela e não encostam no rosto do vizinho.
- Água, mar, sol e cozinha: sempre com adulto citado na fala ou na descrição, só pés na areia molhada, ninguém nadando.
- O que a fala descreve tem de bater com o desenho (cor, número, quem faz).
- `titulo` só com a primeira palavra e nomes próprios em maiúscula, um emoji no fim, até 40 caracteres. `descricao` termina com as hashtags em outra linha.
- Rode cada render em comando de menos de 2 minutos, no máximo 1 por vez por produtor.
- Surpresa final: não repita no mesmo lote o mesmo bicho ou truque. Se a pauta já deu um final, use esse.
- Quando a fala diz onde alguém está (no alto, atrás, dentro), o desenho mantém essa posição durante a fala toda.
- Quem anda sobre a própria trilha olha para a frente do caminho, nunca de volta para ela.
- Palavras que a voz embola: siri, gaivota, caranguejo, areia, Oba, palito, dragão. Prefira outra palavra ou frase e confira na transcrição.
- Texto grande na tela entre x=80 e x=1000.
- Sol e arco-íris nunca aparecem juntos no mesmo quadro: ficam em lados opostos.
- Ninguém dá a resposta na fala antes da pergunta, nem o objeto aparece duas vezes na cena (na cabeça e na mão, por exemplo).
- Coisas para contar ficam separadas, grandes e sem nada passando na frente. A contagem com a criança leva pelo menos meio segundo por número.
- Rabo do Jajá e bico da Pipa inteiros na tela, também na capa.
- Palavras que a voz também embola: grilo, gotinha no fim da frase, pedra, careta, flor, pé.
- Nada de comida com risco de engasgo para crianças pequenas (pipoca, amendoim, uva inteira, bala, pirulito, salsicha em rodela), nem como piada.
- A criança tem pelo menos 2,5 s de vez também depois que a fala termina, inclusive em dança e palmas.
- Braço, mão e punho dos personagens inteiros na tela, também nas cenas de abertura.
- Fita, corda e barbante nunca enrolam em pescoço, corpo ou pernas de alguém em pé.
- A placa ou pista citada na fala continua visível enquanto a cena depende dela.
- Vovó Tita (tartaruga adulta) é o adulto da turma; copie o desenho dela do 27 ou do 50.
