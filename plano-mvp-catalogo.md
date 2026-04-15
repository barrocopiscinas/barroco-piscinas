# Plano de MVP - Catalogo B2B Barroco Piscinas

## Decisao Recomendada

Construir primeiro um **site-catalogo responsivo**, com foco em condominios, e gerar a partir dele uma versao **PDF resumida** para apoio comercial.

Razoes:

- melhora a experiencia no mobile;
- transmite mais credibilidade;
- e mais facil de atualizar;
- permite medir interesse e conversao;
- escala melhor do que um PDF estatico.

---

## Escopo do MVP

O MVP nao precisa nascer gigante. Ele precisa nascer util.

### Estrutura minima recomendada

1. Home do catalogo B2B
2. Pagina de categorias
3. Secao de diferenciais
4. Secao de processo comercial
5. CTA de contato e orcamento

### Extras importantes ja no MVP

- WhatsApp em destaque;
- QR code para compartilhamento em visitas;
- formulatio ou botao de solicitacao de orcamento;
- prova de presenca regional;
- area pensada para mobile first.

---

## Arquitetura Inicial do Site

### Rota sugerida

- `/condominios`

Ou, se preferirem algo mais generico:

- `/catalogo`

Minha recomendacao:

Comecar com `/condominios`, porque isso deixa o discurso mais direcionado e mais forte para a primeira fase comercial.

### Estrutura da pagina principal

1. Hero com promessa principal
2. Dores do condominio
3. Como a Barroco resolve
4. Categorias de produtos
5. Diferenciais
6. Processo de atendimento
7. CTA final

### Estrutura secundaria

Paginas ou secoes internas para:

- Tratamento continuo
- Correcao emergencial
- Manutencao preventiva
- Acessorios
- Kits por cenario

---

## Conversao e Captura de Interesse

O catalogo deve registrar intencao comercial.

### CTAs principais

- Solicitar orcamento
- Falar com especialista
- Agendar visita tecnica
- Receber sugestao de abastecimento

### Captura minima de lead

Campos sugeridos:

- nome do condominio;
- nome do responsavel;
- cargo;
- telefone;
- bairro ou cidade;
- principal necessidade;
- tamanho ou perfil da piscina.

---

## Instrumentacao Recomendada

Ja nascer com:

- Google Analytics;
- Google Tag Manager;
- eventos de clique em WhatsApp;
- eventos de clique em CTA;
- rastreio por QR code ou link UTM.

Isso permite entender:

- qual secao mais chama atencao;
- qual CTA converte melhor;
- qual vendedor ou campanha gerou acesso;
- se o cliente navega mais por dor ou por categoria.

---

## Estrategia de Uso em Campo

### Durante a visita

- vendedor apresenta o material no celular ou tablet;
- percorre as secoes principais;
- destaca dores e solucoes;
- encerra com CTA claro.

### Depois da visita

- envia o link pelo WhatsApp;
- envia o PDF curto como reforco;
- acompanha o lead com base no interesse demonstrado.

### Ideal

Cada vendedor pode usar links com UTM ou QR especifico para saber de onde veio o acesso.

---

## O que Precisaremos para a Fase de Construcao

### Conteudo

- lista de categorias prioritarias;
- principais produtos por categoria;
- fotos dos produtos;
- imagens institucionais ou de piscinas;
- dados de unidades e contatos;
- eventuais provas sociais.

### Comercial

- definicao do CTA principal;
- mensagem principal por decisor;
- politica de orcamento;
- processo de resposta comercial.

### Tecnico

- stack do site;
- estrutura de hospedagem;
- dominio e subrota;
- modelo de atualizacao futura.

---

## Recomendacao de Stack

Como voces ja pensaram em HTML/CSS e o objetivo e entregar rapido com boa apresentacao, eu sugiro:

### Opcao A - HTML/CSS/JS bem estruturado

Boa quando:

- queremos velocidade maxima;
- o catalogo inicial tem poucas paginas;
- o conteudo nao muda toda semana.

### Opcao B - Next.js

Boa quando:

- queremos crescer o projeto;
- teremos mais secoes e paginas;
- queremos evoluir para um ativo comercial mais robusto.

Minha recomendacao real:

**Se a ideia e transformar isso em ativo comercial vivo, vale mais montar direto em Next.js.**

---

## Fases de Trabalho

## Fase 1 - Estrategia

Entregas:

- posicionamento;
- arquitetura do catalogo;
- copy-base;
- CTAs;
- mapa de conversao.

Status:

- em andamento neste workspace.

## Fase 2 - Conteudo

Entregas:

- textos finais;
- definicao das categorias;
- cards de produtos;
- selecao de imagens;
- estrutura do PDF resumido.

## Fase 3 - Design e Interface

Entregas:

- direcao visual;
- layout mobile e desktop;
- componentes reutilizaveis;
- padrao para secoes e cards.

## Fase 4 - Desenvolvimento

Entregas:

- pagina funcional;
- responsividade;
- CTA;
- integracao de rastreio;
- base para exportacao ou geracao de PDF.

## Fase 5 - Operacao Comercial

Entregas:

- link oficial;
- QR code;
- roteiro de uso em visita;
- metricas iniciais.

---

## Proximo Passo Recomendado

Antes de abrir o editor de interface, fechar quatro definicoes:

1. CTA principal do projeto
2. categorias que entram no MVP
3. lista inicial de produtos em destaque
4. tom exato da abertura comercial

Com isso fechado, da para partir imediatamente para wireframe e implementacao.
