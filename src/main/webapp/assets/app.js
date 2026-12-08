document.getElementById('menuToggle')?.addEventListener('click', (e) => {
  document.body.classList.toggle('menu-open');
  e.currentTarget.setAttribute(
    'aria-expanded',
    document.body.classList.contains('menu-open'),
  );
});
document.querySelectorAll('input[type=file]').forEach((input) =>
  input.addEventListener('change', () => {
    if (input.files[0]?.size > 5 * 1024 * 1024) {
      input.setCustomValidity('File must be 5 MB or smaller.');
      input.reportValidity();
      input.value = '';
    } else input.setCustomValidity('');
  }),
);
const form = document.getElementById('searchForm');
let pending;
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  pending?.abort();
  const request = new AbortController();
  pending = request;
  const status = document.getElementById('searchStatus');
  status.textContent = 'Finding opportunities…';
  const url = new URL(form.action || location.href);
  url.search = new URLSearchParams(new FormData(form));
  try {
    const res = await fetch(url, { signal: request.signal });
    if (!res.ok) throw Error('Search unavailable. Please try again.');
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    if (request !== pending) return;
    const results = doc.getElementById('jobResults');
    if (!results) throw Error('Your session has expired. Refresh and sign in.');
    document
      .getElementById('jobResults')
      .replaceChildren(...results.childNodes);
    history.replaceState({}, '', url);
    status.textContent = 'Search updated.';
  } catch (error) {
    if (request === pending && error.name !== 'AbortError') {
      status.textContent = error.message;
    }
  } finally {
    if (request === pending) pending = undefined;
  }
});
