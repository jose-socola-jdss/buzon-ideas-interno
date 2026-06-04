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

const statusClasses = {
  Recibida: 'status-recibida',
  'En revision': 'status-revision',
  Aceptada: 'status-aceptada',
  Implementada: 'status-implementada',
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
  const [activeTab, setActiveTab] = useState('submit');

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
    setActiveTab('all');
  };

  const metrics = {
    total: ideas.length,
    responded: ideas.filter((idea) => idea.status !== 'Recibida').length,
    anonymous: ideas.filter((idea) => idea.anonymous).length,
  };

  return (
    <div style={{ minHeight: '100vh', padding: '24px 16px 80px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>

        {/* ── HEADER ─────────────────────────── */}
        <header style={{ textAlign: 'center', marginBottom: 32, paddingTop: 16 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 14, userSelect: 'none' }}>
            <svg viewBox="0 0 24 24" style={{ width: 32, height: 32 }} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {/* Interwoven threads / loom design isotype */}
              <path d="M12 2a10 10 0 1 0 10 10" stroke="var(--hl-coral)" />
              <path d="M12 2a10 10 0 0 1 10 10" stroke="var(--hl-coral)" strokeDasharray="3 3" />
              <path d="M12 6a6 6 0 1 1-6 6 6 6 0 0 1 6-6Z" stroke="var(--hl-carbon)" />
              <path d="M12 12h.01" stroke="var(--hl-coral)" strokeWidth="4" />
            </svg>
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="font-heading" style={{ fontSize: 18, fontWeight: 900, letterSpacing: '0.08em', color: 'var(--hl-carbon)', textTransform: 'uppercase', lineHeight: 1 }}>
                  HILANTIA
                </span>
                <span style={{ fontSize: 8, fontWeight: 700, tracking: '0.1em', fontFamily: "'Outfit', sans-serif", background: 'var(--hl-coral)', color: '#fff', padding: '1px 5px', borderRadius: 4 }}>
                  TEXTIL
                </span>
              </div>
              <p className="font-heading" style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--hl-muted)', margin: '2px 0 0' }}>
                Manufactura y Tejidos de Alta Costura
              </p>
            </div>
          </div>
          <h1 className="font-heading" style={{ fontSize: 28, fontWeight: 900, color: 'var(--hl-carbon)', margin: '0 0 8px' }}>
            Buzón de Ideas Colectivas
          </h1>
          <p style={{ fontSize: 13, color: 'var(--hl-muted)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            Un canal constructivo para proponer mejoras en procesos de manufactura, infraestructura de bienestar, seguridad en planta y capacitación técnica.
          </p>

          {/* Metrics row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 24 }}>
            <div className="metric-stat">
              <div className="value">{metrics.total}</div>
              <div className="label">
                <MessageSquareText style={{ width: 10, height: 10, display: 'inline', marginRight: 4 }} />
                Ideas
              </div>
            </div>
            <div className="metric-stat">
              <div className="value">{metrics.responded}</div>
              <div className="label">
                <CheckCircle2 style={{ width: 10, height: 10, display: 'inline', marginRight: 4 }} />
                Respondidas
              </div>
            </div>
            <div className="metric-stat">
              <div className="value">{metrics.anonymous}</div>
              <div className="label">
                <ShieldCheck style={{ width: 10, height: 10, display: 'inline', marginRight: 4 }} />
                Anónimas
              </div>
            </div>
          </div>
        </header>

        {/* ── TABS ────────────────────────────── */}
        <div className="tab-bar" style={{ marginBottom: 24 }}>
          {[
            { key: 'submit', label: 'Enviar Idea' },
            { key: 'all', label: `Todas (${filteredIdeas.length})` },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── TAB CONTENT ─────────────────────── */}
        <AnimatePresence mode="wait">
          {activeTab === 'submit' ? (
            <motion.div
              key="submit"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              <form onSubmit={submitIdea} className="scandi-card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                  <Sparkles style={{ width: 18, height: 18, color: 'var(--hl-coral)' }} />
                  <h2 className="font-heading" style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>Comparte tu Propuesta</h2>
                </div>

                {/* Info box */}
                <div className="info-box" style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--hl-carbon)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Info style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} />
                    Política de Transparencia
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--hl-muted)', lineHeight: 1.7, margin: 0 }}>
                    Este buzón está destinado a mejoras operativas y bienestar común. Todas las ideas recibirán un pronunciamiento oficial del comité en la mesa técnica semanal.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* Anonymous toggle */}
                  <div className="toggle-group">
                    {[
                      [true, 'Propuesta Anónima'],
                      [false, 'Nombre / Área Visible'],
                    ].map(([value, label]) => (
                      <button
                        type="button"
                        key={String(value)}
                        onClick={() => setForm((current) => ({ ...current, anonymous: value }))}
                        className={`toggle-btn ${form.anonymous === value ? 'active' : ''}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Public name field */}
                  {!form.anonymous && (
                    <div>
                      <label className="field-label">
                        <User style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} /> Remitente Público
                      </label>
                      <input
                        value={form.publicName}
                        onChange={(event) => setForm((current) => ({ ...current, publicName: event.target.value }))}
                        placeholder="Ej. Juan de Hilandería / Logística Sur"
                        className={`scandi-input ${errors.publicName ? 'error' : ''}`}
                      />
                      {errors.publicName && <p className="field-error">{errors.publicName}</p>}
                    </div>
                  )}

                  {/* Title */}
                  <div>
                    <label className="field-label">
                      <Hash style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} /> Título de la mejora
                    </label>
                    <input
                      value={form.title}
                      onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                      placeholder="Ej. Rediseño de perchas para conos ignífugos"
                      className={`scandi-input ${errors.title ? 'error' : ''}`}
                    />
                    {errors.title && <p className="field-error">{errors.title}</p>}
                  </div>

                  {/* Category + Priority */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div>
                      <label className="field-label">
                        <Tag style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} /> Categoría
                      </label>
                      <select
                        value={form.category}
                        onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                        className="scandi-input scandi-select"
                      >
                        <option>Operaciones</option>
                        <option>Bienestar</option>
                        <option>Formación</option>
                        <option>Seguridad</option>
                        <option>Calidad</option>
                      </select>
                    </div>
                    <div>
                      <label className="field-label">
                        <Flame style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} /> Prioridad
                      </label>
                      <select
                        value={form.priority}
                        onChange={(event) => setForm((current) => ({ ...current, priority: event.target.value }))}
                        className="scandi-input scandi-select"
                      >
                        <option>Alta</option>
                        <option>Media</option>
                        <option>Baja</option>
                      </select>
                    </div>
                  </div>

                  {/* Body */}
                  <div>
                    <label className="field-label">
                      <FileText style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} /> Desarrollo de la propuesta
                    </label>
                    <textarea
                      rows={4}
                      value={form.body}
                      onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))}
                      placeholder="Detalla tu idea: qué problema detectas, cómo se podría solucionar y a quién beneficiará en planta..."
                      className={`scandi-input ${errors.body ? 'error' : ''}`}
                      style={{ resize: 'none', lineHeight: 1.7 }}
                    />
                    {errors.body && <p className="field-error">{errors.body}</p>}
                  </div>

                  <button type="submit" className="btn-submit">
                    <Send style={{ width: 14, height: 14 }} />
                    Enviar Propuesta al Comité
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2 }}
            >
              {/* Filters */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <select
                  value={filters.status}
                  onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
                  className="scandi-input scandi-select"
                  style={{ flex: '0 1 160px' }}
                >
                  <option value="Todas">Todos los estados</option>
                  <option>Recibida</option>
                  <option>En revision</option>
                  <option>Aceptada</option>
                  <option>Implementada</option>
                </select>
                <select
                  value={filters.category}
                  onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}
                  className="scandi-input scandi-select"
                  style={{ flex: '0 1 160px' }}
                >
                  <option value="Todas">Todas las categorías</option>
                  <option>Operaciones</option>
                  <option>Bienestar</option>
                  <option>Formación</option>
                  <option>Seguridad</option>
                  <option>Calidad</option>
                </select>
              </div>

              {/* Ideas list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filteredIdeas.length > 0 ? (
                  filteredIdeas.map((idea, idx) => (
                    <motion.div
                      key={idea.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <button
                        type="button"
                        className="idea-card"
                        onClick={() => setSelectedIdea(idea)}
                      >
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                          <span className={`status-pill ${statusClasses[idea.status]}`}>{idea.status}</span>
                          <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--hl-muted)', background: 'var(--hl-bg)', padding: '2px 8px', borderRadius: 4 }}>
                            {idea.category}
                          </span>
                          <span style={{ fontSize: 10, color: 'var(--hl-muted)', marginLeft: 'auto' }}>
                            Prioridad {idea.priority}
                          </span>
                        </div>
                        <h3 className="font-heading" style={{ fontSize: 15, fontWeight: 700, color: 'var(--hl-carbon)', margin: '0 0 4px', lineHeight: 1.4 }}>
                          {idea.title}
                        </h3>
                        <p style={{ fontSize: 12, color: 'var(--hl-muted)', lineHeight: 1.6, margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {idea.body}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--hl-border)', paddingTop: 8 }}>
                          <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--hl-coral)' }}>
                            {idea.author}
                          </span>
                          <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--hl-carbon)', display: 'flex', alignItems: 'center', gap: 4 }}>
                            Ver respuesta <ChevronRight style={{ width: 12, height: 12 }} />
                          </span>
                        </div>
                      </button>
                    </motion.div>
                  ))
                ) : (
                  <div className="empty-state">
                    <CircleAlert style={{ width: 32, height: 32, color: 'var(--hl-muted)', opacity: 0.4, margin: '0 auto 12px' }} />
                    <p className="font-heading" style={{ fontSize: 16, fontWeight: 700, color: 'var(--hl-carbon)' }}>Sin propuestas coincidentes</p>
                    <p style={{ fontSize: 12, color: 'var(--hl-muted)', marginTop: 4 }}>Prueba buscando bajo otros filtros de estado o categoría.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── DETAIL MODAL ─────────────────────── */}
      <AnimatePresence>
        {selectedIdea && (
          <div className="modal-backdrop" onClick={() => setSelectedIdea(null)}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="modal-panel"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--hl-border)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--hl-coral)', margin: '0 0 6px' }}>
                    Hilantia Idea Segura
                  </p>
                  <h3 className="font-heading" style={{ fontSize: 20, fontWeight: 800, color: 'var(--hl-carbon)', margin: 0, lineHeight: 1.3 }}>
                    {selectedIdea.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIdea(null)}
                  style={{ background: 'var(--hl-bg)', border: '1px solid var(--hl-border)', borderRadius: 8, padding: 8, cursor: 'pointer', color: 'var(--hl-muted)', flexShrink: 0 }}
                >
                  <X style={{ width: 16, height: 16 }} />
                </button>
              </div>

              {/* Body */}
              <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Metadata pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <span className={`status-pill ${statusClasses[selectedIdea.status]}`}>{selectedIdea.status}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--hl-muted)', background: 'var(--hl-bg)', padding: '3px 10px', borderRadius: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {selectedIdea.category}
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--hl-muted)', background: 'var(--hl-bg)', padding: '3px 10px', borderRadius: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Prioridad {selectedIdea.priority}
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--hl-muted)', background: 'var(--hl-bg)', padding: '3px 10px', borderRadius: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {selectedIdea.author}
                  </span>
                </div>

                {/* Idea content */}
                <div className="info-box">
                  <p style={{ fontSize: 13, color: 'var(--hl-carbon)', lineHeight: 1.8, margin: 0, whiteSpace: 'pre-wrap' }}>
                    {selectedIdea.body}
                  </p>
                </div>

                {/* Committee response */}
                <div className="response-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                    <Sparkles style={{ width: 13, height: 13, color: 'var(--hl-coral)' }} />
                    <span className="font-heading" style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--hl-coral)' }}>
                      Compromiso del Comité Técnico
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: '#d4d4d4', lineHeight: 1.7, margin: 0 }}>
                    {selectedIdea.response}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <footer className="py-8 text-center text-sm border-t mt-12" style={{ borderColor: 'rgba(0,0,0,0.06)', backgroundColor: 'transparent' }}>
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ color: 'var(--hl-muted)' }}>&copy; {new Date().getFullYear()} Hilantia Textil. Todos los derechos reservados.</p>
          <div className="footer-dev">
            <span>Desarrollado por</span>
            <a href="https://jose-socola-jdss.github.io/blyp/" className="footer-logo-link" aria-label="Ir a Blyp">
              <img src="./blyp_logotipo.svg" alt="Blyp Logo" className="footer-logo" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
