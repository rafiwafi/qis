// ============================================================
// QIS MANAGEMENT - SUPABASE CONFIG
// ============================================================
// Replace with your actual values if different

const SUPABASE_URL = 'https://yciaifvzyoozmirtezgm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_CsvcSt4O9WYDVh8DC5Sdlg_BKjSEKbw';

// Library global is also named "supabase" — use different variable name to avoid conflict
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Organization defaults
const ORG = {
  name: 'QIS Management',
  whatsappAdmin: '9048020243'
};

// Fund labels (Malayalam + English)
const FUND_LABELS = {
  tuition: 'വരിസംഖ്യ (Tuition)',
  ramadan: 'റമളാൻ കളക്ഷൻ (Ramadan)',
  food: 'ഫുഡ് എക്സ്പെൻസ് (Food)'
};

const FUND_KEYS = ['tuition', 'ramadan', 'food'];
