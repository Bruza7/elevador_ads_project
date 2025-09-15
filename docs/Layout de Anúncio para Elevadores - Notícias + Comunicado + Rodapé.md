# Layout de Anúncio para Elevadores - Notícias + Comunicado + Rodapé

## Visão Geral
Este projeto foi desenvolvido para criar um layout completo de sinalização digital para elevadores que exibe simultaneamente um feed de notícias dinâmico de múltiplas fontes, comunicados do condomínio e um rodapé informativo com hora, previsão do tempo e data. O design foi baseado nos exemplos reais fornecidos pelo usuário, replicando fielmente a estrutura e funcionalidade observada.

## Características do Projeto

### 📰 Feed de Notícias Dinâmico (Painel Superior - 45%)
- **Múltiplas Fontes**: ESPN, Forbes, Record, Condo Academy
- **Conteúdo Variado**: Esportes, economia, negócios, educação
- **Design Responsivo**: Cada fonte com identidade visual própria
- **Transições Suaves**: Animações entre diferentes notícias
- **Auto-slide**: Alternância automática entre fontes a cada 10 segundos

### 📋 Comunicados do Condomínio (Painel Central - 45%)
- **Dois Formatos**: Comunicado visual (ícone + texto) e comunicado completo
- **Alta Legibilidade**: Fundo branco com contraste otimizado
- **Estrutura Profissional**: Cabeçalhos coloridos, saudações, assinaturas
- **Conteúdo Variado**: Avisos, manutenções, assembleias, normas
- **Alternância Inteligente**: Comunicados mudam conforme as notícias

### ⏰ Rodapé Informativo (Painel Inferior - 10%)
- **Relógio em Tempo Real**: Hora atual atualizada a cada segundo
- **Previsão do Tempo**: Temperatura atual, mínima e previsão para amanhã
- **Data Atual**: Data formatada em padrão brasileiro
- **Ícones Intuitivos**: Símbolos para relógio, clima e calendário
- **Design Elegante**: Gradiente escuro com boa legibilidade

## Arquivos do Projeto

### Principais
- `index_noticias_comunicado_rodape.html` - Estrutura HTML principal
- `styles_noticias_comunicado_rodape.css` - Estilos CSS completos
- `script_noticias_comunicado_rodape.js` - JavaScript com funcionalidades dinâmicas
- `layout_noticias_comunicado_rodape_v1.png` - Mockup visual ESPN/Esportes
- `layout_noticias_comunicado_rodape_v2.png` - Mockup visual Forbes/Negócios

### Documentação
- `README_noticias_comunicado_rodape.md` - Este arquivo
- `todo.md` - Lista de tarefas do projeto

## Como Usar

### Visualização Local
1. Abra o arquivo `index_noticias_comunicado_rodape.html` em um navegador web
2. Observe o feed de notícias na parte superior com diferentes fontes
3. Leia o comunicado na parte central com fundo branco
4. Acompanhe as informações em tempo real no rodapé
5. Use os botões ESPN, Forbes, Record, Condo para alternar manualmente
6. Aguarde 10 segundos para ver a troca automática

### Personalização

#### Feed de Notícias (Painel Superior)
1. **Conteúdo**: Edite o array `newsData` em `script_noticias_comunicado_rodape.js`
2. **Fontes**: Adicione novos objetos com source, title, description, etc.
3. **Cores**: Modifique os gradientes CSS nas classes `#news1`, `#news2`, etc.
4. **Logos**: Substitua as URLs das imagens dos logos das fontes
5. **Timing**: Ajuste o intervalo em `startAutoSlide()`

#### Comunicados (Painel Central)
1. **Conteúdo**: Edite o array `noticesData` no JavaScript
2. **Tipos**: Suporte para formato "icon" (visual) e "full" (completo)
3. **Cores**: Modifique as classes `.notice-header` e `.notice-header.green`
4. **Ícones**: Personalize o SVG da bicicleta ou adicione novos ícones

#### Rodapé Informativo
1. **Relógio**: Função `startRealTimeClock()` atualiza automaticamente
2. **Clima**: Função `updateWeatherData()` simula dados meteorológicos
3. **Ícones**: SVGs personalizáveis para relógio, clima e calendário
4. **Cores**: Gradiente configurável na classe `.footer-panel`

## Especificações Técnicas

