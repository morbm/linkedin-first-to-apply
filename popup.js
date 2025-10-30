function applyFilter(seconds) {
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    const tab = tabs[0];
    
    if (!tab.url.includes('linkedin.com/jobs')) {
      showStatus('Please navigate to LinkedIn Jobs', 'error');
      return;
    }

    const url = new URL(tab.url);
    url.searchParams.set('f_TPR', `r${seconds}`);
    
    chrome.tabs.update(tab.id, {url: url.toString()});
    showStatus('Filter applied!', 'success');
  });
}

function showStatus(msg, type) {
  const statusEl = document.getElementById('status');
  statusEl.textContent = msg;
  statusEl.className = type;
  
  setTimeout(() => {
    statusEl.textContent = '';
    statusEl.className = '';
  }, 2000);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    applyFilter(parseInt(btn.dataset.seconds));
  });
});

document.getElementById('applyCustom').addEventListener('click', () => {
  const minutes = parseInt(document.getElementById('customMinutes').value);
  
  if (!minutes || minutes < 1) {
    showStatus('Enter valid minutes', 'error');
    return;
  }
  
  applyFilter(minutes * 60);
});