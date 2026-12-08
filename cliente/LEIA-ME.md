# Arquivos da Dra. Bárbara Tombol

- `conteudo.md`: tudo o que foi lido do Instagram dela (@drabarbaratombol), do perfil da clínica e do link da bio em 07/12/2026.
- `fotos/instagram/`: 57 originais (posts de foto dela, 8 quadros do vídeo da clínica nova e 4 fotos do Círculo da Ascensão), na maior resolução que o Instagram entrega. O nome é o código do post mais a posição no carrossel. `zsh scripts/fotos.sh` recorta e gera as versões do site em `public/barbara/`.

Para melhorar o site, peça a ela:

- o logotipo (monograma BT dourado e o nome) em vetor: no Instagram ele só existe em 150 px, e o site usa por enquanto um recorte de 248 px da foto do perfil (`cliente/logos/`);
- o logotipo do Círculo da Ascensão em vetor: o site usa um recorte do telão do evento;
- os originais do ensaio de vestido vermelho e fotos da clínica no Tatuapé (recepção, sala, fachada);
- confirmação da lista de tratamentos e dos passos do atendimento, que hoje vêm dos destaques e das avaliações;
- mais casos de antes e depois, **somente** de pacientes que assinaram o TCLE (Resolução CFO 196/2019);
- horários de atendimento.
- o roteiro da mentoria (para quem é, formato, etapas, temas): não há nada público, e a trilha do site hoje só diz que ela existe, cita o Círculo da Ascensão e o tema das palestras;
- antes e depois de perfiloplastia e de rinomodelação (os dois tratamentos sem exemplo) e mais casos de full face (só há um);
- o benefício do grupo VIP: nem a bio nem o convite dizem o que a pessoa ganha ao entrar, e o texto do site é provisório;
- fotos da clínica em boa resolução: as do site são quadros de 720 px do vídeo de 11/07/2026.

Não usadas no site: as 16 fotos do post `Dd6-pFfmA8j` mostram pacientes só depois, sem dizer o tratamento feito (uma é de corpo). Só entram se ela confirmar o tratamento de cada uma e a autorização.

Regra: todo antes e depois novo cuja legenda (ou ela) diga o tratamento feito entra em `TRATAMENTOS` no `src/App.tsx`, no tratamento certo. Com dois ou mais, o tratamento ganha o carrossel.

Créditos das fotos (saíram do rodapé do site): ensaio de @kaco.fotografo; clínica e Círculo da Ascensão, do Instagram dela; antes e depois, da Dra. Bárbara Tombol.
