# Rotina diária: 10 vídeos por dia
1. `git pull` na branch `claude/vibrant-galileo-regita`; `bash motor/preparar.sh`. Leia `motor/GUIA.md` e `HISTORICO.md`.
2. **Pauta:** escolha 10 histórias novas. Nenhuma pode repetir tema, piada, estrutura ou objeto central do histórico; varie os tipos no dia (adivinhação, contagem, humor físico, rotina, música, natureza, amizade, ciência simples, sons, calmaria). Nunca troque só a cor ou o objeto de um vídeo anterior.
3. **Produção:** 5 agentes produtores, 2 vídeos cada, seguindo o GUIA. Numeração contínua (`11-...`, `12-...`). Falas de 4 palavras ou mais, sem interjeição solta. Cada um usa a própria subpasta temporária.
4. **Conferência 1:** `motor/conferir.py` em todos, e um agente revisor olha 1 quadro por segundo, lê todas as falas e corrige.
5. **Conferência 2:** outro agente, sem ver o parecer do primeiro, repete tudo.
6. **Só entra na entrega o vídeo aprovado nas duas.** Reprovou: corrija e repita as conferências. Se não der para aprovar no dia, entregue menos vídeos e diga quantos e por quê. Nunca complete a conta com vídeo ruim ou parecido.
7. **Entrega:** mande ao dono os MP4 e capas aprovados com SendUserFile, mais uma tabela com título (até 40 caracteres), descrição curta e "conteúdo para crianças: sim". Diga que ninguém ouviu o áudio, só a transcrição automática.
8. **Registro:** título e descrição em `kit/TITULOS.md`; uma linha por vídeo em `HISTORICO.md` (número, título, tema, tipo, piada, situação). Commit e push só dos roteiros, histórico e motor; os vídeos novos não vão para o git, porque ele estouraria.
9. Nunca publicar em rede nenhuma, nunca postar no Instagram ou TikTok, nunca abrir pull request.
