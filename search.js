// Ouvre la recherche native de Mintlify quand on clique sur la fausse barre de recherche de la home.
// Mintlify charge automatiquement tout fichier .js du dossier de contenu.
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.ia-search');
  if (!trigger) return;
  e.preventDefault();
  const entry = document.querySelector('[data-layout-item="search-entry"]');
  if (entry) { entry.click(); return; }
  // Repli : raccourci clavier de la recherche (Cmd/Ctrl + K)
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true, bubbles: true }));
});
