import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  
  // Views
  const landingView = document.getElementById('landing-view');
  const dashboardView = document.getElementById('dashboard-view');
  
  // Navs
  const landingNav = document.querySelector('.landing-nav');
  const dashboardNav = document.querySelector('.dashboard-nav');

  // Buttons
  const navLoginBtn = document.getElementById('nav-login-btn');
  const ctaBtn = document.getElementById('cta-btn');
  const navLogoutBtn = document.getElementById('nav-logout-btn');

  // Dashboard Elements
  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  const resultsArea = document.getElementById('results-area');
  const loadingDiv = document.getElementById('loading');
  const emailList = document.getElementById('email-list');
  const resultsCount = document.getElementById('results-count');

  // --- View Management ---
  function showDashboard() {
    landingView.classList.add('hidden');
    landingNav.classList.add('hidden');
    
    dashboardView.classList.remove('hidden');
    dashboardNav.classList.remove('hidden');
    
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  }

  function showLanding() {
    dashboardView.classList.add('hidden');
    dashboardNav.classList.add('hidden');
    
    landingView.classList.remove('hidden');
    landingNav.classList.remove('hidden');
    
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
    
    // Reset dashboard
    searchInput.value = '';
    resultsArea.classList.add('hidden');
    emailList.innerHTML = '';
  }

  // --- Event Listeners ---
  // In a real app, this would trigger OAuth popup
  navLoginBtn.addEventListener('click', showDashboard);
  ctaBtn.addEventListener('click', showDashboard);
  navLogoutBtn.addEventListener('click', showLanding);

  // --- Search Logic ---
  searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;

    resultsArea.classList.remove('hidden');
    emailList.innerHTML = '';
    loadingDiv.classList.remove('hidden');

    try {
      const response = await fetch('http://localhost:3000/api/gmail/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to search emails');
      }

      displayResults(data.emails);

    } catch (err) {
      emailList.innerHTML = `<div id="error">Failed to search: ${err.message}</div>`;
    } finally {
      loadingDiv.classList.add('hidden');
    }
  });

  function displayResults(emails) {
    resultsCount.textContent = `${emails.length} emails found`;
    emailList.innerHTML = '';

    if (emails.length === 0) {
      emailList.innerHTML = '<p class="text-muted" style="padding: 1rem;">No emails found.</p>';
      return;
    }

    emails.forEach(email => {
      const card = document.createElement('div');
      card.className = 'email-card';
      
      card.innerHTML = `
        <div class="email-card-header">
          <div class="avatar bg-blue">G</div>
          <div class="email-card-body">
            <div class="email-meta">
              <span class="email-sender">${email.senderName}</span>
              <span class="email-date">${email.date}</span>
            </div>
            <div class="email-address">${email.senderEmail}</div>
            <div class="email-subject">${email.subject}</div>
            <div class="email-snippet">${email.snippet}</div>
            
            <div class="email-actions">
              <a href="#" class="action-link">Read More &gt;</a>
              <a href="#" class="action-link-muted">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 14 4 9 9 4"></polyline><path d="M20 20v-7a4 4 0 0 0-4-4H4"></path></svg>
                Reply
              </a>
            </div>
          </div>
        </div>
      `;
      emailList.appendChild(card);
    });
  }
});
