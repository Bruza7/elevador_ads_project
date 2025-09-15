import { useState } from 'react'
import MapComponent from './components/MapComponent';
import { Button } from './components/ui/button';
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  User, 
  Bell, 
  Menu,
  Building,
  List,
  Image,
  Star,
  Settings,
  HelpCircle,
  Trophy,
  Package,
  MessageCircle,
  LogOut,
  Eye,
  Clock,
  DollarSign,
  Plus,
  Heart
} from 'lucide-react'
import './App.css'

// Dados mockados para os anúncios
const mockAds = [
  {
    id: 1,
    type: 'elevadores comercial',
    title: 'Associação do Edifício Major Quedinho',
    address: 'Rua Major Quedinho - 90, Centro - São Paulo',
    views: '12,9 mil',
    frequency: '846',
    screens: '3',
    price: 'R$ 399,00',
    duration: '4 semanas',
    tags: ['digital', '0 m'],
    coordinates: { lat: -23.5505, lng: -46.6333 }
  },
  {
    id: 2,
    type: 'elevadores comercial',
    title: 'Executive Center - Centro',
    address: 'Rua Major Quedinho - 111, Centro - São Paulo',
    views: '21,4 mil',
    frequency: '10',
    screens: '5',
    price: 'R$ 849,00',
    duration: '4 semanas',
    tags: ['digital', '1,6 mil'],
    coordinates: { lat: -23.5515, lng: -46.6343 }
  },
  {
    id: 3,
    type: 'ponto de ônibus',
    title: 'R Martins Fontes, 150',
    address: 'R MARTINS FONTES - 150, CONSOLAÇÃO - São Paulo',
    views: '401,8 mil',
    frequency: 'Fixa',
    screens: '3',
    price: 'R$ 3.289,00',
    duration: '4 semanas',
    tags: ['impresso', '12 m'],
    coordinates: { lat: -23.5525, lng: -46.6353 }
  },
  {
    id: 4,
    type: 'ponto de ônibus',
    title: 'R Martins Fontes, 150',
    address: 'R MARTINS FONTES - 150, CONSOLAÇÃO - São Paulo',
    views: '17,2 mil',
    frequency: '574',
    screens: '2',
    price: 'R$ 1.200,00',
    duration: '4 semanas',
    tags: ['digital', '34 m'],
    coordinates: { lat: -23.5535, lng: -46.6363 }
  },
  {
    id: 5,
    type: 'elevadores residencial',
    title: 'Setin downtown São Luís',
    address: 'Viaduto Nova Luzia - 200, Centro - São Paulo',
    views: '17,2 mil',
    frequency: '25',
    screens: '2',
    price: 'R$ 950,00',
    duration: '4 semanas',
    tags: ['digital', '1,9 m'],
    coordinates: { lat: -23.5545, lng: -46.6373 }
  },
  {
    id: 6,
    type: 'elevadores comercial',
    title: 'Edifício Cogeral',
    address: 'Viaduto Nova Luzia - 164, Centro - São Paulo',
    views: '17,2 mil',
    frequency: '31',
    screens: '2',
    price: 'R$ 1.150,00',
    duration: '4 semanas',
    tags: ['digital', '1,2 mil'],
    coordinates: { lat: -23.5555, lng: -46.6383 }
  }
]

