
const { useState, useEffect, useRef } = React;

// ══════════════════════════════════════════════════════
//  LOGIN SCREEN
// ══════════════════════════════════════════════════════
const AdminLogin = ({ onLogin }) => {
  const company = useCompany();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');

  const submit = (e) => {
    e && e.preventDefault();
    if (email.trim().toLowerCase() === company.adminEmail.toLowerCase() && pw === company.adminPassword) {
      setAuthed(true);
      onLogin();
    } else {
      setErr('Identifiants invalides');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: '24px' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', letterSpacing: '4px', color: '#F0EEE8' }}>
            {company.name}
          </div>
          <div style={{ width: '40px', height: '1px', background: '#C9A84C', margin: '14px auto' }}></div>
          <p style={{ color: 'var(--muted)', fontSize: '11px', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: 'var(--font-ui)' }}>Espace administrateur</p>
        </div>

        <form onSubmit={submit} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '4px', padding: '36px 32px' }}>
          <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '26px', color: '#F0EEE8', marginBottom: '24px', letterSpacing: '1px' }}>
            Connexion
          </h2>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ color: 'var(--muted)', fontSize: '9px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-ui)', display: 'block', marginBottom: '8px' }}>Email</label>
            <input value={email} onChange={e => { setEmail(e.target.value); setErr(''); }} type="email" className="lux-input" placeholder="admin@votreagence.fr" autoFocus />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ color: 'var(--muted)', fontSize: '9px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-ui)', display: 'block', marginBottom: '8px' }}>Mot de passe</label>
            <input value={pw} onChange={e => { setPw(e.target.value); setErr(''); }} type="password" className="lux-input" placeholder="••••••••" />
          </div>

          {err && (
            <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444', fontSize: '12px', padding: '10px 14px', borderRadius: '2px', marginBottom: '18px', fontFamily: 'var(--font-ui)' }}>
              {err}
            </div>
          )}

          <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
            Se connecter
          </button>

          <div style={{ marginTop: '24px', padding: '14px', background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.12)', borderRadius: '2px' }}>
            <p style={{ color: 'var(--muted)', fontSize: '10px', fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
              Démo : <span style={{ color: '#C9A84C' }}>{company.adminEmail}</span> / <span style={{ color: '#C9A84C' }}>{company.adminPassword}</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════
//  SIDEBAR
// ══════════════════════════════════════════════════════
const AdminSideNav = ({ active, setActive, items, onBack, onLogout, company }) => (
  <div style={{ width: '240px', flexShrink: 0, background: '#08080D', borderRight: '1px solid rgba(255,255,255,0.05)', minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0 }}>
    <div style={{ padding: '28px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div onClick={onBack} style={{ cursor: 'pointer' }}>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '20px', letterSpacing: '3px', color: '#F0EEE8' }}>{company.name}</div>
        <div style={{ color: 'var(--muted)', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '2px', fontFamily: 'var(--font-ui)' }}>Administration</div>
      </div>
    </div>
    <nav style={{ padding: '16px 12px', flex: 1 }}>
      {items.map(item => (
        <button key={item.id} className="side-item" onClick={() => setActive(item.id)}
          style={{ width: '100%', background: active === item.id ? 'rgba(201,168,76,0.08)' : 'transparent', border: `1px solid ${active === item.id ? 'rgba(201,168,76,0.22)' : 'transparent'}`, color: active === item.id ? '#C9A84C' : 'var(--muted)', padding: '10px 14px', borderRadius: '3px', cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: '12px', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2px', letterSpacing: '0.3px', transition: 'all 0.15s' }}>
          <span style={{ opacity: 0.6, fontSize: '13px' }}>{item.icon}</span>
          <span style={{ flex: 1 }}>{item.label}</span>
          {item.badge > 0 && (
            <span style={{ background: '#C9A84C', color: '#0A0A0F', fontSize: '9px', fontWeight: 700, padding: '2px 6px', borderRadius: '10px', fontFamily: 'var(--font-mono)' }}>{item.badge}</span>
          )}
        </button>
      ))}
    </nav>
    <div style={{ padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <button onClick={onBack} className="side-item" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.06)', color: 'var(--muted)', padding: '8px 12px', borderRadius: '3px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', textAlign: 'left', letterSpacing: '0.3px' }}>
        ↗ Voir le site public
      </button>
      <button onClick={onLogout} style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.18)', color: '#EF4444', padding: '8px 12px', borderRadius: '3px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', textAlign: 'left', letterSpacing: '0.3px', opacity: 0.8 }}>
        ⤴ Déconnexion
      </button>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════
//  STAT CARD
// ══════════════════════════════════════════════════════
const DashStat = ({ label, value, accent, mono = true }) => (
  <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '24px 22px' }}>
    <p style={{ color: 'var(--muted)', fontSize: '9px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-ui)', marginBottom: '14px' }}>{label}</p>
    <div className={mono ? 'price-mono' : ''} style={{ fontSize: '36px', fontWeight: 500, color: accent || '#F0EEE8', lineHeight: 1, fontFamily: mono ? 'var(--font-mono)' : 'Bebas Neue, sans-serif', letterSpacing: '-0.5px' }}>{value}</div>
  </div>
);

// ══════════════════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════════════════
const useToast = () => {
  const [toast, setToast] = useState(null);
  const show = (msg, kind = 'success') => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 2400);
  };
  const Toast = () => toast ? (
    <div style={{ position: 'fixed', bottom: '32px', right: '32px', background: toast.kind === 'success' ? 'rgba(34,197,94,0.95)' : 'rgba(239,68,68,0.95)', color: '#fff', padding: '14px 22px', borderRadius: '3px', fontFamily: 'var(--font-ui)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.3px', boxShadow: '0 12px 32px rgba(0,0,0,0.4)', zIndex: 1000, animation: 'fadeIn 0.2s ease' }}>
      {toast.msg}
    </div>
  ) : null;
  return [show, Toast];
};

// ══════════════════════════════════════════════════════
//  VEHICLE FORM
// ══════════════════════════════════════════════════════
const slugify = (s) => s.toString().toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const emptyVehicle = {
  brand: '', model: '', category: 'supercar', city: 'lyon',
  price: '', priceWeek: '', year: new Date().getFullYear(),
  seats: 2, transmission: 'Automatique', fuel: 'Essence', power: '',
  image: '', description: '',
  specs: { '0–100 km/h': '', 'Vitesse max': '', 'Moteur': '', 'Couple': '', 'Boîte': '', 'Traction': '' },
  available: true, featured: false,
};

const Field = ({ label, children, span = 1, required }) => (
  <div style={{ gridColumn: `span ${span}` }}>
    <label style={{ color: 'var(--muted)', fontSize: '9px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-ui)', display: 'block', marginBottom: '8px' }}>
      {label} {required && <span style={{ color: '#C9A84C' }}>*</span>}
    </label>
    {children}
  </div>
);

const VehicleForm = ({ initial, onSave, onCancel, showToast }) => {
  const [v, setV] = useState(() => ({ ...emptyVehicle, ...(initial || {}) }));
  const [touched, setTouched] = useState(false);

  const set = (k, val) => setV(s => ({ ...s, [k]: val }));
  const setSpec = (k, val) => setV(s => ({ ...s, specs: { ...s.specs, [k]: val } }));

  const isValid = v.brand && v.model && v.price;

  const handleSave = () => {
    setTouched(true);
    if (!isValid) {
      showToast('Marque, modèle et prix sont obligatoires', 'error');
      return;
    }
    const slug = v.slug || `${slugify(v.brand)}-${slugify(v.model)}-${v.city}`;
    const payload = {
      ...v,
      slug,
      price: parseInt(v.price, 10) || 0,
      priceWeek: parseInt(v.priceWeek, 10) || (parseInt(v.price, 10) * 6),
      year: parseInt(v.year, 10) || new Date().getFullYear(),
      seats: parseInt(v.seats, 10) || 2,
      image: v.image || `https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80`,
      rating: v.rating || 5.0,
      reviews: v.reviews || 0,
      tags: v.tags || [v.category],
      agency: v.agency || loadCompany().name,
      agencySlug: v.agencySlug || slugify(loadCompany().name),
    };
    onSave(payload);
  };

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '32px 36px' }}>
      {/* Identity */}
      <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '20px', textTransform: 'uppercase' }}>Identité</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px', marginBottom: '32px' }}>
        <Field label="Marque" required>
          <input value={v.brand} onChange={e => set('brand', e.target.value)} className="lux-input" placeholder="Ferrari" style={{ borderColor: touched && !v.brand ? 'rgba(239,68,68,0.4)' : undefined }} />
        </Field>
        <Field label="Modèle" required>
          <input value={v.model} onChange={e => set('model', e.target.value)} className="lux-input" placeholder="SF90 Stradale" style={{ borderColor: touched && !v.model ? 'rgba(239,68,68,0.4)' : undefined }} />
        </Field>
        <Field label="Année">
          <input type="number" value={v.year} onChange={e => set('year', e.target.value)} className="lux-input" placeholder="2023" />
        </Field>
        <Field label="Catégorie">
          <select value={v.category} onChange={e => set('category', e.target.value)} className="lux-input">
            {CATEGORIES.map(c => <option key={c.slug} value={c.slug} style={{ background: '#111118' }}>{c.label}</option>)}
          </select>
        </Field>
        <Field label="Ville">
          <select value={v.city} onChange={e => set('city', e.target.value)} className="lux-input">
            {CITIES.map(c => <option key={c.slug} value={c.slug} style={{ background: '#111118' }}>{c.name}</option>)}
          </select>
        </Field>
      </div>

      {/* Photo upload */}
      <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '20px', textTransform: 'uppercase' }}>Photo du véhicule</h3>
      <div style={{ marginBottom: '32px' }}>
        <input
          type="file"
          id="vehicle-photo-input"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={e => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            if (file.size > 4 * 1024 * 1024) {
              alert('Image trop lourde (max 4 Mo). Compressez-la avant import.');
              e.target.value = '';
              return;
            }
            const reader = new FileReader();
            reader.onload = ev => set('image', ev.target.result);
            reader.readAsDataURL(file);
            e.target.value = '';
          }}
        />
        {v.image ? (
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <div style={{ width: '280px', height: '180px', overflow: 'hidden', borderRadius: '3px', background: '#060610', border: '1px solid var(--border)', flexShrink: 0 }}>
              <img src={v.image} alt="Aperçu" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1, paddingTop: '4px' }}>
              <p style={{ color: 'var(--muted)', fontSize: '12px', lineHeight: 1.7, marginBottom: '14px', fontFamily: 'var(--font-ui)' }}>
                Cette photo sera affichée sur la fiche véhicule et dans le catalogue. Format recommandé : 1600×1000 px, JPEG ou WebP, moins de 1&nbsp;Mo.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => document.getElementById('vehicle-photo-input').click()}
                  style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.3)', color: '#C9A84C', padding: '10px 18px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Remplacer
                </button>
                <button type="button" onClick={() => set('image', '')}
                  style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--muted)', padding: '10px 18px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Retirer
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => document.getElementById('vehicle-photo-input').click()}
            onDragOver={e => { e.preventDefault(); e.currentTarget.style.borderColor = '#C9A84C'; e.currentTarget.style.background = 'rgba(201,168,76,0.04)'; }}
            onDragLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.015)'; }}
            onDrop={e => {
              e.preventDefault();
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.015)';
              const file = e.dataTransfer.files && e.dataTransfer.files[0];
              if (!file || !file.type.startsWith('image/')) return;
              if (file.size > 4 * 1024 * 1024) { alert('Image trop lourde (max 4 Mo).'); return; }
              const reader = new FileReader();
              reader.onload = ev => set('image', ev.target.result);
              reader.readAsDataURL(file);
            }}
            style={{ width: '100%', minHeight: '160px', background: 'rgba(255,255,255,0.015)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '3px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '32px', transition: 'all 0.2s' }}>
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#C9A84C" strokeWidth="1.2">
              <rect x="4" y="6" width="26" height="22" rx="1" />
              <circle cx="11" cy="13" r="2.2" />
              <path d="M4 24l8-7 6 5 4-3 8 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '17px', letterSpacing: '1.5px', color: '#F0EEE8' }}>Importer une photo</div>
            <div style={{ color: 'var(--muted)', fontSize: '12px', fontFamily: 'var(--font-ui)' }}>Cliquez ou glissez-déposez · JPEG, PNG, WebP · max 4 Mo</div>
          </button>
        )}
      </div>

      {/* Pricing */}
      <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '20px', textTransform: 'uppercase' }}>Tarification</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px', marginBottom: '32px' }}>
        <Field label="Prix / jour (€)" required>
          <input type="number" value={v.price} onChange={e => set('price', e.target.value)} className="lux-input" placeholder="1800" style={{ borderColor: touched && !v.price ? 'rgba(239,68,68,0.4)' : undefined }} />
        </Field>
        <Field label="Prix / semaine (€)">
          <input type="number" value={v.priceWeek} onChange={e => set('priceWeek', e.target.value)} className="lux-input" placeholder="10500" />
        </Field>
        <Field label="Disponible">
          <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
            <button onClick={() => set('available', true)} type="button" style={{ flex: 1, background: v.available ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${v.available ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.08)'}`, color: v.available ? '#22C55E' : 'var(--muted)', padding: '10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', fontWeight: 600, letterSpacing: '0.5px' }}>Oui</button>
            <button onClick={() => set('available', false)} type="button" style={{ flex: 1, background: !v.available ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.03)', border: `1px solid ${!v.available ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.08)'}`, color: !v.available ? '#EF4444' : 'var(--muted)', padding: '10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', fontWeight: 600, letterSpacing: '0.5px' }}>Non</button>
          </div>
        </Field>
      </div>

      {/* Specs */}
      <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '20px', textTransform: 'uppercase' }}>Caractéristiques</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px', marginBottom: '20px' }}>
        <Field label="Puissance"><input value={v.power} onChange={e => set('power', e.target.value)} className="lux-input" placeholder="1000 ch" /></Field>
        <Field label="Boîte de vitesses"><input value={v.transmission} onChange={e => set('transmission', e.target.value)} className="lux-input" /></Field>
        <Field label="Carburant">
          <select value={v.fuel} onChange={e => set('fuel', e.target.value)} className="lux-input">
            {['Essence','Diesel','Hybride','Électrique'].map(f => <option key={f} value={f} style={{ background: '#111118' }}>{f}</option>)}
          </select>
        </Field>
        <Field label="Places"><input type="number" value={v.seats} onChange={e => set('seats', e.target.value)} className="lux-input" /></Field>
        <Field label="0–100 km/h"><input value={v.specs['0–100 km/h']} onChange={e => setSpec('0–100 km/h', e.target.value)} className="lux-input" placeholder="2.5 s" /></Field>
        <Field label="Vitesse max"><input value={v.specs['Vitesse max']} onChange={e => setSpec('Vitesse max', e.target.value)} className="lux-input" placeholder="340 km/h" /></Field>
        <Field label="Moteur"><input value={v.specs['Moteur']} onChange={e => setSpec('Moteur', e.target.value)} className="lux-input" placeholder="V8 + 3 élec." /></Field>
        <Field label="Couple"><input value={v.specs['Couple']} onChange={e => setSpec('Couple', e.target.value)} className="lux-input" placeholder="800 Nm" /></Field>
        <Field label="Traction"><input value={v.specs['Traction']} onChange={e => setSpec('Traction', e.target.value)} className="lux-input" placeholder="4RM" /></Field>
      </div>

      {/* Description */}
      <div style={{ marginBottom: '32px' }}>
        <Field label="Description">
          <textarea value={v.description} onChange={e => set('description', e.target.value)} rows={4} className="lux-input" placeholder="Décrivez le véhicule, son histoire, ses points forts…" style={{ resize: 'vertical' }} />
        </Field>
      </div>

      {/* Featured */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px', background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.12)', borderRadius: '3px', marginBottom: '32px' }}>
        <div>
          <div style={{ color: '#F0EEE8', fontSize: '13px', fontFamily: 'var(--font-ui)', fontWeight: 500, marginBottom: '3px' }}>Mettre en avant sur la page d'accueil</div>
          <div style={{ color: 'var(--muted)', fontSize: '11px' }}>Ce véhicule apparaîtra dans la section "Véhicules d'exception"</div>
        </div>
        <button type="button" onClick={() => set('featured', !v.featured)} style={{ width: '46px', height: '24px', borderRadius: '12px', background: v.featured ? '#C9A84C' : 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', position: 'relative', flexShrink: 0 }}>
          <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '3px', left: v.featured ? '25px' : '3px', boxShadow: '0 1px 3px rgba(0,0,0,0.3)', transition: 'left 0.25s cubic-bezier(0.16,1,0.3,1)' }} />
        </button>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <button onClick={onCancel} className="btn-ghost" type="button">Annuler</button>
        <button onClick={handleSave} className="btn-gold" type="button">
          {initial?.id ? 'Enregistrer les modifications' : 'Créer le véhicule'}
        </button>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════
//  ADMIN (single-tenant)
// ══════════════════════════════════════════════════════
const AdminPage = ({ route, navigate }) => {
  const [authed, setAuthState] = useState(isAuthed());
  const [section, setSection] = useState('overview');
  const [editingId, setEditingId] = useState(null);
  const [creating, setCreating] = useState(false);
  const [confirmDel, setConfirmDel] = useState(null);
  const cars = useCars();
  const company = useCompany();
  const [showToast, Toast] = useToast();

  if (!authed) return <AdminLogin onLogin={() => setAuthState(true)} />;

  const logout = () => { setAuthed(false); setAuthState(false); };

  const navItems = [
    { id: 'overview', icon: '◈', label: 'Tableau de bord' },
    { id: 'vehicles', icon: '◆', label: 'Mes véhicules', badge: cars.length },
    { id: 'new',      icon: '+', label: 'Ajouter un véhicule' },
    { id: 'settings', icon: '◎', label: 'Paramètres' },
  ];

  // CRUD
  const createCar = (payload) => {
    const id = Math.max(0, ...MOCK_CARS.map(c => c.id)) + 1;
    MOCK_CARS.unshift({ id, ...payload });
    persistCars();
    showToast('Véhicule créé');
    setCreating(false);
    setSection('vehicles');
  };
  const updateCar = (id, payload) => {
    const idx = MOCK_CARS.findIndex(c => c.id === id);
    if (idx >= 0) MOCK_CARS[idx] = { ...MOCK_CARS[idx], ...payload, id };
    persistCars();
    showToast('Modifications enregistrées');
    setEditingId(null);
    setSection('vehicles');
  };
  const deleteCar = (id) => {
    const idx = MOCK_CARS.findIndex(c => c.id === id);
    if (idx >= 0) MOCK_CARS.splice(idx, 1);
    persistCars();
    showToast('Véhicule supprimé');
    setConfirmDel(null);
  };
  const toggleAvail = (id) => {
    const idx = MOCK_CARS.findIndex(c => c.id === id);
    if (idx >= 0) MOCK_CARS[idx] = { ...MOCK_CARS[idx], available: !MOCK_CARS[idx].available };
    persistCars();
  };
  const duplicateCar = (id) => {
    const c = MOCK_CARS.find(x => x.id === id);
    if (!c) return;
    const newId = Math.max(0, ...MOCK_CARS.map(c => c.id)) + 1;
    MOCK_CARS.unshift({ ...c, id: newId, slug: c.slug + '-copie', model: c.model + ' (copie)', featured: false });
    persistCars();
    showToast('Véhicule dupliqué');
  };

  // ── OVERVIEW ──────────────────────────────────────────
  const renderOverview = () => {
    const featured = cars.filter(c => c.featured).length;
    const available = cars.filter(c => c.available).length;
    const avgPrice = cars.length ? Math.round(cars.reduce((s, c) => s + c.price, 0) / cars.length) : 0;

    return (
      <div>
        <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', marginBottom: '6px', color: '#F0EEE8', letterSpacing: '1px' }}>Tableau de bord</h1>
        <p style={{ color: 'var(--muted)', fontSize: '12px', fontFamily: 'var(--font-ui)', marginBottom: '36px' }}>Bienvenue · {company.name}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '40px' }}>
          <DashStat label="Véhicules" value={cars.length} accent="#C9A84C" />
          <DashStat label="Disponibles" value={available} accent="#22C55E" />
          <DashStat label="Mis en avant" value={featured} />
          <DashStat label="Prix moyen / j" value={`${avgPrice.toLocaleString('fr-FR')} €`} />
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '40px' }}>
          <button onClick={() => { setCreating(true); setSection('new'); }}
            style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.04))', border: '1px solid rgba(201,168,76,0.25)', borderRadius: '3px', padding: '28px 28px', textAlign: 'left', cursor: 'pointer', transition: 'transform 0.15s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '24px', color: '#C9A84C', letterSpacing: '1px', marginBottom: '4px' }}>+ Nouveau véhicule</div>
            <div style={{ color: 'var(--muted)', fontSize: '12px', fontFamily: 'var(--font-ui)' }}>Ajoutez une annonce à votre catalogue en quelques minutes</div>
          </button>
          <button onClick={() => navigate({ page: 'home', city: 'lyon' })}
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '28px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '24px', color: '#F0EEE8', letterSpacing: '1px', marginBottom: '4px' }}>↗ Voir le site public</div>
            <div style={{ color: 'var(--muted)', fontSize: '12px', fontFamily: 'var(--font-ui)' }}>Aperçu de votre catalogue tel que vu par vos clients</div>
          </button>
        </div>

        {/* Recent vehicles */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '24px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <p style={{ color: 'var(--muted)', fontSize: '9px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-ui)' }}>Derniers ajoutés</p>
            <button onClick={() => setSection('vehicles')} style={{ background: 'none', border: 'none', color: '#C9A84C', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', letterSpacing: '0.5px' }}>Tout voir →</button>
          </div>
          {cars.slice(0, 5).map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ width: '60px', height: '40px', overflow: 'hidden', borderRadius: '2px', flexShrink: 0, background: '#060610' }}>
                <img src={c.image} alt={c.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '15px', color: '#F0EEE8', letterSpacing: '0.5px' }}>{c.brand} {c.model}</span>
                <div style={{ color: 'var(--muted)', fontSize: '11px', marginTop: '2px' }}>{c.city.charAt(0).toUpperCase() + c.city.slice(1)} · {c.category}</div>
              </div>
              <span className="price-mono" style={{ color: '#C9A84C', fontSize: '14px', fontWeight: 500 }}>{c.price.toLocaleString('fr-FR')} €/j</span>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.available ? '#22C55E' : '#EF4444', flexShrink: 0 }}></span>
            </div>
          ))}
          {cars.length === 0 && (
            <p style={{ color: 'var(--muted)', fontSize: '13px', textAlign: 'center', padding: '32px 0' }}>Aucun véhicule. Cliquez sur "Nouveau véhicule" pour démarrer.</p>
          )}
        </div>
      </div>
    );
  };

  // ── VEHICLES LIST ─────────────────────────────────────
  const renderVehicles = () => {
    if (editingId) {
      const car = cars.find(c => c.id === editingId);
      return (
        <div>
          <button onClick={() => setEditingId(null)} style={{ background: 'none', border: 'none', color: '#C9A84C', cursor: 'pointer', fontSize: '10px', fontFamily: 'var(--font-ui)', letterSpacing: '1.5px', marginBottom: '12px', padding: 0, textTransform: 'uppercase' }}>← Mes véhicules</button>
          <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', marginBottom: '4px', color: '#F0EEE8' }}>Modifier — {car.brand} {car.model}</h1>
          <p style={{ color: 'var(--muted)', fontSize: '12px', marginBottom: '28px' }}>ID #{car.id}</p>
          <VehicleForm initial={car} onSave={p => updateCar(car.id, p)} onCancel={() => setEditingId(null)} showToast={showToast} />
        </div>
      );
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', letterSpacing: '1px' }}>Mes véhicules <span style={{ color: 'var(--muted)', fontSize: '20px', fontFamily: 'var(--font-mono)', marginLeft: '8px' }}>({cars.length})</span></h1>
          <button className="btn-gold" onClick={() => { setCreating(true); setSection('new'); }}>+ Nouveau véhicule</button>
        </div>

        {cars.length === 0 ? (
          <div style={{ background: 'var(--surface)', border: '1px dashed var(--border)', borderRadius: '3px', padding: '96px', textAlign: 'center' }}>
            <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', color: 'rgba(240,238,232,0.25)', letterSpacing: '1px', marginBottom: '12px' }}>Aucun véhicule</p>
            <p style={{ color: 'var(--muted)', fontSize: '13px', marginBottom: '24px' }}>Commencez par ajouter votre premier véhicule</p>
            <button className="btn-gold" onClick={() => { setCreating(true); setSection('new'); }}>+ Ajouter un véhicule</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {cars.map(c => (
              <div key={c.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '20px', transition: 'border-color 0.15s' }}
                onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'}
                onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{ width: '100px', height: '64px', overflow: 'hidden', borderRadius: '2px', flexShrink: 0, background: '#060610' }}>
                  <img src={c.image} alt={c.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', color: '#F0EEE8', letterSpacing: '0.5px' }}>{c.brand} {c.model}</span>
                    {c.featured && <Badge variant="gold">À la une</Badge>}
                    <Badge variant={c.available ? 'green' : 'red'}>{c.available ? 'Disponible' : 'Indisponible'}</Badge>
                  </div>
                  <div style={{ color: 'var(--muted)', fontSize: '11px', fontFamily: 'var(--font-ui)' }}>
                    {c.city.charAt(0).toUpperCase() + c.city.slice(1)} · {CATEGORIES.find(x => x.slug === c.category)?.label || c.category} · {c.year} · {c.power}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div className="price-mono" style={{ fontSize: '18px', fontWeight: 500, color: '#C9A84C' }}>{c.price.toLocaleString('fr-FR')} €</div>
                  <div style={{ color: 'var(--muted)', fontSize: '10px' }}>par jour</div>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                  <button onClick={() => toggleAvail(c.id)} title={c.available ? 'Marquer indisponible' : 'Marquer disponible'} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--muted)', padding: '7px 10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)' }}>
                    {c.available ? '⏸' : '▶'}
                  </button>
                  <button onClick={() => duplicateCar(c.id)} title="Dupliquer" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--muted)', padding: '7px 10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)' }}>⎘</button>
                  <button onClick={() => setEditingId(c.id)} className="btn-ghost" style={{ padding: '7px 14px' }}>Modifier</button>
                  <button onClick={() => setConfirmDel(c)} style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.18)', color: '#EF4444', padding: '7px 10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)' }}>Suppr.</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // ── NEW VEHICLE ───────────────────────────────────────
  const renderNew = () => (
    <div>
      <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', marginBottom: '6px', color: '#F0EEE8', letterSpacing: '1px' }}>Nouveau véhicule</h1>
      <p style={{ color: 'var(--muted)', fontSize: '12px', fontFamily: 'var(--font-ui)', marginBottom: '32px' }}>Renseignez les informations ci-dessous pour publier votre annonce.</p>
      <VehicleForm onSave={createCar} onCancel={() => setSection('vehicles')} showToast={showToast} />
    </div>
  );

  // ── SETTINGS ──────────────────────────────────────────
  const renderSettings = () => <SettingsPanel showToast={showToast} />;

  const renderMain = () => {
    if (section === 'overview') return renderOverview();
    if (section === 'vehicles') return renderVehicles();
    if (section === 'new') return renderNew();
    if (section === 'settings') return renderSettings();
    return null;
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <AdminSideNav active={section} setActive={(s) => { setEditingId(null); setSection(s); }} items={navItems} company={company} onBack={() => navigate({ page: 'home', city: 'lyon' })} onLogout={logout} />
      <main style={{ flex: 1, padding: '48px 56px', overflowY: 'auto' }}>{renderMain()}</main>
      <Toast />

      {/* Delete confirmation modal */}
      {confirmDel && (
        <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) setConfirmDel(null); }}>
          <div className="modal-box" style={{ width: '440px' }}>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '24px', color: '#F0EEE8', marginBottom: '10px', letterSpacing: '0.5px' }}>Supprimer ce véhicule ?</h2>
            <p style={{ color: 'var(--muted)', fontSize: '13px', fontFamily: 'var(--font-ui)', lineHeight: 1.7, marginBottom: '24px' }}>
              <strong style={{ color: '#F0EEE8' }}>{confirmDel.brand} {confirmDel.model}</strong> sera définitivement retiré de votre catalogue. Cette action est irréversible.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setConfirmDel(null)} className="btn-ghost">Annuler</button>
              <button onClick={() => deleteCar(confirmDel.id)} className="btn-danger" style={{ padding: '10px 20px' }}>Supprimer définitivement</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════
//  SETTINGS PANEL
// ══════════════════════════════════════════════════════
const SettingsPanel = ({ showToast }) => {
  const [c, setC] = useState(loadCompany);
  const set = (k, v) => setC(s => ({ ...s, [k]: v }));

  const save = () => {
    saveCompany(c);
    showToast('Paramètres enregistrés');
  };

  const reset = () => {
    if (!confirm('Réinitialiser le catalogue à l\'exemple par défaut ? Cette action effacera tous vos véhicules personnalisés.')) return;
    try {
      localStorage.removeItem('luxdrive_cars_v1');
      window.location.reload();
    } catch (e) {}
  };

  return (
    <div>
      <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', marginBottom: '6px', color: '#F0EEE8', letterSpacing: '1px' }}>Paramètres</h1>
      <p style={{ color: 'var(--muted)', fontSize: '12px', fontFamily: 'var(--font-ui)', marginBottom: '32px' }}>Personnalisez les informations de votre agence.</p>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '32px 36px', marginBottom: '20px' }}>
        <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '20px', textTransform: 'uppercase' }}>Identité</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px', marginBottom: '20px' }}>
          <Field label="Nom de l'agence">
            <input value={c.name} onChange={e => set('name', e.target.value)} className="lux-input" />
          </Field>
          <Field label="Slogan">
            <input value={c.tagline} onChange={e => set('tagline', e.target.value)} className="lux-input" />
          </Field>
          <Field label="Ville principale">
            <input value={c.city} onChange={e => set('city', e.target.value)} className="lux-input" />
          </Field>
          <Field label="Adresse">
            <input value={c.address} onChange={e => set('address', e.target.value)} className="lux-input" />
          </Field>
        </div>

        <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '20px', textTransform: 'uppercase' }}>Contact</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
          <Field label="Email">
            <input type="email" value={c.email} onChange={e => set('email', e.target.value)} className="lux-input" />
          </Field>
          <Field label="Téléphone">
            <input value={c.phone} onChange={e => set('phone', e.target.value)} className="lux-input" />
          </Field>
        </div>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '3px', padding: '32px 36px', marginBottom: '20px' }}>
        <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '18px', letterSpacing: '2px', color: '#C9A84C', marginBottom: '8px', textTransform: 'uppercase' }}>Identifiants administrateur</h3>
        <p style={{ color: 'var(--muted)', fontSize: '11px', marginBottom: '20px', fontFamily: 'var(--font-ui)', lineHeight: 1.6 }}>
          Modifiez les identifiants utilisés pour vous connecter à l'espace administrateur.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
          <Field label="Email admin">
            <input type="email" value={c.adminEmail} onChange={e => set('adminEmail', e.target.value)} className="lux-input" />
          </Field>
          <Field label="Mot de passe">
            <input type="text" value={c.adminPassword} onChange={e => set('adminPassword', e.target.value)} className="lux-input" />
          </Field>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
        <button onClick={reset} style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.18)', color: '#EF4444', padding: '11px 20px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px', fontFamily: 'var(--font-ui)', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
          Réinitialiser le catalogue
        </button>
        <button onClick={save} className="btn-gold">Enregistrer les paramètres</button>
      </div>
    </div>
  );
};

// Backward-compat: keep DashboardPage as alias to AdminPage so old routes work
const DashboardPage = AdminPage;

Object.assign(window, { DashboardPage, AdminPage });
