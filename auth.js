// ============================================================
// Shared Auth Helpers
// ============================================================

async function requireAuth(expectedRole = null) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    window.location.href = 'index.html';
    return null;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name')
    .eq('id', session.user.id)
    .single();

  if (expectedRole && profile?.role !== expectedRole) {
    await supabase.auth.signOut();
    window.location.href = 'index.html';
    return null;
  }

  return { session, profile, user: session.user };
}

async function logout() {
  await supabase.auth.signOut();
  window.location.href = 'index.html';
}

function formatCurrency(n) {
  const num = Number(n) || 0;
  return '₹' + num.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function formatDate(d) {
  if (!d) return '—';
  const dt = new Date(d);
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function showToast(msg, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `alert alert-${type}`;
  toast.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:999;min-width:260px;max-width:90%;box-shadow:0 8px 24px rgba(0,0,0,0.15);';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