function App() {
  const [showSidebar, setShowSidebar] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showMap, setShowMap] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('4 semanas')
  const [selectedDate, setSelectedDate] = useState('30/07/2025')

  const AdCard = ({ ad }) => (
    <Card className="ad-card mb-4">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex gap-2 mb-2">
            {ad.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <CardTitle className="text-lg font-semibold">{ad.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{ad.address}</p>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              <span className="font-semibold">{ad.views}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{ad.frequency}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Telas: </span>
              <span className="font-semibold">{ad.screens}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-lg font-bold text-primary">
            {ad.price} <span className="text-sm font-normal">/ {ad.duration}</span>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-1" />
              adicionar ponto
            </Button>
            <Button size="sm" variant="outline">
              <Heart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const MapComponent = () => (
    <div className="map-container bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
        <p className="text-gray-600">Mapa Interativo</p>
        <p className="text-sm text-gray-500">Visualização dos pontos de anúncio</p>
        <Button className="mt-4" variant="outline">
          <Search className="w-4 h-4 mr-2" />
          pesquisar nessa área
        </Button>
      </div>
    </div>
  )

  const UserSidebar = () => (
    <div className="sidebar-menu fixed right-0 top-0 h-full bg-white z-50 shadow-lg">
      <div className="p-6">
        {!isLoggedIn ? (
          // Menu não logado
          <div>
            <div className="erp-header p-6 rounded-lg mb-6">
              <Button 
                className="w-full mb-3 bg-red-600 hover:bg-red-700 text-white"
                onClick={() => setIsLoggedIn(true)}
              >
                <User className="w-4 h-4 mr-2" />
                login
              </Button>
              <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                <User className="w-4 h-4 mr-2" />
                criar conta
              </Button>
            </div>
            
            <div className="space-y-3">
              <Button variant="ghost" className="w-full justify-start">
                <List className="w-4 h-4 mr-3" />
                especificações para criação
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <List className="w-4 h-4 mr-3" />
                guia de criação
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <HelpCircle className="w-4 h-4 mr-3" />
                central de conhecimento
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Image className="w-4 h-4 mr-3" />
                mídia kit
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Package className="w-4 h-4 mr-3" />
                combos
              </Button>
            </div>
            
            <Button className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="w-4 h-4 mr-2" />
              ajuda
            </Button>
            
            <Button variant="ghost" className="w-full mt-4" onClick={() => setShowSidebar(false)}>
              <LogOut className="w-4 h-4 mr-2" />
              sair
            </Button>
          </div>
        ) : (
          // Menu logado
          <div>
            <div className="erp-header p-6 rounded-lg mb-6">
              <div className="flex items-center mb-4 text-white">
                <User className="w-8 h-8 mr-3" />
                <span className="font-semibold">Usuário</span>
              </div>
              <Button className="w-full mb-3 bg-red-600 hover:bg-red-700 text-white">
                <Building className="w-4 h-4 mr-2" />
                Escolha onde anunciar
              </Button>
              <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                <List className="w-4 h-4 mr-2" />
                Meus anúncios
              </Button>
            </div>
            
            <div className="space-y-3">
              <Button variant="ghost" className="w-full justify-start">
                <Image className="w-4 h-4 mr-3" />
                Biblioteca de mídia
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Star className="w-4 h-4 mr-3" />
                Meus favoritos
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-3" />
                Gerenciamento de conta
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <HelpCircle className="w-4 h-4 mr-3" />
                Materiais e ajuda
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Trophy className="w-4 h-4 mr-3" />
                Indique e ganhe
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Package className="w-4 h-4 mr-3" />
                Combos
              </Button>
            </div>
            
            <Button className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white">
              <MessageCircle className="w-4 h-4 mr-2" />
              Ajuda via WhatsApp
            </Button>
            
            <Button 
              variant="ghost" 
              className="w-full mt-4" 
              onClick={() => {
                setIsLoggedIn(false)
                setShowSidebar(false)
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="erp-header text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-bold">RedSee Elevator</h1>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input 
                  placeholder="endereço ou região"
                  className="pl-10 w-64 bg-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <select className="px-3 py-2 rounded-md bg-white text-gray-700">
                <option>duração</option>
                <option>1 semana</option>
                <option>2 semanas</option>
                <option>4 semanas</option>
                <option>8 semanas</option>
              </select>
              
              <Input 
                type="date" 
                className="bg-white text-gray-700"
                defaultValue="2025-07-30"
              />
              
              <Button variant="secondary">
                ordenar
              </Button>
              
              <Button variant="secondary">
                <Filter className="w-4 h-4 mr-2" />
                filtrar
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input 
                type="checkbox" 
                checked={!showMap}
                onChange={(e) => setShowMap(!e.target.checked)}
              />
              ocultar mapa lateral
            </label>
            
            <Button variant="secondary">
              <MapPin className="w-4 h-4 mr-2" />
              ver em mapa
            </Button>
            
            <Bell className="w-5 h-5 cursor-pointer hover:text-orange-200" />
            
            <Button 
              variant="secondary"
              onClick={() => setShowSidebar(true)}
            >
              <User className="w-4 h-4 mr-2" />
              entrar
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="flex gap-6">
          {/* Ads List */}
          <div className={`${showMap ? 'w-1/2' : 'w-full'} transition-all duration-300`}>
            <h2 className="text-xl font-semibold mb-4">Elevator advertising</h2>
            <div className="space-y-4">
              {mockAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Button className="bg-primary hover:bg-primary/90 px-8 py-3">
                continue
              </Button>
            </div>
          </div>
          
          {/* Map */}
          {showMap && (
            <div className="w-1/2">
              <MapComponent 
                adsData={mockAds} 
                className="map-container bg-gray-100 rounded-lg border"
              />
              <div className="mt-4 text-center">
                <Button className="bg-primary hover:bg-primary/90 px-8 py-3">
                  continue
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Sidebar */}
      {showSidebar && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setShowSidebar(false)}
          />
          <UserSidebar />
        </>
      )}
    </div>
  )
}

export default App

