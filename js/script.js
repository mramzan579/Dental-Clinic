document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Modal Logic ---
    const modals = document.querySelectorAll('.modal-overlay');
    const openModalBtns = document.querySelectorAll('[data-modal-target]');
    const closeBtns = document.querySelectorAll('.modal-close');

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('active');
    }

    function closeModal(modal) {
        if (modal) modal.classList.remove('active');
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(btn.dataset.modalTarget);
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal-overlay'));
        });
    });

    window.addEventListener('click', (e) => {
        modals.forEach(modal => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // --- Form Submission (Demo) ---
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Close any open modals
            modals.forEach(modal => closeModal(modal));
            // Open success modal
            openModal('successModal');
            form.reset();
        });
    });

    // --- Exit Intent Popup ---
    let exitIntentTriggered = false;
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY < 0 && !exitIntentTriggered) {
            exitIntentTriggered = true;
            openModal('exitIntentModal');
        }
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all others
            faqItems.forEach(i => i.classList.remove('active'));
            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- Animated Counters ---
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target + (counter.getAttribute('data-suffix') || '');
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, { threshold: 0.5 });
    counters.forEach(counter => counterObserver.observe(counter));

    // --- Interactive Dental Problem Finder ---
    const problemBtns = document.querySelectorAll('#problem-finder .option-btn');
    const problemResultTitle = document.getElementById('problem-result-title');
    const problemResultDesc = document.getElementById('problem-result-desc');

    const mockProblems = {
        'tooth-pain': { title: 'Possible Cavity or Infection', desc: 'Tooth pain often indicates decay reaching the inner tooth. A consultation and X-ray are recommended.' },
        'bleeding-gums': { title: 'Possible Gingivitis', desc: 'Bleeding while brushing is a common sign of early gum disease. Professional scaling can reverse this.' },
        'sensitivity': { title: 'Enamel Wear or Recession', desc: 'Sensitivity to hot/cold suggests exposed dentin. We can treat this with fluoride or desensitizing agents.' }
    };

    problemBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            problemBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const data = mockProblems[btn.dataset.value] || { title: 'Consultation Required', desc: 'Please book an appointment for an accurate diagnosis.' };
            problemResultTitle.innerText = data.title;
            problemResultDesc.innerText = data.desc;
        });
    });

    // --- Treatment Cost Estimator ---
    const costBtns = document.querySelectorAll('#cost-estimator .option-btn');
    const costValue = document.getElementById('cost-value');
    const timeValue = document.getElementById('time-value');
    const visitsValue = document.getElementById('visits-value');

    const mockCosts = {
        'scaling': { cost: '$100 - $150', time: '45 mins', visits: '1 Visit' },
        'root-canal': { cost: '$800 - $1200', time: '60-90 mins', visits: '1-2 Visits' },
        'implant': { cost: '$3000 - $4500', time: 'Surgery + Healing', visits: '3-4 Visits' }
    };

    costBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            costBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const data = mockCosts[btn.dataset.value] || { cost: 'Custom Quote', time: 'Varies', visits: 'Varies' };
            costValue.innerText = data.cost;
            timeValue.innerText = data.time;
            visitsValue.innerText = data.visits;
        });
    });

    // --- AI Smile Assessment Demo ---
    const smileAssessBtn = document.getElementById('run-assessment');
    const smileAssessResult = document.getElementById('assessment-result');
    if (smileAssessBtn) {
        smileAssessBtn.addEventListener('click', () => {
            smileAssessResult.style.display = 'block';
            smileAssessResult.innerHTML = `
                <div style="background: var(--primary-light); padding: 1.5rem; border-radius: var(--radius-md); text-align: center; margin-top: 1rem;">
                    <h4 style="color: var(--primary); margin-bottom: 0.5rem;">Assessment Complete</h4>
                    <p style="font-size: 0.875rem;">Based on your inputs, we recommend a <strong>Cosmetic Consultation</strong> to discuss Whitening and Clear Aligners.</p>
                </div>
            `;
        });
    }

    // --- intl-tel-input Initialization ---
    const phoneInputField = document.querySelector("#phone");
    if (phoneInputField) {
        window.intlTelInput(phoneInputField, {
            utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
            initialCountry: "auto",
            geoIpLookup: function(callback) {
                fetch("https://ipapi.co/json")
                  .then(function(res) { return res.json(); })
                  .then(function(data) { callback(data.country_code); })
                  .catch(function() { callback("us"); });
            }
        });
    }

});
