// Todo o conteúdo do site: tudo daqui veio do Instagram e do link da bio dela (cliente/conteudo.md).
// Para trocar um telefone, link, texto ou foto, mude só este arquivo.

export const CONTATO = {
  whatsapp: '5511951946623',
  whatsappExibido: '(11) 95194-6623',
  email: 'drabarbaratombol@gmail.com',
  instagram: ['drabarbaratombol', 'clinicadrabarbaratombol'],
  crosp: '155.203',
  endereco: ['R. Restinga, 113, Tatuapé', 'São Paulo, SP, 03065‑020'],
  bairro: 'Tatuapé, São Paulo',
}

export const zap = (texto: string) => `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`
export const instagram = (perfil: string) => `https://www.instagram.com/${perfil}`

export const LINKS = {
  agendar: zap('Olá! Quero agendar uma avaliação com a Dra. Bárbara.'),
  mentoria: zap('Olá! Quero saber mais sobre a mentoria.'),
  grupoVip: 'https://chat.whatsapp.com/DfVWr7dT9C8JXDQqpVWyDg',
  avaliarGoogle: 'https://g.page/r/CdihP6pxDlvCEAE/review',
  mapa: 'https://maps.app.goo.gl/kTojP9ULXAUkhYFu9',
  waze: `https://waze.com/ul?q=${encodeURIComponent('R. Restinga, 113, Tatuapé, São Paulo')}&navigate=yes`,
  // pela ficha dela no Google o mapa mostra a clínica (nota e avaliações); só com o endereço, o cartão às vezes falha
  mapaEmbutido: `https://www.google.com/maps?q=${encodeURIComponent('Dra. Bárbara Tombol - Harmonização Facial e Estética em São Paulo, R. Restinga, 113 - Tatuapé, São Paulo - SP, 03065-020')}&z=16&output=embed`,
}

// tratamento de cada antes e depois, como está na legenda do post
export const CASOS = ['Contorno facial e preenchimento labial', 'Contorno facial e preenchimento labial', 'Full face', 'Harmonização facial']

// os exemplos de cada tratamento: antes e depois (par) ou só o depois, sempre publicados por ela
export type Exemplo = { foto: string; par?: boolean; alt: string }
const caso = (n: number, t: string): Exemplo => ({ foto: `caso-${n}`, par: true, alt: `Paciente antes, à esquerda, e depois, à direita: ${t}` })

// Sempre que aparecer um antes e depois novo cuja legenda (ou a cliente) diga o tratamento feito com ela, ele entra aqui, no tratamento certo.
// Foto sem o tratamento confirmado não entra.
// Com dois ou mais exemplos, o tratamento ganha um carrossel que gira sozinho; sem nenhum, mostra a sala de procedimentos.
export const TRATAMENTOS: { nome: string; exemplos: Exemplo[]; frase?: string }[] = [
  {
    nome: 'Contorno facial',
    exemplos: [caso(1, 'contorno facial'), caso(2, 'contorno facial')],
    frase: 'Seu rosto merece um contorno que valorize o que você já tem.',
  },
  { nome: 'Preenchimento labial', exemplos: [caso(1, 'preenchimento labial'), caso(2, 'preenchimento labial')], frase: 'Respeito ao que já era lindíssimo.' },
  { nome: 'Perfiloplastia', exemplos: [] },
  { nome: 'Rinomodelação', exemplos: [] },
  { nome: 'Full face', exemplos: [caso(3, 'full face')], frase: 'Tudo com leveza, sem perder a essência.' },
]

