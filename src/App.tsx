/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pill as PillIcon, 
  ShoppingCart, 
  Monitor, 
  Box, 
  Handshake, 
  Receipt, 
  Wallet, 
  BarChart3, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X, 
  GraduationCap, 
  LifeBuoy, 
  BookOpen, 
  RefreshCcw, 
  MessageSquare,
  Search,
  Activity,
  Layers,
  Database,
  Cloud,
  FileCheck,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface ModuleProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  featured?: boolean;
  colorClass: string;
}

// --- Constants ---
const WHATSAPP_LINK = "https://wa.me/51975615244?text=Hola,%20Solicito%20la%20promo%20para%20mi%20farmacia";

// --- Shared Components ---

const Badge = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-block bg-primary/5 border border-primary/10 text-primary text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-8">
    {children}
  </div>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white border border-slate-200 rounded-full px-5 py-2 text-sm text-slate-600 flex items-center gap-2 shadow-sm">
    <div className="w-2 h-2 rounded-full bg-teal" />
    {children}
  </div>
);

const ModuleCard = ({ icon, title, description, features, featured, colorClass }: ModuleProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className={cn(
      "bg-white border border-slate-100 rounded-3xl p-8 relative overflow-hidden transition-all group shadow-sm hover:shadow-xl",
      featured && "border-primary/20 bg-linear-to-br from-white to-primary/5 ring-1 ring-primary/10"
    )}
  >
    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 transition-transform group-hover:scale-110", colorClass)}>
      {icon}
    </div>
    
    <h3 className="text-xl font-display font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-500 text-sm mb-6 leading-relaxed">{description}</p>
    
    <ul className="space-y-2.5">
      {features.map((f, i) => (
        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const StatItem = ({ value, label }: { value: string, label: string }) => (
  <div className="text-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
    <div className="text-4xl font-display font-bold text-primary mb-1">{value}</div>
    <div className="text-sm text-slate-500 font-medium">{label}</div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary-dark overflow-x-hidden bg-bg-light">
      {/* --- Navbar --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/src/assets/images/farmacia_erp_logo_1779213183710.png" 
              alt="FARMACIA ERP Logo" 
              className="w-12 h-12 object-contain"
              onError={(e) => {
                // Fallback to stylized text if logo fails to load
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden w-10 h-10 bg-linear-to-tr from-primary to-teal rounded-lg flex items-center justify-center font-display font-bold text-white italic">FP</div>
            <span className="text-xl font-display font-bold tracking-tight text-slate-900">FARMACIA <span className="text-teal">ERP</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-slate-600">
            <a href="#features" className="text-sm font-semibold hover:text-primary transition-colors">Funciones</a>
            <a href="#modules" className="text-sm font-semibold hover:text-primary transition-colors">Módulos</a>
            <a href="#support" className="text-sm font-semibold hover:text-primary transition-colors">Soporte</a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              className="px-5 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors text-slate-700"
            >
              <MessageCircle className="w-4 h-4 text-primary" />
              Acceder a la Promo
            </a>
            <a href={WHATSAPP_LINK} target="_blank" className="px-6 py-2.5 bg-linear-to-r from-primary to-primary-dark text-white rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              Demo Gratuita
            </a>
          </div>

          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-4">
                <a href="#features" className="text-sm font-bold text-slate-700" onClick={() => setIsMenuOpen(false)}>Características</a>
                <a href="#modules" className="text-sm font-bold text-slate-700" onClick={() => setIsMenuOpen(false)}>Módulos</a>
                <a href={WHATSAPP_LINK} target="_blank" className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <MessageCircle className="w-4 h-4 text-primary" /> Acceder a la Promo
                </a>
                <a href={WHATSAPP_LINK} target="_blank" className="text-center py-3 bg-primary text-white rounded-xl font-bold">Solicitar Demo</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HERO --- */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden bg-white">
        <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <Badge>⚡ Software Basado en Odoo v17 · SUNAT · Perú</Badge>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.05] tracking-tight mb-8 text-slate-900">
              SISTEMA INTEGRAL<br />
              <span className="bg-linear-to-r from-teal-dark to-primary bg-clip-text text-transparent">PARA FARMACIAS</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed font-sans">
              Potencie su botica con FARMACIA ERP. Gestión clínica de medicamentos, inventarios inteligentes y facturación electrónica SUNAT en un solo lugar.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-14">
              <Pill><FileCheck size={16}/> Cumplimiento DIGEMID</Pill>
              <Pill><Cloud size={16}/> 100% en la Nube</Pill>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href={WHATSAPP_LINK} target="_blank" className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-full font-display font-bold text-lg shadow-2xl shadow-primary/40 hover:translate-y-[-2px] transition-transform flex items-center justify-center gap-2">
                Solicitar Demo <ChevronRight size={20} />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" className="w-full sm:w-auto px-8 py-5 bg-slate-50 border border-slate-200 rounded-full font-display font-bold text-md text-slate-700 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                <MessageCircle size={18} className="text-primary"/> Acceder a la Promo
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] blur-2xl" />
            <img 
              src="/src/assets/images/pharmacy_dashboard_hero_1779212762824.png" 
              alt="Pharmacy ERP Dashboard" 
              className="relative w-full rounded-[2.5rem] shadow-2xl border border-white/50 object-cover aspect-video"
            />
            {/* Floating UI Elements */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal/10 rounded-2xl flex items-center justify-center text-teal">
                  <Activity size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Stock Actual</div>
                  <div className="text-xl font-bold text-slate-900">85,420 Items</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STATS --- */}
      <section className="bg-white border-y border-slate-100 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
          <StatItem value="100%" label="Efectividad en Gestión de Stock" />
          <StatItem value="SUNAT" label="Certificación OSE Directa" />
          <StatItem value="0.5s" label="Tiempo de Búsqueda de Medicamentos" />
          <StatItem value="24/7" label="Asistencia Médica Técnica" />
        </div>
      </section>

      {/* --- MODULES --- */}
      <section id="modules" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <span className="text-primary font-extrabold tracking-widest uppercase text-xs">Módulos Especializados</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 leading-tight text-slate-900">
            Diseñado para la Sanidad Moderna
          </h2>
          <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Una interfaz impecable que reduce errores, optimiza el tiempo de atención y garantiza el cumplimiento de todas las normativas peruanas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ModuleCard 
            featured
            icon={<PillIcon />}
            title="Inventario Farmacéutico"
            description="Control clínico de lotes, fechas de vencimiento y reportes de precios para DIGEMID."
            features={[
              "Alertas de Vencimiento Automáticas",
              "Kardex Valorizado (SUNAT)",
              "Control de Lotes y Registros",
              "Múltiples Unidades de Venta"
            ]}
            colorClass="bg-teal/10 text-teal-dark"
          />
          <ModuleCard 
            icon={<ShoppingCart />}
            title="Gestión de Ventas"
            description="Sugerencias de sustitutos genéricos y comerciales para que nunca pierda una venta."
            features={[
              "Sustitutos por Principio Activo",
              "Fidelización y Puntos Cliente",
              "Combos y Promociones Médicas",
              "Listas de Precios Ilimitadas"
            ]}
            colorClass="bg-primary/10 text-primary"
          />
          <ModuleCard 
            icon={<Monitor />}
            title="Punto de Venta (POS)"
            description="Interfaz veloz y táctil. Cierre boletas y facturas en menos de 5 segundos."
            features={[
              "Búsqueda por Barra y Voz",
              "Pagos con Yape/Plin/QR",
              "Control de Caja y Turnos",
              "Integración Niubiz/Izipay"
            ]}
            colorClass="bg-emerald-100 text-emerald-600"
          />
          <ModuleCard 
            icon={<Handshake />}
            title="Compras y Proveedores"
            description="Automatice sus pedidos basándose en el historial de ventas y stock mínimo."
            features={[
              "Órdenes Sugeridas por IA",
              "Recepción con QR masivo",
              "Comparativa de Costos",
              "Historial de Bonificaciones"
            ]}
            colorClass="bg-amber-100 text-amber-600"
          />
          <ModuleCard 
            icon={<Receipt />}
            title="Facturación SUNAT"
            description="100% estable. Conexión total con OSE para cumplimiento tributario inmediato."
            features={[
              "CPE-XML de alta velocidad",
              "Notas de Crédito y Débito",
              "Resúmenes Diarios Automáticos",
              "Envío de XML por WhatsApp"
            ]}
            colorClass="bg-indigo-100 text-indigo-600"
          />
          <ModuleCard 
            icon={<BarChart3 />}
            title="Reportes Gerenciales"
            description="Conozca su rentabilidad real por producto, laboratorio y vendedor."
            features={[
              "Utilidades en Tiempo Real",
              "Ranking de Productos Top",
              "Flujo de Caja Dinámico",
              "Dashboard Visual Médico"
            ]}
            colorClass="bg-sky-100 text-sky-600"
          />
        </div>
      </section>

      {/* --- FEATURE HIGHLIGHT --- */}
      <section id="features" className="py-32 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-teal-dark font-extrabold tracking-widest uppercase text-xs">Atención al Paciente</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mt-6 leading-tight text-slate-900">Encuentre la cura,<br />no el papeleo.</h2>
            <p className="text-slate-500 mt-6 mb-12 text-lg leading-relaxed">
              Nuestro potente buscador le permite encontrar sustitutos genéricos cuando el comercial no está en stock, asegurando que su paciente siempre se vaya con su medicamento.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Search className="text-primary" />, title: "Búsqueda Clínica", desc: "Localice por Principio Activo, Laboratorio o Acción Terapéutica." },
                { icon: <Database className="text-teal-dark" />, title: "Data Maestro", desc: "Más de 20,000 productos pre-cargados para iniciar de inmediato." },
                { icon: <Cloud className="text-primary" />, title: "Sync Multilocales", desc: "Gestione 100 boticas con la misma facilidad que una sola." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 bg-white border border-slate-200 rounded-[2rem] shadow-sm hover:shadow-md transition-all">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 leading-tight">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-1 gap-1 bg-white rounded-[3rem] border border-slate-200 shadow-2xl relative"
          >
            <div className="bg-slate-50 rounded-[2.8rem] p-8">
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <div className="w-3 h-3 rounded-full bg-slate-200" />
              </div>
              <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <Search size={18} className="text-primary" />
                <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-widest">Busca: AMOBAY / AMOXICILINA</span>
              </div>
              <div className="space-y-4">
                  {[
                    { name: "Amobay 500mg (Bayer)", vence: "L-29 / 2026", price: "S/ 2.50", stock: 120, status: "ok" },
                    { name: "Amoxicilina Genfar", vence: "L-12 / 2025", price: "S/ 0.30", stock: 850, status: "ok" },
                    { name: "Naproxeno Sodico", vence: "L-04 / 2024", price: "S/ 1.20", stock: 8, status: "low" },
                    { name: "Paracetamol 1g", vence: "L-18 / 2026", price: "S/ 0.50", stock: 240, status: "ok" },
                    { name: "Ciprofloxacino", vence: "L-02 / 2024", price: "S/ 1.80", stock: 0, status: "out" }
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0 hover:bg-white/50 px-2 rounded-xl transition-colors">
                      <div>
                        <div className="text-xs font-bold text-slate-800">{row.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Vence: {row.vence}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-extrabold text-primary">{row.price}</div>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase",
                          row.status === "ok" && "bg-emerald-50 text-emerald-600",
                          row.status === "low" && "bg-amber-50 text-amber-600",
                          row.status === "out" && "bg-rose-50 text-rose-600"
                        )}>{row.stock} UND</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- BILLING HIGHLIGHT --- */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -inset-10 bg-indigo-500/5 rounded-full blur-[100px]" />
              <img 
                src="/src/assets/images/sunat_billing_digital_1779212860582.png" 
                alt="SUNAT Electronic Billing" 
                className="relative rounded-[3rem] shadow-2xl border-8 border-slate-50"
              />
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <Badge>Facturación OSE · SUNAT</Badge>
            <h2 className="text-4xl md:text-6xl font-display font-bold mt-6 leading-tight text-slate-900">
              Cumplimiento total,<br />sin complicaciones.
            </h2>
            <p className="text-slate-500 mt-6 text-lg leading-relaxed mb-10">
              FARMACIA ERP está integrado nativamente con los sistemas de SUNAT. Emita boletas, facturas y notas de crédito en segundos, con envío automático por WhatsApp a sus clientes.
            </p>
            
            <div className="space-y-4">
              {[
                "Certificación OSE para máxima estabilidad",
                "Envío de comprobantes vía WhatsApp y Email",
                "Gestión de Notas de Crédito y Débito",
                "Reportes mensuales de ventas para contabilidad"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SUPPORT --- */}
      <section id="support" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-widest uppercase text-xs">Asistencia VIP</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 leading-tight text-slate-900">Usted se dedica a sanar,<br />nosotros de que nada falle.</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
           {[
             { icon: <GraduationCap />, title: "Masterclass Ilimitada", desc: "Entrenamos a todo su personal." },
             { icon: <LifeBuoy />, title: "Asistencia Local", desc: "Soporte técnico real en Perú." },
             { icon: <BookOpen />, title: "Wiki Médica", desc: "Tutoriales detallados 24/7." },
             { icon: <RefreshCcw />, title: "Mejoras Gratis", desc: "Nuevas normativas incluidas." },
             { icon: <MessageSquare />, title: "WhatsApp Business", desc: "Chat directo con consultores." }
           ].map((item, i) => (
             <div key={i} className="p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:border-primary/20 hover:shadow-lg transition-all text-center group">
               <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 group-hover:bg-primary/5 transition-all">{item.icon}</div>
               <h4 className="font-bold text-sm mb-3 text-slate-900 leading-tight">{item.title}</h4>
               <p className="text-[11px] text-slate-500 leading-relaxed px-2">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-32 px-6 relative overflow-hidden bg-primary text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_75%)]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-7xl font-display font-extrabold mb-8 text-white leading-tight">Digitalice su Éxito Clínico</h2>
          <p className="text-xl md:text-2xl text-white/80 mb-16 max-w-2xl mx-auto">
            Únase a la red de farmacias más modernas y eficientes de Perú. FARMACIA ERP v1.0.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href={WHATSAPP_LINK} target="_blank" className="px-12 py-6 bg-white text-primary font-display font-black text-xl rounded-full hover:scale-105 transition-transform shadow-2xl">
              ¡Quiero la Demo Ahora!
            </a>
            <a href="tel:+51975615244" className="px-12 py-6 border-2 border-white/30 text-white font-display font-bold text-xl rounded-full hover:bg-white/10 transition-colors flex items-center justify-center gap-3">
              Hablar con un Experto
            </a>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-24 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 items-start text-slate-600">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <img 
                src="/src/assets/images/farmacia_erp_logo_1779213183710.png" 
                alt="FARMACIA ERP Logo" 
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden w-12 h-12 bg-primary rounded-2xl flex items-center justify-center font-display font-bold text-white text-xl">FP</div>
              <span className="text-2xl font-display font-black text-slate-900 tracking-tight">FARMACIA <span className="text-teal font-extrabold">ERP</span></span>
            </div>
            <p className="text-lg text-slate-500 max-w-md leading-relaxed">
              La plataforma de gestión farmacéutica líder en el mercado peruano. Potenciada por la robustez de Odoo v17 y la agilidad de la nube.
            </p>
          </div>
          
          <div>
            <h5 className="font-black text-slate-900 mb-8 uppercase text-xs tracking-[0.2em]">Contacto Oficial</h5>
            <div className="space-y-5 text-sm">
              <p className="font-bold text-slate-800">COPIERMAX EIRL<br /><span className="text-slate-400 font-normal">RUC: 20536729659</span></p>
              <p className="leading-relaxed">Jr. Carlos Lisson Nro. 194<br />Lima - Cercado, Perú</p>
            </div>
          </div>

          <div>
            <h5 className="font-black text-slate-900 mb-8 uppercase text-xs tracking-[0.2em]">Links Directos</h5>
            <div className="space-y-4 text-sm font-bold">
              <a href="https://www.copiermax.pe" className="block hover:text-primary transition-colors">Web Oficial</a>
              <a href="#" className="block hover:text-primary transition-colors">Portal de Soporte</a>
              <p className="text-primary flex items-center gap-2"><Activity size={18}/> Servidores: Operativos</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-slate-100 text-[11px] text-slate-400 flex flex-col md:row justify-between items-center gap-6">
          <p>© 2024 FARMACIA ERP. Solución Distribuida por COPIERMAX EIRL.</p>
          <div className="flex gap-8 font-bold">
            <a href="#" className="hover:text-slate-900">Privacidad</a>
            <a href="#" className="hover:text-slate-900">EULA</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
