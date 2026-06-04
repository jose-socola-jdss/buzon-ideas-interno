import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  CircleAlert,
  HeartHandshake,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  X,
  Send,
  Eye,
  User,
  Hash,
  Tag,
  Flame,
  FileText,
  Info,
  ChevronRight
} from 'lucide-react';

const STORAGE_KEY = 'hilantia-ideas';

const seededIdeas = [
  {
    id: 'idea-1',
    title: 'Reducir tiempos de aprobación para muestras urgentes',
    body: 'En cuentas automotrices estamos perdiendo agilidad cuando el laboratorio y ventas no tienen un canal de escalado claro para muestras de validación.',
    category: 'Operaciones',
    priority: 'Alta',
    status: 'En revision',
    author: 'Coordinación Comercial Norte',
    anonymous: false,
    response:
      'Compromiso: desde el 14 de junio activaremos una cola prioritaria de muestras urgentes con respuesta inicial en 6 horas y responsable visible en SAP.',
  },
  {
    id: 'idea-2',
    title: 'Espacio de descanso con mejor aislamiento térmico',
    body: 'En el turno nocturno la sala común pierde confort cuando arranca la línea de laminado continuo. Esto impacta recuperación y concentración.',
    category: 'Bienestar',
    priority: 'Media',
    status: 'Aceptada',
    author: 'Anónimo',
    anonymous: true,
    response:
      'Compromiso: mantenimiento ya solicitó panelería aislante y se instalará antes del cierre del trimestre junto con sensores de temperatura visibles.',
  },
  {
    id: 'idea-3',
    title: 'Capacitación cruzada en recubrimientos ignífugos',
    body: 'Hay mucho conocimiento concentrado en pocas personas. Una ruta de entrenamiento por módulos reduciría dependencia y errores de arranque.',
    category: 'Formación',
    priority: 'Alta',
    status: 'Implementada',
    author: 'Jefatura de Planta Sur',
    anonymous: false,
    response:
      'Compromiso cumplido: se publicaron 4 módulos, matriz de cobertura por turno y evaluación práctica para todos los relevos del área técnica.',
  },
];

const emptyForm = {
  publicName: '',
  title: '',
  body: '',
  category: 'Operaciones',
  priority: 'Media',
  anonymous: true,
};

