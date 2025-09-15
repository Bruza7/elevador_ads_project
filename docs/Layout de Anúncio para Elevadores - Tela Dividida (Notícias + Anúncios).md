# Layout de Anúncio para Elevadores - Tela Dividida (Notícias + Anúncios)

## Visão Geral
Este projeto foi desenvolvido para criar um layout de tela dividida para elevadores que exibe simultaneamente notícias em tempo real e anúncios internos da empresa. O design combina funcionalidade informativa com publicidade eficaz, mantendo uma estética moderna e profissional.

## Características do Projeto

### 🎨 Design de Tela Dividida
- **Painel Superior (35%)**: Área dedicada às notícias com fundo azul escuro
- **Painel Inferior (65%)**: Área principal para anúncios com cores vibrantes
- **Divisão Clara**: Separação visual harmoniosa entre os dois painéis
- **Hierarquia Visual**: Prioridade para anúncios, mas com notícias visíveis

### 📰 Funcionalidades de Notícias
- **Ticker de Notícias**: Rolagem horizontal com múltiplas categorias
- **Notícia Principal**: Manchete destacada que muda automaticamente
- **Relógio em Tempo Real**: Horário atual sempre visível
- **Categorias Diversas**: Clima, economia, trânsito, esportes, saúde, tecnologia
- **Ícones Visuais**: Representação gráfica para cada categoria

### 🚀 Funcionalidades de Anúncios
- **Duas Versões**: ElevaMídia e ElevaPubli com identidades distintas
- **Transições Suaves**: Animações entre diferentes anúncios
- **Auto-slide**: Alternância automática entre versões
- **Modal de Contato**: Formulário interativo para leads
- **Design Responsivo**: Adaptável a diferentes tamanhos de tela

### ⚡ Conteúdo Dinâmico
- **Atualizações Automáticas**: Notícias se atualizam a cada 15 segundos
- **Simulação em Tempo Real**: Mudanças no clima, bolsa e trânsito
- **Ticker Dinâmico**: Rotação de notícias no painel superior
- **Interatividade**: Pausar/retomar com interação do usuário

## Arquivos do Projeto

### Principais (Tela Dividida)
- `index_tela_dividida.html` - Estrutura HTML principal
- `styles_tela_dividida.css` - Estilos CSS para tela dividida
- `script_tela_dividida.js` - JavaScript com funcionalidades dinâmicas
- `layout_tela_dividida_v1.png` - Mockup visual versão 1
- `layout_tela_dividida_v2.png` - Mockup visual versão 2

### Documentação
- `README_tela_dividida.md` - Este arquivo
- `documento_design_tela_dividida.md` - Conceito de design revisado
- `todo.md` - Lista de tarefas atualizada

### Projeto Original (Referência)
- `index.html` - Layout original (anúncio único)
- `styles.css` - Estilos do layout original
- `script.js` - JavaScript do layout original

## Como Usar

### Visualização Local
1. Abra o arquivo `index_tela_dividida.html` em um navegador web
2. Observe o painel superior com notícias em tempo real
3. Veja os anúncios no painel inferior com transições automáticas
4. Use os botões "Anúncio 1" e "Anúncio 2" para alternar manualmente
5. Clique em "Saiba Mais" para testar o formulário de contato

### Personalização

#### Notícias
1. **Conteúdo**: Edite o array `newsData` em `script_tela_dividida.js`
2. **Ticker**: Modifique o array `tickerNews` para diferentes categorias
3. **Velocidade**: Ajuste os intervalos em `startNewsUpdates()`
4. **Estilo**: Personalize cores no CSS da classe `.news-panel`

#### Anúncios
1. **Textos**: Modifique o conteúdo em `index_tela_dividida.html`
2. **Cores**: Edite as variáveis CSS dos gradientes
3. **Imagens**: Substitua os arquivos PNG pelos seus layouts
4. **Timing**: Ajuste o intervalo em `startAutoSlide()`

## Especificações Técnicas

### Dimensões e Layout
- **Formato**: Vertical (9:16) otimizado para telas de elevador
- **Divisão**: 35% notícias / 65% anúncios
- **Resolução Recomendada**: 1080x1920px
- **Responsivo**: Adaptável para diferentes tamanhos

### Performance
- **Atualizações**: Notícias a cada 15s, ticker a cada 30s
- **Animações**: CSS3 com hardware acceleration
- **Memória**: Otimizado para execução contínua
- **Compatibilidade**: Chrome 80+, Firefox 75+, Safari 13+

## Funcionalidades Avançadas

### Sistema de Notícias
- **Categorização Automática**: Ícones e cores por categoria
- **Rotação Inteligente**: Evita repetição excessiva
- **Simulação Realista**: Dados que mudam como notícias reais
- **Ticker Infinito**: Rolagem contínua sem interrupções

### Sistema de Anúncios
- **Gestão de Estado**: Controle preciso de qual anúncio está ativo
- **Transições Suaves**: Animações CSS3 otimizadas
- **Interação do Usuário**: Pausa automática durante interações
- **Modal Responsivo**: Formulário adaptável a diferentes telas

### Integração Futura
- **API de Notícias**: Fácil integração com feeds RSS ou APIs
- **CMS**: Estrutura preparada para sistema de gestão de conteúdo
- **Analytics**: Pontos de integração para rastreamento
- **Personalização**: Sistema modular para diferentes clientes

## Vantagens da Tela Dividida

### Para o Usuário (Passageiro)
- **Informação Útil**: Notícias relevantes durante a viagem
- **Entretenimento**: Conteúdo variado e atualizado
- **Orientação**: Informações de tempo e trânsito

### Para o Anunciante
- **Maior Tempo de Atenção**: Conteúdo informativo mantém interesse
- **Contexto Relevante**: Anúncios em ambiente informativo
- **Diferenciação**: Solução única no mercado de mídia em elevadores

### Para o Edifício
- **Valor Agregado**: Serviço de informação para moradores/usuários
- **Modernização**: Tecnologia avançada no elevador
- **Receita**: Potencial de monetização com anúncios

## Próximos Passos Sugeridos

### Implementação Técnica
1. **Integração com APIs**: Conectar com fontes reais de notícias
2. **Sistema de Gestão**: Painel administrativo para controle de conteúdo
3. **Monitoramento**: Dashboard para acompanhar performance
4. **Backup**: Sistema de fallback para quando não há internet

### Expansão de Funcionalidades
1. **Mais Categorias**: Adicionar esportes, cultura, tecnologia
2. **Localização**: Notícias específicas por região/bairro
3. **Interatividade**: Touch screen para navegação
4. **Personalização**: Conteúdo baseado no horário/perfil do edifício

## Contato e Suporte
Este projeto representa uma solução completa e inovadora para publicidade em elevadores, combinando informação útil com oportunidades de marketing eficazes.

