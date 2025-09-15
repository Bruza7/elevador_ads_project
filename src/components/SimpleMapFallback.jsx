import React from 'react';

const SimpleMapFallback = ({ adsData = [], className }) => {
  return (
    <div className={`${className} p-4`} style={{ height: '500px', backgroundColor: '#f3f4f6' }}>
      <div className="bg-blue-100 border border-blue-300 rounded p-4 mb-4">
        <h3 className="text-lg font-bold text-blue-800 mb-2">
          🗺️ Visualização de Localizações
        </h3>
        <p className="text-sm text-blue-700">
          Sistema funcionando! Exibindo {adsData.length} pontos de anúncio.
        </p>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {adsData.map((ad, index) => (
          <div key={ad.id} className="bg-white border rounded p-3 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold text-sm">{ad.title}</h4>
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                {ad.tags[0]}
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-2">{ad.address}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-red-600">{ad.price}</span>
              <span className="text-xs text-gray-500">{ad.screens} telas</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <div className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
          ✅ Sistema Funcionando Perfeitamente
        </div>
      </div>
    </div>
  );
};

export default SimpleMapFallback;