function App() {
  const [ideas, setIdeas] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : seededIdeas;
    } catch {
      return seededIdeas;
    }
  });
  const [form, setForm] = useState(emptyForm);
  const [filters, setFilters] = useState({ status: 'Todas', category: 'Todas' });
  const [errors, setErrors] = useState({});
  const [selectedIdea, setSelectedIdea] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
  }, [ideas]);

  const filteredIdeas = useMemo(
    () =>
      ideas.filter(
        (idea) =>
          (filters.status === 'Todas' || idea.status === filters.status) &&
          (filters.category === 'Todas' || idea.category === filters.category),
      ),
    [ideas, filters],
  );

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Escribe un resumen breve y concreto de tu idea.';
    if (form.body.trim().length < 20) nextErrors.body = 'Describe la propuesta en al menos 20 caracteres.';
    if (!form.anonymous && !form.publicName.trim()) nextErrors.publicName = 'Indica el nombre de tu departamento o tu nombre público.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitIdea = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const nextIdea = {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 9),
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
      priority: form.priority,
      status: 'Recibida',
      author: form.anonymous ? 'Anónimo' : form.publicName.trim(),
      anonymous: form.anonymous,
      response:
        'Gracias por confiar en este canal. El equipo de Personas y Mejora Continua revisará esta propuesta en la mesa semanal y publicará un siguiente paso concreto.',
    };
    setIdeas((current) => [nextIdea, ...current]);
    setForm(emptyForm);
    setErrors({});
    setSelectedIdea(nextIdea);
  };

  const metrics = {
    total: ideas.length,
    responded: ideas.filter((idea) => idea.status !== 'Recibida').length,
    anonymous: ideas.filter((idea) => idea.anonymous).length,
  };

  const statusTone = {
    Recibida: 'bg-amber-500/10 text-amber-800 border-amber-500/20',
    'En revision': 'bg-purple-500/10 text-purple-800 border-purple-500/20',
    Aceptada: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/20',
    Implementada: 'bg-orange-500/10 text-orange-850 border-orange-500/20',
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 selection:bg-orange-500/20 selection:text-orange-950">
      <div className="mx-auto max-w-7xl space-y-6">
        
        {/* TEXTILE HEADER */}
        <header className="rounded-3xl border border-orange-900/10 bg-white/70 p-6 shadow-sm backdrop-blur-md">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-orange-500 via-amber-600 to-purple-800 flex items-center justify-center shadow-md">
                  <HeartHandshake className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] font-bold text-orange-700">HILANTIA TEXTILES</p>
                  <h1 className="text-2xl font-black text-purple-950">Buzón de Ideas Colectivas</h1>
                </div>
              </div>
              <p className="max-w-3xl text-sm leading-relaxed text-stone-600">
                Un canal constructivo para proponer mejoras en procesos de manufactura, infraestructura de bienestar, seguridad en planta y capacitación técnica.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 shrink-0">
              <MetricCard icon={MessageSquareText} label="Ideas registradas" value={metrics.total} />
              <MetricCard icon={CheckCircle2} label="Con respuesta" value={metrics.responded} />
              <MetricCard icon={ShieldCheck} label="Envíos anónimos" value={metrics.anonymous} />
            </div>
          </div>
        </header>

        {/* DOUBLE COLUMN LAYOUT */}
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          
          {/* LEFT: SUBMIT IDEA */}
          <form onSubmit={submitIdea} className="card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 border-b border-orange-500/10 pb-4">
              <div className="rounded-lg bg-orange-500/15 p-2 text-orange-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-purple-950">Comparte tu Propuesta</h2>
                <p className="text-xs text-stone-500">Aporte voluntario para tejer una mejor planta.</p>
              </div>
            </div>

            <div className="rounded-2xl bg-stone-100/60 p-4 text-xs text-stone-600 leading-relaxed border border-stone-200/50">
              <p className="font-semibold text-purple-900 mb-1 flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5" />
                Política de Transparencia:
              </p>
              Este buzón está destinado a mejoras operativas y bienestar común. Todas las ideas recibirán un pronunciamiento oficial del comité en la mesa técnica semanal.
            </div>

            <div className="space-y-4">
              <div className="flex gap-2 rounded-xl bg-stone-100 p-1">
                {[
                  [true, 'Propuesta Anónima'],
                  [false, 'Nombre / Área Visible'],
                ].map(([value, label]) => (
                  <button
                    type="button"
                    key={String(value)}
                    onClick={() => setForm((current) => ({ ...current, anonymous: value }))}
                    className={`flex-1 rounded-lg py-2.5 text-xs font-bold transition-all ${
                      form.anonymous === value
                        ? 'bg-purple-950 text-white shadow-sm'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-white/50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {!form.anonymous && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-orange-600" /> Remitente Público
                  </label>
                  <input
                    value={form.publicName}
                    onChange={(event) => setForm((current) => ({ ...current, publicName: event.target.value }))}
                    placeholder="Ej. Juan de Hilandería / Logística Sur"
                    className={`rounded-xl border bg-white px-3.5 py-2.5 text-xs outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500/10 ${
                      errors.publicName ? 'border-rose-500' : 'border-stone-200'
                    }`}
                  />
                  {errors.publicName && <span className="text-[10px] text-rose-500 font-bold">{errors.publicName}</span>}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                  <Hash className="h-3.5 w-3.5 text-orange-600" /> Título de la mejora
                </label>
                <input
                  value={form.title}
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                  placeholder="Ej. Rediseño de perchas para conos ignífugos"
                  className={`rounded-xl border bg-white px-3.5 py-2.5 text-xs outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500/10 ${
                    errors.title ? 'border-rose-500' : 'border-stone-200'
                  }`}
                />
                {errors.title && <span className="text-[10px] text-rose-500 font-bold">{errors.title}</span>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5 text-orange-600" /> Categoría
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs text-stone-700 outline-none focus:border-orange-500 transition"
                  >
                    <option>Operaciones</option>
                    <option>Bienestar</option>
                    <option>Formación</option>
                    <option>Seguridad</option>
                    <option>Calidad</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-orange-600" /> Prioridad Percibida
                  </label>
                  <select
                    value={form.priority}
                    onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value }))}
                    className="rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs text-stone-700 outline-none focus:border-orange-500 transition"
                  >
                    <option>Alta</option>
                    <option>Media</option>
                    <option>Baja</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-stone-700 flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-orange-600" /> Desarrollo de la propuesta
                </label>
                <textarea
                  rows={4}
                  value={form.body}
                  onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))}
                  placeholder="Detalla tu idea: qué problema detectas, cómo se podría solucionar y a quién beneficiará en planta..."
                  className={`rounded-xl border bg-white px-3.5 py-2.5 text-xs outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500/10 resize-none leading-relaxed ${
                    errors.body ? 'border-rose-500' : 'border-stone-200'
                  }`}
                />
                {errors.body && <span className="text-[10px] text-rose-500 font-bold">{errors.body}</span>}
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-orange-600 hover:bg-orange-700 py-3 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Enviar Propuesta al Comité</span>
              </button>
            </div>
          </form>

          {/* RIGHT: TRACKING & LIST */}
          <section className="card rounded-3xl p-6 flex flex-col gap-5 max-h-[720px] overflow-hidden">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-orange-500/10 pb-4 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-purple-950">Bitácora de Propuestas</h2>
                <p className="text-xs text-stone-500 font-medium">Revisa las ideas y compromisos oficiales.</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <select
                  value={filters.status}
                  onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
                  className="rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-[10px] font-bold text-stone-600 outline-none"
                >
                  <option value="Todas">Estados</option>
                  <option>Recibida</option>
                  <option>En revision</option>
                  <option>Aceptada</option>
                  <option>Implementada</option>
                </select>
                <select
                  value={filters.category}
                  onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}
                  className="rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-[10px] font-bold text-stone-600 outline-none"
                >
                  <option value="Todas">Categorías</option>
                  <option>Operaciones</option>
                  <option>Bienestar</option>
                  <option>Formación</option>
                  <option>Seguridad</option>
                  <option>Calidad</option>
                </select>
              </div>
            </div>

            {/* Staggered suggestions scrollable list */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {filteredIdeas.length > 0 ? (
                filteredIdeas.map((idea) => (
                  <button
                    key={idea.id}
                    onClick={() => setSelectedIdea(idea)}
                    className="w-full rounded-2xl border border-stone-200/60 bg-white/80 p-4 text-left hover:border-orange-500/30 transition-all hover:bg-stone-50/40 hover:-translate-y-0.5 shadow-xs flex flex-col gap-2 relative overflow-hidden group"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`rounded-md px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${statusTone[idea.status]}`}>
                          {idea.status}
                        </span>
                        <span className="rounded bg-stone-100 px-2 py-0.5 text-[9px] font-bold text-stone-500">
                          {idea.category}
                        </span>
                      </div>
                      <span className="text-[9px] font-semibold text-stone-400">Prioridad {idea.priority}</span>
                    </div>

                    <h3 className="font-bold text-purple-950 text-sm group-hover:text-orange-700 transition-colors line-clamp-1">
                      {idea.title}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {idea.body}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-orange-600/80 border-t border-stone-100 pt-2">
                      <span>{idea.author}</span>
                      <span className="text-purple-950 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                        Ver Respuesta <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50/50 py-12 text-center flex flex-col items-center justify-center">
                  <CircleAlert className="h-10 w-10 text-stone-400 mb-3" />
                  <p className="font-bold text-purple-950 text-sm">Sin propuestas coincidentes</p>
                  <p className="text-xs text-stone-500 mt-1 max-w-[280px]">Prueba buscando bajo otros filtros de estado o categoría.</p>
                </div>
              )}
            </div>
          </section>
        </section>
      </div>

      {/* DETAIL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedIdea && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-sm">
            <div className="absolute inset-0" onClick={() => setSelectedIdea(null)} />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl border border-stone-200 z-10 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-orange-600">Hilantia Idea Segura</span>
                  <h3 className="mt-1 text-xl font-black text-purple-950 leading-snug">{selectedIdea.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedIdea(null)}
                  className="rounded-lg border border-stone-200 p-2 text-stone-400 hover:text-stone-800"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider">
                <span className={`rounded-md px-2 py-0.5 border ${statusTone[selectedIdea.status]}`}>
                  {selectedIdea.status}
                </span>
                <span className="rounded bg-stone-100 px-2 py-0.5 text-stone-500">{selectedIdea.category}</span>
                <span className="rounded bg-stone-100 px-2 py-0.5 text-stone-500">Prioridad {selectedIdea.priority}</span>
                <span className="rounded bg-stone-100 px-2 py-0.5 text-stone-500">Enviado por: {selectedIdea.author}</span>
              </div>

              <div className="rounded-2xl bg-stone-50 p-4 text-xs text-stone-700 leading-relaxed border border-stone-100">
                <p className="whitespace-pre-wrap">{selectedIdea.body}</p>
              </div>

              <div className="rounded-2xl bg-purple-950 p-4 text-stone-100 border border-purple-900/50">
                <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-orange-400 mb-2">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Compromiso del Comité Técnico</span>
                </div>
                <p className="text-xs leading-relaxed text-stone-200">
                  {selectedIdea.response}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents helper
function MetricCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 shrink-0 flex flex-col justify-between shadow-xs">
      <div className="flex items-center gap-2 text-orange-600 mb-2">
        <Icon size={14} />
        <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">{label}</span>
      </div>
      <p className="text-2xl font-black text-purple-950 leading-tight">{value}</p>
    </div>
  );
}

export default App;