### Dimensões e Layout
- **Formato**: Vertical (9:16) otimizado para telas de elevador
- **Divisão**: 45% notícias / 45% comunicados / 10% rodapé
- **Resolução Recomendada**: 1080x1920px
- **Responsivo**: Adaptável para diferentes tamanhos

### Performance
- **Auto-slide**: Troca a cada 10 segundos
- **Relógio**: Atualização a cada segundo
- **Clima**: Simulação a cada 30 segundos
- **Animações**: CSS3 com hardware acceleration
- **Compatibilidade**: Chrome 80+, Firefox 75+, Safari 13+

## Funcionalidades Avançadas

### Sistema de Notícias
- **Múltiplas Fontes**: ESPN (esportes), Forbes (negócios), Record (TV), Condo Academy (educação)
- **Identidade Visual**: Cada fonte com cores e layout únicos
- **Conteúdo Dinâmico**: Simulação de atualizações em tempo real
- **Transições Suaves**: Animações CSS3 otimizadas

### Sistema de Comunicados
- **Formato Flexível**: Suporte a comunicados visuais e textuais
- **Alternância Inteligente**: Comunicados mudam conforme contexto
- **Design Profissional**: Cabeçalhos coloridos e estrutura organizada
- **Legibilidade Otimizada**: Contraste e tipografia adequados

### Rodapé em Tempo Real
- **Relógio Dinâmico**: Hora atual sempre atualizada
- **Dados Meteorológicos**: Temperatura atual, mínima e previsão
- **Data Atual**: Formatação brasileira automática
- **Ícones SVG**: Vetoriais e responsivos

### Interatividade
- **Controles Manuais**: Botões para alternar entre fontes
- **Pausa Inteligente**: Auto-slide pausa durante interação
- **Efeitos Visuais**: Hover, ripple, partículas flutuantes
- **Feedback Visual**: Indicador de progresso e notificações

## Vantagens do Layout Completo

### Para o Usuário (Passageiro)
- **Informação Atualizada**: Notícias de fontes confiáveis em tempo real
- **Comunicação Eficaz**: Avisos importantes do condomínio/prédio
- **Praticidade**: Hora, clima e data sempre visíveis
- **Entretenimento**: Conteúdo variado durante a viagem

### Para o Anunciante
- **Múltiplas Oportunidades**: Diferentes tipos de conteúdo
- **Contexto Informativo**: Anúncios em ambiente de comunicação
- **Tempo de Exposição**: Usuário permanece tempo suficiente para absorver informação
- **Segmentação**: Diferentes fontes para diferentes públicos

### Para o Edifício
- **Comunicação Moderna**: Canal digital avançado
- **Informação Útil**: Hora e clima agregam valor
- **Profissionalismo**: Visual moderno e tecnológico
- **Flexibilidade**: Fácil atualização de conteúdo

## Próximos Passos Sugeridos

### Implementação Técnica
1. **Integração com APIs**: Conectar com feeds reais de notícias
2. **Sistema de Gestão**: Painel administrativo para controle
3. **Dados Meteorológicos**: API de clima real
4. **Sincronização**: Sistema de horário automático

### Expansão de Funcionalidades
1. **Mais Fontes**: Adicionar G1, UOL, Folha, etc.
2. **Categorização**: Filtros por tipo de notícia
3. **Personalização**: Configuração por prédio/região
4. **Analytics**: Métricas de visualização e engajamento

### Integração com Sistemas
1. **CMS**: Sistema de gestão de conteúdo
2. **API Externa**: Feeds de notícias reais
3. **Banco de Dados**: Armazenamento de comunicados
4. **Notificações**: Sistema de alertas automáticos

## Dados Simulados Incluídos

### Fontes de Notícias
- **ESPN**: Conmebol Sudamericana, Brasileirão
- **Forbes**: Guaraná do Brasil, expansão internacional
- **Record**: Internacional x Vasco, transmissão
- **Condo Academy**: Educação condominial, networking

### Comunicados
- **Visual**: Proibição de bicicletas nos halls
- **Completo**: Manutenção preventiva de elevadores

### Dados do Rodapé
- **Relógio**: Hora atual em tempo real
- **Clima**: Temperaturas variáveis simuladas
- **Data**: Data atual formatada

## Contato e Suporte
Este projeto representa uma solução completa e inovadora para sinalização digital em elevadores, combinando informação, comunicação e utilidade em um design moderno e funcional. A estrutura modular permite fácil personalização e expansão conforme necessidades específicas.

