# Conceito de Design para o ERP de Gerenciamento de Anúncios em Elevadores

## 1. Visão Geral
O objetivo é criar um ERP moderno, intuitivo e funcional, que permita o gerenciamento eficiente dos anúncios em elevadores, com foco na visualização de dados, usabilidade e integração de mapas. O design será limpo, com uma hierarquia visual clara e elementos interativos que facilitem a navegação e a tomada de decisões.

## 2. Estilo Visual e UI/UX

### Paleta de Cores:
- **Primária**: Laranja vibrante (similar ao das imagens de exemplo) para elementos de destaque e botões de ação.
- **Secundárias**: Tons de azul escuro e cinza para o fundo, texto e elementos de interface neutros, garantindo legibilidade e um visual profissional.
- **Acentos**: Verde para sucesso/confirmação, vermelho para erros/alertas.

### Tipografia:
- **Fontes Sans-serif**: Modernas e legíveis, como `Roboto`, `Open Sans` ou `Inter`, para títulos e corpo de texto.
- **Hierarquia Clara**: Diferentes tamanhos e pesos de fonte para distinguir títulos, subtítulos e conteúdo.

### Ícones:
- **Estilo Linear ou Preenchido**: Ícones claros e consistentes para navegação, ações e representação de dados (ex: ícones de elevador, mapa, usuário, configurações).

### Layout e Componentes:
- **Design Modular**: Utilização de cards e módulos para organizar informações, facilitando a visualização e o gerenciamento.
- **Espaçamento Generoso**: Uso de margens e paddings adequados para evitar sobrecarga visual e melhorar a legibilidade.
- **Elementos Interativos**: Botões, dropdowns, campos de entrada com estados de hover e foco claros.
- **Responsividade**: O layout deve ser adaptável a diferentes tamanhos de tela, desde desktops até tablets, garantindo uma experiência consistente.

## 3. Estrutura das Telas Principais

### 3.1. Tela Principal de Gerenciamento de Anúncios

#### Cabeçalho:
- **Logo**: "aqui ads" em destaque.
- **Navegação Principal**: Filtros de "endereço ou região", "duração", "início", "ordenar", "filtrar".
- **Controles de Visualização**: Toggle para "ocultar mapa lateral", botão "ver em mapa".
- **Ícones de Usuário**: Sino (notificações), avatar (menu de usuário), botão "entrar".

#### Área de Conteúdo:
- **Divisão em Duas Colunas**: 
    - **Coluna Esquerda (Listagem de Anúncios)**: 
        - Cards de anúncios com informações detalhadas (tipo, tags, título, endereço, métricas, preço, botões de ação).
        - Paginação ou carregamento infinito.
    - **Coluna Direita (Mapa Interativo)**: 
        - Mapa com marcadores para cada local de anúncio.
        - Botões de zoom, localização atual e "pesquisar nessa área".
- **Botão "continue"**: Flutuante ou fixo na parte inferior.

### 3.2. Menus de Usuário (Lateral Direita)

#### Menu de Login/Criação de Conta:
- **Seção de Ação Principal**: Botões grandes "login" e "criar conta" com ícones.
- **Lista de Links**: "especificações para criação", "guia de criação", "central de conhecimento", "mídia kit", "combos".
- **Botão de Ajuda**: "ajuda" com ícone de WhatsApp.
- **Link "sair"**.

#### Menu Logado:
- **Seção de Ação Principal**: Botões grandes "escolha onde anunciar" e "meus anúncios" com ícones.
- **Seção de Mídia/Favoritos**: "biblioteca de mídia", "meus favoritos".
- **Seções Expansíveis**: "gerenciamento de conta", "materiais e ajuda".
- **Lista de Links**: "indique e ganhe", "combos".
- **Botão de Ajuda**: "ajuda" com ícone de WhatsApp.
- **Link "sair"**.

## 4. Integração de Mapas
- **Biblioteca**: Será utilizada uma biblioteca de mapas JavaScript (ex: Leaflet.js ou Mapbox GL JS) para renderizar o mapa interativo.
- **Marcadores Personalizados**: Ícones personalizados para os locais de anúncio, com informações ao clicar (pop-ups).
- **Geocodificação**: Simulação de geocodificação para posicionar os anúncios no mapa.

## 5. Considerações Técnicas
- **Frontend**: HTML5, CSS3 (com pré-processador ou framework CSS como Tailwind CSS para agilizar o desenvolvimento), JavaScript (Vanilla JS ou React/Vue.js para componentes).
- **Dados Mockados**: Para o protótipo, todos os dados serão mockados em arquivos JSON ou diretamente no JavaScript.
- **Interatividade**: Implementação de eventos de clique, hover, formulários e transições suaves.

Este conceito de design servirá como guia para a criação dos wireframes e mockups, e posteriormente para o desenvolvimento do frontend do ERP.

