# Análise de APIs de Mapas para o RedSee Elevator

## Opções Pesquisadas

### 1. Leaflet.js + OpenStreetMap (Recomendado)
**Vantagens:**
- Completamente gratuito e open-source
- Biblioteca leve (42KB)
- Excelente integração com React via react-leaflet
- Suporte a marcadores customizados
- Documentação extensa e comunidade ativa
- Não requer API key
- Funciona offline com tile sets

**Desvantagens:**
- Menos recursos avançados que soluções comerciais
- Estilo de mapa mais básico

### 2. Mapbox
**Vantagens:**
- Interface moderna e customizável
- Boa integração com React
- Recursos avançados de visualização

**Desvantagens:**
- Tier gratuito limitado (50.000 map loads/mês)
- Requer API key
- Pode ter custos após o limite

### 3. Google Maps
**Vantagens:**
- Dados muito precisos
- Recursos avançados

**Desvantagens:**
- Requer API key e billing account
- Custos após tier gratuito
- Mais complexo de implementar

### 4. OpenLayers
**Vantagens:**
- Open-source e gratuito
- Recursos avançados

**Desvantagens:**
- Curva de aprendizado mais íngreme
- Biblioteca mais pesada

## Decisão: React Leaflet + OpenStreetMap

**Justificativa:**
1. **Gratuito**: Sem custos ou limites de uso
2. **Fácil Integração**: react-leaflet oferece componentes React nativos
3. **Flexibilidade**: Suporte a marcadores customizados para os anúncios
4. **Confiabilidade**: Biblioteca madura e amplamente utilizada
5. **Documentação**: Excelente documentação e exemplos

## Implementação Planejada

### Instalação
```bash
npm install react-leaflet leaflet
```

### Componentes Necessários
- `MapContainer`: Container principal do mapa
- `TileLayer`: Camada de tiles do OpenStreetMap
- `Marker`: Marcadores para os locais de anúncio
- `Popup`: Popups com informações dos anúncios

### Funcionalidades
1. Exibir mapa centrado em São Paulo
2. Mostrar marcadores para cada local de anúncio
3. Popups com informações detalhadas ao clicar nos marcadores
4. Controles de zoom e pan
5. Responsividade para diferentes tamanhos de tela

### Dados de Localização
Usar as coordenadas já definidas no mock data:
- Associação do Edifício Major Quedinho: [-23.5505, -46.6333]
- Executive Center - Centro: [-23.5489, -46.6388]
- R Martins Fontes, 150: [-23.5475, -46.6364]
- Edifício Cogeral: [-23.5461, -46.6350]
- Setin downtown São Luís: [-23.5447, -46.6336]
- R Martins Fontes, 150 (segundo): [-23.5433, -46.6322]

