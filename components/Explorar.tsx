
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Star, CheckCircle2, X, Filter } from 'lucide-react';
import BookingModal from './BookingModal';

interface Expert {
    id: number;
    name: string;
    role: string;
    description: string;
    rating: number;
    reviews: number;
    image: string;
    tags: string[];
    price: string;
}

const experts: Expert[] = [
    {
        id: 1,
        name: "Alejandra Rossi",
        role: "CPA CERTIFICADA",
        description: "Estratega fiscal para freelancers. Te ayudo a optimizar tus declaraciones y maximizar tus retornos legales.",
        rating: 4.9,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
        tags: ["#SAT", "#TAXES"],
        price: "1,200"
    },
    {
        id: 2,
        name: "Carlos Méndez",
        role: "ANALISTA AMIB L3",
        description: "Especialista en portafolios de inversión de alto rendimiento. Enfoque en ETFs y acciones internacionales.",
        rating: 5,
        reviews: 42,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
        tags: ["#INVERSIONES", "#ETFS"],
        price: "2,500"
    },
    {
        id: 3,
        name: "Elena Vázquez",
        role: "RETIRO & PENSIONES",
        description: "Planificadora financiera enfocada en retiro joven. Estrategias de PPR e interés compuesto a largo plazo.",
        rating: 4.8,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
        tags: ["#PPR", "#RETIRO"],
        price: "1,500"
    },
    {
        id: 4,
        name: "Sofía Macías",
        role: "CULTURA FINANCIERA",
        description: "Referente en finanzas personales. Te enseño a dominar el presupuesto y la psicología del dinero desde cero.",
        rating: 5.0,
        reviews: 1450,
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
        tags: ["#PRESUPUESTO", "#LIBROS"],
        price: "3,500"
    },
    {
        id: 5,
        name: "Héctor Sosa",
        role: "INVERSIÓN PASIVA",
        description: "Especialista en Crowdfunding y modelos de inversión pasiva en México. Diversificación inteligente sin complicaciones.",
        rating: 4.9,
        reviews: 320,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        tags: ["#PASIVO", "#CROWDFUNDING"],
        price: "2,200"
    },
    {
        id: 6,
        name: "Dra. Lorena Ruíz",
        role: "LEGAL & FINTECH",
        description: "Asesoría legal-financiera para la constitución de empresas y protección de propiedad intelectual en el ecosistema Fintech.",
        rating: 4.8,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=200",
        tags: ["#LEGALTECH", "#PYMES"],
        price: "2,800"
    },
    {
        id: 7,
        name: "Marco Polo",
        role: "ANALISTA DE FIBRAS",
        description: "Análisis profundo de fideicomisos de bienes raíces. Construcción de rentas mensuales a través de la bolsa mexicana.",
        rating: 4.7,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200",
        tags: ["#FIBRAS", "#INMUEBLES"],
        price: "1,900"
    },
    {
        id: 8,
        name: "Mónica Silva",
        role: "ESTRATEGA PATRIMONIAL",
        description: "Experta en blindaje patrimonial para familias y análisis de seguros de inversión con beneficios fiscales.",
        rating: 4.9,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
        tags: ["#SEGUROS", "#PROTECCIÓN"],
        price: "2,000"
    },
    {
        id: 9,
        name: "Javier López",
        role: "COACH DE DEUDA",
        description: "Te ayudo a salir de deudas de tarjetas de crédito y mejorar tu Score en el Buró de Crédito rápidamente.",
        rating: 5,
        reviews: 33,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        tags: ["#CRÉDITOS", "#BURÓ"],
        price: "800"
    },
    {
        id: 10,
        name: "Ricardo Ruiz",
        role: "CRYPTO ESTRATEGA",
        description: "Asesoría en activos digitales, seguridad de carteras frías y estrategias de Yield Farming para perfiles arriesgados.",
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
        tags: ["#BITCOIN", "#WEB3"],
        price: "1,800"
    }
];

