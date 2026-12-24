document.addEventListener('DOMContentLoaded', () => {
  // 1. Автопрокрутка баннеров (галерея работ и интерьерные студии)
  document.querySelectorAll('[data-autoslider]').forEach((slider) => {
    const slides = slider.querySelectorAll('.slide');
    if (slides.length < 2) return;

    let currentIndex = 0;
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      const targetLeft = slides[currentIndex].offsetLeft - slider.offsetLeft;
      slider.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }, 4000);
  });

  // 2. Фильтрация по категориям и пагинация услуг
  const serviceItems = Array.from(document.querySelectorAll('[data-service-item]'));
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const paginationEl = document.querySelector('[data-pagination]');

  if (serviceItems.length && filterButtons.length && paginationEl) {
    const perPage = 3;
    let activeCategory = 'all';
    let currentPage = 1;

    const renderServices = () => {
      const filtered = activeCategory === 'all'
        ? serviceItems
        : serviceItems.filter((item) => item.dataset.category === activeCategory);

      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (currentPage > totalPages) currentPage = 1;

      const start = (currentPage - 1) * perPage;
      const end = start + perPage;

      serviceItems.forEach((item) => {
        item.style.display = 'none';
      });

      filtered.slice(start, end).forEach((item) => {
        item.style.display = '';
      });

      paginationEl.innerHTML = '';
      for (let page = 1; page <= totalPages; page += 1) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn filter-btn${page === currentPage ? ' active' : ''}`;
        btn.textContent = String(page);
        btn.addEventListener('click', () => {
          currentPage = page;
          renderServices();
        });
        paginationEl.appendChild(btn);
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.filter || 'all';
        currentPage = 1;
        filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
        renderServices();
      });
    });

    renderServices();
  }

  // 3. Обработка формы «Заказать мероприятие»
  const bookingForm = document.querySelector('[data-booking-form]');
  const bookingStatus = document.querySelector('[data-booking-status]');

  if (bookingForm && bookingStatus) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(bookingForm).entries());
      bookingStatus.textContent =
        `Заявка принята: ${data.event} на ${data.date}. Свяжемся с ${data.fullname} по телефону ${data.phone}.`;
      bookingForm.reset();
    });
  }
});