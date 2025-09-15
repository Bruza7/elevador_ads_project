# Documento de Conceito de Design - Anúncio para Elevadores (Anúncio + Comunicado)

## 1. Introdução
Este documento detalha o conceito de design para um layout de tela dividida em elevadores, focado na exibição simultânea de um anúncio visualmente impactante na parte superior e um comunicado detalhado na parte inferior. O objetivo é otimizar a comunicação em ambientes de elevador, aproveitando o tempo de permanência do usuário para entregar tanto mensagens promocionais quanto informações essenciais.

## 2. Análise do Layout de Exemplo Fornecido
O novo exemplo fornecido pelo usuário (`image.png`) demonstra uma estrutura clara:
- **Painel Superior**: Dedicado a um anúncio visual, com imagem e texto conciso. A proporção parece ser de aproximadamente 40-50% da altura total da tela.
- **Painel Inferior**: Contém um comunicado mais longo, com texto legível e possivelmente elementos de branding do condomínio ou da administradora. A proporção restante (50-60%) é dedicada a este painel.

Essa abordagem permite que o anúncio capture a atenção rapidamente, enquanto o comunicado oferece informações mais aprofundadas para aqueles que desejam ler.

## 3. Conceito de Design para Anúncio + Comunicado

### 3.1. Estrutura e Proporções
- **Divisão Vertical**: A tela será dividida verticalmente, com o painel superior para o anúncio e o painel inferior para o comunicado.
- **Proporção Sugerida**: 
    - **Anúncio (Superior)**: Aproximadamente 40% da altura da tela. Isso garante espaço suficiente para um visual atraente e uma mensagem clara.
    - **Comunicado (Inferior)**: Aproximadamente 60% da altura da tela. Este espaço maior é crucial para a legibilidade de textos mais longos.

### 3.2. Painel de Anúncios (Superior)
- **Foco Visual**: Prioridade para imagens de alta qualidade e gráficos que chamem a atenção.
- **Mensagem Concisa**: Texto curto e direto, com uma chamada para ação clara ou uma pergunta instigante, como no exemplo do hambúrguer.
- **Cores Vibrantes**: Utilização de cores que contrastem com o fundo e se destaquem, mas que também complementem a identidade visual da marca do anúncio.
- **Tipografia**: Fontes grandes e legíveis, otimizadas para visualização rápida.

### 3.3. Painel de Comunicados (Inferior)
- **Legibilidade**: Foco na clareza do texto. Utilizar fontes sans-serif com bom espaçamento entre linhas e tamanho adequado para leitura em movimento.
- **Fundo Neutro**: Cores de fundo claras (branco, cinza claro) para facilitar a leitura do texto, com um contraste adequado.
- **Estrutura de Conteúdo**: O comunicado pode incluir:
    - Título/Assunto em destaque.
    - Corpo do texto com informações detalhadas.
    - Assinatura ou logo da administradora/condomínio.
    - Informações adicionais (data, horário, contato) em uma barra inferior, se necessário.
- **Rolagem (Opcional)**: Para comunicados muito longos, pode-se considerar uma rolagem suave, mas priorizar a concisão para evitar que o usuário perca informações importantes.

## 4. Elementos Visuais e Estilo
- **Consistência**: Embora os painéis tenham funções diferentes, a paleta de cores e a tipografia devem ter uma coesão geral para manter a identidade visual da empresa de anúncios.
- **Ícones e Gráficos**: Utilizar ícones simples e claros para complementar as mensagens, especialmente no painel de comunicados (ex: ícones de aviso, informação).
- **Bordas e Separação**: Uma linha sutil ou um pequeno espaçamento entre os dois painéis pode ajudar a diferenciá-los sem criar uma barreira visual.

## 5. Considerações de UX/UI
- **Tempo de Leitura**: O design deve considerar o tempo limitado que os usuários passam no elevador. O anúncio deve ser compreendido rapidamente, e o comunicado deve ser escaneável.
- **Acessibilidade**: Garantir contraste suficiente para legibilidade e considerar tamanhos de fonte adequados para diferentes distâncias de visualização.
- **Atualização de Conteúdo**: A estrutura deve permitir a fácil atualização tanto do anúncio quanto do comunicado, idealmente através de um sistema de gerenciamento de conteúdo.

## 6. Próximos Passos
Com base neste conceito, serão criados mockups visuais detalhados, seguidos pelo desenvolvimento da estrutura HTML/CSS e JavaScript para implementar a funcionalidade de tela dividida e a integração de conteúdo dinâmico.