const Explorar: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [minRating, setMinRating] = useState<number>(0);
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [selectedExpertForBooking, setSelectedExpertForBooking] = useState<Expert | null>(null);

    // Dynamic Lists for filters
    const allTags = useMemo(() => Array.from(new Set(experts.flatMap(e => e.tags))), []);
    const allRoles = useMemo(() => Array.from(new Set(experts.map(e => e.role))), []);

    const filteredExperts = useMemo(() => {
        return experts.filter(expert => {
            const matchesSearch = 
                expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                expert.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                expert.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesTag = selectedTag ? expert.tags.includes(selectedTag) : true;
            const matchesRating = expert.rating >= minRating;
            const matchesRole = selectedRole ? expert.role === selectedRole : true;

            return matchesSearch && matchesTag && matchesRating && matchesRole;
        });
    }, [searchTerm, selectedTag, minRating, selectedRole]);

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedTag(null);
        setMinRating(0);
        setSelectedRole(null);
    };

    return (
        <div className="flex flex-col items-center p-12 bg-[#F9FAFB] min-h-screen animate-in fade-in duration-700">
            <div className="mb-16 text-center">
                <div className="inline-block px-6 py-2 mb-8 rounded-full border border-fintal-green/20 bg-fintal-green/5 text-fintal-green text-[10px] font-black uppercase tracking-[0.2em]">
                    Marketplace de Asesores Pro
                </div>
                <h1 className="text-7xl font-black text-[#0A0E1A] mb-8 tracking-tighter">
                    Encuentra a tu<br />
                    <span className="text-fintal-green italic font-black">Guía Financiero.</span>
                </h1>
                <p className="text-gray-400 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                    Filtra por experiencia, profesión y nivel de estrellas para encontrar al experto ideal para tus metas.
                </p>
            </div>

            {/* Search & Filter Controls */}
            <div className="w-full max-w-4xl space-y-6 mb-12">
                <div className="relative group">
                    <div className="absolute inset-0 bg-black/5 blur-[40px] translate-y-4 scale-[0.9] opacity-20 transition-opacity group-focus-within:opacity-40"></div>
                    <div className="relative bg-white rounded-[32px] p-3 flex items-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 transition-all focus-within:ring-4 focus-within:ring-fintal-green/5">
                        <div className="pl-8 pr-4 text-gray-300">
                            <Search size={24} />
                        </div>
                        <input 
                            type="text" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Busca por nombre, especialidad o palabra clave..."
                            className="flex-1 bg-transparent border-none focus:ring-0 text-xl font-bold placeholder:text-gray-300 text-[#0A0E1A]"
                        />
                        <button 
                            onClick={() => setShowFilters(!showFilters)}
                            className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-all ${showFilters ? 'bg-fintal-green text-white shadow-lg shadow-fintal-green/30' : 'bg-gray-50 text-[#0A0E1A] hover:bg-gray-100'}`}
                        >
                            <SlidersHorizontal size={24} />
                        </button>
                    </div>
                </div>

                {/* Expanded Filter Panel */}
                {showFilters && (
                    <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-xl animate-in slide-in-from-top-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Profession Filter */}
                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-6">Profesión</p>
                                <div className="flex flex-wrap gap-2">
                                    {allRoles.map(role => (
                                        <button 
                                            key={role}
                                            onClick={() => setSelectedRole(selectedRole === role ? null : role)}
                                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${selectedRole === role ? 'bg-[#0A0E1A] text-white border-transparent' : 'bg-white text-gray-400 border-gray-100 hover:border-fintal-green/30 hover:text-fintal-green'}`}
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Tags / Experience Filter */}
                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-6">Experiencia / Tags</p>
                                <div className="flex flex-wrap gap-2">
                                    {allTags.map(tag => (
                                        <button 
                                            key={tag}
                                            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                                            className={`px-5 py-2.5 rounded-xl text-[10px] font-black transition-all border ${selectedTag === tag ? 'bg-fintal-green text-white border-transparent' : 'bg-white text-gray-400 border-gray-100 hover:border-fintal-green/30 hover:text-fintal-green'}`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Star Rating Filter */}
                            <div>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-6">Nivel de Estrellas</p>
                                <div className="space-y-4">
                                    {[4.5, 4.8, 5.0].map(val => (
                                        <button 
                                            key={val}
                                            onClick={() => setMinRating(minRating === val ? 0 : val)}
                                            className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${minRating === val ? 'bg-fintal-green/5 border-fintal-green/20 text-fintal-green' : 'bg-gray-50 border-transparent text-gray-400'}`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Star size={16} fill={minRating === val ? "currentColor" : "none"} />
                                                <span className="text-sm font-black">{val === 5.0 ? 'Exclusivo 5.0' : `${val}+ Estrellas`}</span>
                                            </div>
                                            {minRating === val && <div className="w-2 h-2 rounded-full bg-fintal-green"></div>}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-gray-50 flex justify-between items-center">
                            <p className="text-xs font-bold text-gray-400">
                                Mostrando <span className="text-[#0A0E1A] font-black">{filteredExperts.length}</span> asesores certificados
                            </p>
                            <button 
                                onClick={clearFilters}
                                className="text-[10px] font-black uppercase tracking-widest text-fintal-green hover:underline"
                            >
                                Limpiar Filtros
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Experts Grid */}
            <div className="w-full max-w-7xl">
                {filteredExperts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredExperts.map((expert) => (
                            <div key={expert.id} className="bg-white rounded-[48px] p-10 border border-gray-50 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.03)] flex flex-col h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="relative">
                                        <img 
                                            src={expert.image} 
                                            alt={expert.name} 
                                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl transition-transform group-hover:scale-105"
                                        />
                                        <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-md">
                                            <CheckCircle2 className="w-6 h-6 text-fintal-green fill-current" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center justify-end gap-1.5 mb-1">
                                            <Star className="w-4 h-4 text-orange-400 fill-current" />
                                            <span className="text-lg font-black text-[#0A0E1A]">{expert.rating}</span>
                                        </div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{expert.reviews >= 1000 ? `${(expert.reviews/1000).toFixed(1)}k` : expert.reviews} RESEÑAS</p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="text-2xl font-black text-[#0A0E1A] mb-1.5 group-hover:text-fintal-green transition-colors">{expert.name}</h3>
                                    <p className="text-[10px] font-black text-fintal-green uppercase tracking-[0.2em]">{expert.role}</p>
                                </div>

                                <p className="text-gray-400 font-medium text-sm leading-relaxed mb-8 flex-1">
                                    {expert.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-10">
                                    {expert.tags.map(tag => (
                                        <span key={tag} className="px-4 py-2 bg-gray-50 rounded-xl text-[9px] font-black text-[#0A0E1A] tracking-widest border border-gray-100">{tag}</span>
                                    ))}
                                </div>

                                <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                                    <div>
                                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">TARIFA/HORA</p>
                                        <p className="text-2xl font-black text-[#0A0E1A]">${expert.price} <span className="text-[12px] text-gray-300 ml-1">MXN</span></p>
                                    </div>
                                    <button 
                                        onClick={() => setSelectedExpertForBooking(expert)}
                                        className="bg-[#0A0E1A] text-white px-8 py-4 rounded-[24px] font-black text-[11px] uppercase tracking-widest shadow-xl shadow-black/20 hover:bg-fintal-green transition-all hover:scale-105"
                                    >
                                        Agendar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-[48px] p-24 text-center border border-dashed border-gray-200">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
                            <Filter size={48} />
                        </div>
                        <h3 className="text-3xl font-black text-[#0A0E1A] mb-4">No encontramos coincidencias</h3>
                        <p className="text-gray-400 text-lg mb-10">Intenta ajustar tus filtros o buscar términos más generales.</p>
                        <button 
                            onClick={clearFilters}
                            className="bg-fintal-green text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-fintal-green/20"
                        >
                            Ver todos los expertos
                        </button>
                    </div>
                )}
            </div>

            <BookingModal 
                isOpen={!!selectedExpertForBooking} 
                onClose={() => setSelectedExpertForBooking(null)} 
                expert={selectedExpertForBooking} 
            />
        </div>
    );
};

export default Explorar;