// momento, uma linha (das avaliações do Google logo abaixo) e a foto do lugar da clínica onde acontece
export const PASSOS = [
  ['Um dia antes', 'Você escolhe no cardápio o que quer comer na clínica.', 'nicho', 'Nicho em arco da recepção, com uma oliveira e uma bandeja de doces'],
  ['Ao chegar', 'Seu pedido à espera e um pré-atendimento com aromaterapia.', 'balcao', 'Recepção da clínica: balcão de pedra e o monograma BT dourado na parede'],
  ['Na avaliação', 'Ela explica cada etapa e decide com você o que faz sentido.', 'sala', 'Sala de avaliação, com mesa oval e poltronas'],
  ['No procedimento', 'Aplicação rápida e delicada: “mãos de fada”, dizem as pacientes.', 'cadeira', 'Sala de procedimentos, com a cadeira de atendimento e armários de madeira clara'],
  ['Depois', 'A equipe acompanha você até o pós.', 'espera', 'Sala de espera, com sofá branco e prateleiras iluminadas'],
]

// avaliações do Google publicadas por ela em 02/09/2026, com o texto como está lá (cliente/fotos/instagram/DcyzbpPFSeq-*);
// a foto de cada pessoa é a do perfil dela no Google, recortada do mesmo print (public/barbara/avaliacao-N.webp, na mesma ordem)
export const AVALIACOES = [
  ['Bruna Araujo', 'Eu já fui em muitas clínicas no Brasil e no mundo, mas o atendimento que tive nessa clínica foi EXEMPLAR, desde o atendimento no wpp até a realização da consulta, é um cuidado INEXPLICÁVEL.. eu não vou dar spoiler, marca seu procedimento e desfrute dessa experiência ✨'],
  ['Mercia Regina Simião', 'Hoje tive a certeza que procedimentos estéticos com profissionais preparados fazem toda a diferença! A minha experiência foi transformadora! Me olhei no espelho e pensei agora sim! Me sinto outra mulher, mais bonita e empoderada. Não existe mulher feia, existem mulheres que não conhecem a Dra. Bárbara!'],
  ['Rhayane Marques', 'Mais uma vez saio do consultório completamente encantada com o resultado e com o carinho da Dra. Bárbara! 💖 Fiz meu preenchimento labial pela segunda vez e só posso dizer que foi perfeição em cada detalhe. Ela tem uma delicadeza e sensibilidade únicas, entende exatamente o que a gente quer e transforma o procedimento em uma verdadeira experiência de autocuidado e amor-próprio.'],
  ['Bárbara Gabriela', 'Recomendo, milhares de vezes! que atendimento maravilhoso, todo cuidado e atenção em cada detalhe, desde o primeiro momento que cheguei no consultório, estou encantada. Me surpreendi com a aplicação da anestesia, ela tem mãos de fada, foi super rápido e tranquilo. E o resultado impecável, a Dra Bárbara é simplesmente maravilhosa! Superou todas as minhas expectativas.'],
  ['Tamires Lucas de Oliveira', 'Excelente profissional! Atende com muita naturalidade, clareza e cuidado, explicando cada etapa e apresentando os produtos de forma transparente A avaliação é totalmente personalizada, feita de acordo com a real necessidade do paciente. A recepção é simplesmente impecável, com um menu diferenciado e uma experiência que não encontrei em nenhum outro lugar.'],
  ['Jennifer Azevedo', 'Uma experiência incrível!! Desde o primeiro atendimento já tive a certeza que era com a Dra Bárbara que eu gostaria de realizar os procedimentos estéticos, já acompanho o trabalho incrível que ela faz já faz um bom tempo, Eu Fiz o preenchimento Labial e amei o resultado e depois voltei para realizar o contorno facial, minha auto estima aumentou mais ainda.'],
  ['Giovana Lima', 'Minha experiência com a Dra foi simplesmente maravilhosa! Desde a primeira consulta me senti extremamente acolhida, ouvida e segura. Ela é uma profissional impecável, muito atenciosa, cuidadosa e claramente apaixonada pelo que faz. Realizei alguns procedimentos e fiquei encantada com os resultados tudo feito com muito zelo, naturalidade e excelência.'],
  ['Tay Gobbis', 'Desde o atendimento no WhatsApp como presencialmente foi tudo perfeito ! A Dra tem mãos de fada e conseguiu deixar minha boca da forma que eu queria e que mais se adequaria ao meu caso, mesmo sendo a primeira vez não senti nenhum desconforto, indico de olhos fechados e mal posso esperar para fazer outros procedimentos 💗💗'],
  ['Luanna Haka', 'Dr. Bárbara é uma excelente profissional ela explica passo a passo sobre os procedimentos, te explica oque combina mais com você, além de tudo tem mãos de fada, super delicada na hora da aplicação e confio de olhos fechados já faço procedimentos com ela desde de 2023 e até hoje nunca achei uma profissional à altura'],
  ['espaco audreydelbello', 'Fui muito bem atendida na clínica da Dra. Bárbara. Desde a recepção até o atendimento, tudo foi feito com muito profissionalismo e atenção. A Dra. Bárbara explica cada procedimento de forma clara, tira todas as dúvidas e transmite muita segurança. Além disso, é extremamente cuidadosa e atenciosa durante todo o processo. Me senti acolhida e confiante. Recomendo!'],
  ['Bruna Vitoria', 'nunca vi um atendimento e uma experiência tão boa quanto o da Dr Bárbara! o cardápio disponibilizado antes do atendimento é o diferencial de muitas clínicas. fui super bem recebida e sem contar que a Dr é uma excelente profissional, tirou todas as dúvidas e me fez confiar de olhos fechados no que ela iria fazer em mim. não tem como trocar de clínica agora!!! perfeita 💗💗💗'],
  ['Pamela Santana', 'Clínica impecável! Ambiente lindo, organizado e extremamente acolhedor. Fui muito bem recebida desde o primeiro atendimento, e todas as profissionais são super atenciosas, cuidadosas e passam muita segurança. A experiência foi excelente do início ao fim. Recomendo de olhos fechados!'],
  ['Jessica Rodrigues Martins', 'O atendimento da clínica foi excepcional. Um dia antes já nos fornecem um cardápio para saber o que gostaríamos de comer no momento do atendimento e quando cheguei lá, já tinha os meus itens escolhidos só me aguardando. Depois disso, fui levada para um pré atendimento com aromaterapia. O ambiente é extremamente agradável e confortável. Não tem cara de clínica!'],
  ['Kethellyn Garcia', 'Atendimento excelente e trabalho impecável. A Bárbara é perfeita e conta com o apoio das meninas que são incríveis também. Muito atenciosas desde a recepção até o pós de todos os procedimentos. Todas as mulheres merecem esse momento de autocuidado. 💗'],
  ['Laura Moraes', 'Iniciei meus procedimentos com a Dra. Bárbara em 2024 e desde então não faço nenhum procedimento que envolva o meu rosto em outra profissional (somente as alunas dela rs). Além do trabalho dela ser muito bem feito, ela é muito simpática, passa confiança, explica muito bem sobre cada procedimento e escolhe junto com a gente o que é melhor no nosso caso.'],
]

// só o que é público: o roteiro da mentoria ela ainda não publicou (cliente/conteudo.md, seção Mentoria)
export const MENTORIA = [
  ['Mentoria individual e em grupo', 'Para quem trabalha com harmonização facial. Datas e vagas pelo WhatsApp.'],
  ['Círculo da Ascensão', 'O encontro que ela criou para profissionais da estética. A primeira edição foi em agosto de 2026; a próxima vem em breve.'],
  ['Encantamento do paciente', 'O tema das palestras dela: criar conexões e experiências memoráveis.'],
]

export const SECOES = [['Antes e depois', 'resultados'], ['Tratamentos', 'tratamentos'], ['Atendimento', 'atendimento'], ['Avaliações', 'avaliacoes'], ['Mentoria', 'mentoria'], ['Contato', 'contato']]

// os links da bio dela que não estão no menu, repetidos no rodapé
export const ATALHOS = [
  ['Agendamentos e mentoria', LINKS.agendar],
  ['Grupo VIP', LINKS.grupoVip],
  ['Avaliar no Google', LINKS.avaliarGoogle],
  ['Como chegar', LINKS.mapa],
]
