# ERP Elevador Ads - Sistema de Gerenciamento de Anúncios

## 📋 Visão Geral

O ERP Elevador Ads é um sistema completo de gerenciamento para empresas de anúncios em elevadores, desenvolvido com base nos layouts de exemplo fornecidos. O sistema oferece uma interface moderna e intuitiva para gerenciar campanhas publicitárias, visualizar localizações no mapa e controlar todos os aspectos do negócio.

## 🚀 Funcionalidades Implementadas

### 🏠 Tela Principal
- **Interface Dividida**: Listagem de anúncios à esquerda e mapa interativo à direita
- **Filtros Avançados**: Busca por endereço/região, duração, data de início
- **Cards de Anúncios**: Informações detalhadas incluindo:
  - Tipo de local (elevadores comercial/residencial, ponto de ônibus)
  - Tags identificadoras (digital, impresso, distância)
  - Métricas de performance (visualizações, frequência, número de telas)
  - Preços e duração das campanhas
  - Botões de ação (adicionar ponto, favoritar)

### 🗺️ Visualização em Mapa
- **Mapa Interativo**: Representação visual dos pontos de anúncio com marcadores personalizados
- **Toggle de Visibilidade**: Opção para ocultar/mostrar o mapa lateral
- **Busca Geográfica**: Funcionalidade "pesquisar nessa área"

### 👤 Sistema de Usuário
- **Menu Lateral Dinâmico**: Diferentes opções para usuários logados e não logados
- **Menu Não Logado**:
  - Botões de login e criação de conta
  - Acesso a especificações, guias e central de conhecimento
  - Mídia kit e combos disponíveis
  - Suporte via WhatsApp
- **Menu Logado**:
  - Escolha de locais para anunciar
  - Gerenciamento de anúncios pessoais
  - Biblioteca de mídia e favoritos
  - Configurações de conta
  - Sistema de indicação e recompensas

## 🎨 Design e Interface

### Paleta de Cores
- **Primária**: Vermelho vibrante (#dc2626) - destaque e ações principais
- **Secundárias**: Tons de cinza e azul para elementos neutros
- **Acentos**: Verde para sucesso, vermelho para alertas

### Componentes UI
- **Cards Interativos**: Efeitos hover com elevação e sombras
- **Botões Responsivos**: Estados visuais claros para diferentes ações
- **Layout Responsivo**: Adaptável a diferentes tamanhos de tela
- **Animações Suaves**: Transições fluidas entre estados

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 com Vite
- **Mapas**: Leaflet.js e React-Leaflet (OpenStreetMap)
- **Styling**: Tailwind CSS + CSS customizado
- **Componentes**: shadcn/ui para elementos de interface
- **Ícones**: Lucide React para iconografia consistente
- **Build**: Vite para bundling otimizado

## 📊 Dados e Estrutura

### Dados Mockados
O sistema utiliza dados mockados que simulam:
- 6 diferentes locais de anúncio
- Variados tipos de mídia (digital, impressa)
- Métricas realistas de performance
- Preços diversificados por localização e tipo

### Estrutura de Dados
```javascript
{
  id: number,
  type: string, // \'elevadores comercial\', \'ponto de ônibus\', etc.
  title: string,
  address: string,
  views: string, // \'12,9 mil\', \'401,8 mil\', etc.
  frequency: string, // \'846\', \'Fixa\', etc.
  screens: string,
  price: string, // \'R$ 399,00\'
  duration: string, // \'4 semanas\'
  tags: array, // [\'digital\', \'0 m\']
  coordinates: object // {lat, lng}
}
```

## 🔧 Funcionalidades Técnicas

### Interatividade
- **Estado Reativo**: Gerenciamento de estado com React hooks
- **Sidebar Dinâmico**: Alternância entre menus baseada no status de login
- **Toggle de Mapa**: Controle de visibilidade com animações CSS
- **Filtros Funcionais**: Sistema de busca e filtragem implementado

### Responsividade
- **Layout Flexível**: Adaptação automática para diferentes resoluções
- **Mobile-First**: Design otimizado para dispositivos móveis
- **Breakpoints Inteligentes**: Ajustes específicos para tablet e desktop

## 🌐 Deploy e Acesso

### URL de Produção
**🔗 [https://daysfvvu.manus.space](https://daysfvvu.manus.space)**

### Ambiente de Desenvolvimento
```bash
cd erp-elevador-ads
pnpm run dev --host
```

## 📁 Estrutura do Projeto

```
erp-elevador-ads/
├── public/
├── src/
│   ├── components/
│   │   └── ui/ # Componentes shadcn/ui
│   │   └── MapComponent.jsx # Componente de mapa real
│   ├── App.jsx # Componente principal
│   ├── App.css # Estilos customizados
│   └── main.jsx # Ponto de entrada
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Próximos Passos

Para expandir o sistema, considere implementar:

1. **Backend Integration**: Conexão com APIs reais para dados dinâmicos
2. **Autenticação**: Sistema completo de login e registro
3. **Dashboard Analytics**: Métricas detalhadas e relatórios
4. **Mapa Real**: Integração com Google Maps ou Mapbox
5. **Sistema de Pagamento**: Processamento de campanhas publicitárias
6. **Notificações**: Sistema de alertas e comunicações
7. **Multi-tenancy**: Suporte para múltiplas empresas

## 📞 Suporte

O sistema inclui integração com WhatsApp para suporte ao cliente, mantendo a experiência de atendimento próxima ao usuário.

---

**Desenvolvido com base nos layouts de exemplo fornecidos, este ERP oferece uma base sólida para o gerenciamento completo de campanhas publicitárias em elevadores.**

