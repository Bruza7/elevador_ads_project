# Layout de Anúncio para Elevadores - Anúncio + Comunicado

## Visão Geral
Este projeto foi desenvolvido para criar um layout de tela dividida para elevadores que exibe simultaneamente um anúncio visualmente impactante na parte superior e um comunicado detalhado na parte inferior. O design segue o padrão do exemplo fornecido pelo usuário, otimizando a comunicação em ambientes de elevador.

## Características do Projeto

### 🎨 Design de Tela Dividida
- **Painel Superior (40%)**: Área dedicada aos anúncios com cores vibrantes e design impactante
- **Painel Inferior (60%)**: Área principal para comunicados com fundo claro e alta legibilidade
- **Divisão Clara**: Separação visual harmoniosa entre anúncio e comunicado
- **Hierarquia Visual**: Anúncio chama atenção, comunicado informa detalhadamente

### 🚀 Funcionalidades de Anúncios (Painel Superior)
- **Duas Versões**: ElevaMídia (hambúrguer) e ElevaPubli (smartphone)
- **Design Impactante**: Cores vibrantes (laranja-vermelho e azul-roxo)
- **Mensagens Diretas**: Textos concisos e chamadas para ação
- **Transições Suaves**: Animações entre diferentes anúncios
- **Auto-slide**: Alternância automática entre versões

### 📋 Funcionalidades de Comunicados (Painel Inferior)
- **Layout Profissional**: Cabeçalho colorido com título destacado
- **Alta Legibilidade**: Fundo branco com texto preto bem contrastado
- **Estrutura Organizada**: Saudação, corpo do texto, assinatura e data
- **Conteúdo Variado**: Avisos, comunicados, manutenções, assembleias
- **Atualização Dinâmica**: Conteúdo muda automaticamente

### ⚡ Conteúdo Dinâmico
- **Alternância Automática**: Troca entre versões a cada 8 segundos
- **Barra de Progresso**: Indicador visual do tempo restante
- **Efeitos Visuais**: Animações de entrada, partículas e hover
- **Interatividade**: Pausa automática com interação do usuário
- **Simulação Realista**: Atualizações de conteúdo em tempo real

## Arquivos do Projeto

### Principais (Anúncio + Comunicado)
- `index_anuncio_comunicado.html` - Estrutura HTML principal
- `styles_anuncio_comunicado.css` - Estilos CSS para tela dividida
- `script_anuncio_comunicado.js` - JavaScript com funcionalidades dinâmicas
- `layout_anuncio_comunicado_v1.png` - Mockup visual versão 1 (hambúrguer)
- `layout_anuncio_comunicado_v2.png` - Mockup visual versão 2 (smartphone)

### Documentação
- `README_anuncio_comunicado.md` - Este arquivo
- `documento_design_anuncio_comunicado.md` - Conceito de design detalhado
- `todo.md` - Lista de tarefas do projeto

## Como Usar

### Visualização Local
1. Abra o arquivo `index_anuncio_comunicado.html` em um navegador web
2. Observe o anúncio na parte superior com cores vibrantes
3. Leia o comunicado na parte inferior com fundo branco
4. Use os botões "Versão 1" e "Versão 2" para alternar manualmente
5. Aguarde 8 segundos para ver a troca automática

### Personalização

#### Anúncios (Painel Superior)
1. **Conteúdo**: Edite o array `adsData` em `script_anuncio_comunicado.js`
2. **Cores**: Modifique os gradientes CSS nas classes `#ad1` e `#ad2`
3. **Imagens**: Substitua os arquivos PNG pelos seus layouts
4. **Timing**: Ajuste o intervalo em `startAutoSlide()`

#### Comunicados (Painel Inferior)
1. **Conteúdo**: Edite o array `noticesData` no JavaScript
2. **Cores do Cabeçalho**: Modifique as classes `.notice-header` e `.notice-header.green`
3. **Tipografia**: Ajuste tamanhos de fonte no CSS
4. **Layout**: Personalize espaçamentos e estrutura

## Especificações Técnicas

### Dimensões e Layout
- **Formato**: Vertical (9:16) otimizado para telas de elevador
- **Divisão**: 40% anúncios / 60% comunicados
- **Resolução Recomendada**: 1080x1920px
- **Responsivo**: Adaptável para diferentes tamanhos

### Performance
- **Auto-slide**: Troca a cada 8 segundos
- **Animações**: CSS3 com hardware acceleration
- **Memória**: Otimizado para execução contínua
- **Compatibilidade**: Chrome 80+, Firefox 75+, Safari 13+

## Funcionalidades Avançadas

### Sistema de Anúncios
- **Gestão de Estado**: Controle preciso de qual anúncio está ativo
- **Transições Suaves**: Animações CSS3 otimizadas
- **Efeitos Especiais**: Partículas flutuantes e gradientes radiais
- **Interação do Usuário**: Pausa automática durante hover

### Sistema de Comunicados
- **Estrutura Flexível**: Suporte a diferentes tipos de comunicado
- **Atualização Dinâmica**: Simulação de conteúdo em tempo real
- **Layout Responsivo**: Adaptável a textos de diferentes tamanhos
- **Tipografia Otimizada**: Legibilidade em diferentes distâncias

### Integração Futura
- **CMS**: Estrutura preparada para sistema de gestão de conteúdo
- **API**: Fácil integração com sistemas externos
- **Analytics**: Pontos de integração para rastreamento
- **Personalização**: Sistema modular para diferentes clientes

## Vantagens do Layout Anúncio + Comunicado

### Para o Usuário (Passageiro)
- **Informação Útil**: Comunicados importantes do condomínio/prédio
- **Entretenimento**: Anúncios interessantes durante a viagem
- **Organização**: Informações estruturadas e fáceis de ler

### Para o Anunciante
- **Visibilidade Garantida**: Posição superior chama atenção
- **Contexto Informativo**: Anúncio em ambiente de comunicação
- **Tempo de Exposição**: Usuário lê comunicado, vê anúncio

### Para o Edifício
- **Comunicação Eficaz**: Canal direto com moradores/usuários
- **Modernização**: Tecnologia avançada no elevador
- **Receita**: Monetização com anúncios sem prejudicar comunicação

## Próximos Passos Sugeridos

### Implementação Técnica
1. **Sistema de Gestão**: Painel administrativo para controle de conteúdo
2. **Integração com APIs**: Conectar com sistemas de administração predial
3. **Monitoramento**: Dashboard para acompanhar performance
4. **Backup**: Sistema de fallback para quando não há internet

### Expansão de Funcionalidades
1. **Mais Tipos de Comunicado**: Templates para diferentes situações
2. **Agendamento**: Sistema de programação de comunicados
3. **Aprovação**: Workflow para aprovação de conteúdo
4. **Relatórios**: Analytics de visualização e engajamento

## Contato e Suporte
Este projeto representa uma solução completa e inovadora para publicidade em elevadores, combinando comunicação eficaz com oportunidades de marketing direcionadas.

