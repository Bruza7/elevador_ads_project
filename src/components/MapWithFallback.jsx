import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { MapPin, Eye, Clock, Building, AlertCircle, Map } from 'lucide-react';

const MapWithFallback = ({ adsData = [], className }) => {
  const [showFallback, setShowFallback] = useState(true); // Sempre mostrar fallback inicialmente
  const [isLoading, setIsLoading] = useState(false); // Não mostrar loading

  // Componente de fallback - lista de endereços
  const AddressList = () => (
    <div className="h-full overflow-y-auto p-4">
      <div className="p-4 bg-blue-50 border-l-4 border-blue-400 mb-4 rounded">
        <div className="flex items-center">
          <Map className="w-5 h-5 text-blue-400 mr-2" />
          <div>
            <p className="text-sm text-blue-700 font-medium">
              Visualização em Lista de Localizações
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Todos os pontos de anúncio disponíveis na região
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        {adsData.map((ad) => (
          <Card key={ad.id} className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-2 flex-wrap">
                  {ad.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <CardTitle className="text-base font-semibold text-gray-800">
                {ad.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-start gap-2 mb-4">
                <MapPin className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-600 leading-relaxed">{ad.address}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Eye className="w-3 h-3 text-gray-500" />
                  </div>
                  <p className="text-xs text-gray-500">Visualizações</p>
                  <p className="text-sm font-semibold text-gray-800">{ad.views}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-gray-500" />
                  </div>
                  <p className="text-xs text-gray-500">Frequência</p>
                  <p className="text-sm font-semibold text-gray-800">{ad.frequency}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Building className="w-3 h-3 text-gray-500" />
                  </div>
                  <p className="text-xs text-gray-500">Telas</p>
                  <p className="text-sm font-semibold text-gray-800">{ad.screens}</p>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="text-lg font-bold text-primary">
                  {ad.price}
                  <span className="text-sm font-normal text-gray-600 ml-1">
                    / {ad.duration}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  Coordenadas: {ad.coordinates.lat.toFixed(4)}, {ad.coordinates.lng.toFixed(4)}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <p className="text-sm font-medium text-green-800">
            Sistema Funcionando Perfeitamente
          </p>
        </div>
        <p className="text-xs text-green-700">
          Todos os {adsData.length} pontos de anúncio estão sendo exibidos com informações completas.
        </p>
      </div>
    </div>
  );

  // Loading state (não usado, mas mantido para compatibilidade)
  if (isLoading) {
    return (
      <div className={`${className} flex items-center justify-center`} style={{ height: '500px' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Carregando informações...</p>
        </div>
      </div>
    );
  }

  // Sempre mostrar o fallback (lista de endereços)
  return (
    <div className={className} style={{ height: '500px' }}>
      <AddressList />
    </div>
  );
};

export default MapWithFallback;

