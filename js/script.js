document.addEventListener('DOMContentLoaded', () => {
    const selectedCity = document.getElementById('selectedCity');
    const cityOptions = document.querySelectorAll('.city-option');

    cityOptions.forEach((option) => {
        option.addEventListener('click', (event) => {
            event.preventDefault();
            const city = option.getAttribute('data-city');
            if (selectedCity && city) {
                selectedCity.textContent = city;
            }
            cityOptions.forEach((item) => item.classList.remove('active'));
            option.classList.add('active');
        });
    });

    const searchModal = document.getElementById('searchModal');
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const searchFeedback = document.getElementById('searchFeedback');

    if (searchModal && searchInput) {
        searchModal.addEventListener('shown.bs.modal', () => {
            searchInput.focus();
        });

        searchModal.addEventListener('hidden.bs.modal', () => {
            if (searchFeedback) {
                searchFeedback.classList.add('d-none');
                searchFeedback.textContent = '';
            }
        });
    }

    if (searchForm && searchInput && searchFeedback) {
        searchInput.addEventListener('input', () => {
            searchFeedback.classList.add('d-none');
        });

        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const query = searchInput.value.trim();

            if (!query) {
                searchFeedback.className = 'small mt-2 text-danger';
                searchFeedback.textContent = 'Please enter a venue, vendor, or city to search.';
                searchInput.focus();
                return;
            }

            const city = selectedCity ? selectedCity.textContent.trim() : 'All Cities';
            searchFeedback.className = 'small mt-2 text-muted';
            searchFeedback.textContent = `Showing search for "${query}" in ${city}.`;
        });
    }

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    if (subjectInput) {
        const params = new URLSearchParams(window.location.search);
        const subjectParam = params.get('subject');
        if (subjectParam && !subjectInput.value) {
            subjectInput.value = subjectParam;
        }
    }

    if (contactForm && formStatus) {
        if (messageInput) {
            messageInput.addEventListener('input', () => {
                messageInput.setCustomValidity(
                    messageInput.value.trim().length < 10 ? 'Write at least 10 characters.' : ''
                );
            });
        }

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const trimmedMessage = messageInput ? messageInput.value.trim() : '';
            if (messageInput) {
                if (trimmedMessage.length < 10) {
                    messageInput.setCustomValidity('Write at least 10 characters.');
                } else {
                    messageInput.setCustomValidity('');
                }
            }

            if (!contactForm.checkValidity()) {
                contactForm.classList.add('was-validated');
                formStatus.className = 'mt-3 mb-0 small text-danger';
                formStatus.textContent = 'Please fill in all required fields before sending.';
                return;
            }

            const nameValue = document.getElementById('name')?.value.trim() || 'Friend';
            contactForm.classList.remove('was-validated');
            contactForm.reset();
            formStatus.className = 'mt-3 mb-0 small text-success fw-semibold';
            formStatus.textContent = `Thank you, ${nameValue}! Our wedding planner team will reach out shortly.`;
        });
    }

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (revealElements.length > 0) {
        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver(
                (entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12 }
            );

            revealElements.forEach((element) => revealObserver.observe(element));
        } else {
            revealElements.forEach((element) => element.classList.add('is-visible'));
        }
    }
});
