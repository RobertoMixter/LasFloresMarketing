const CONFIG = {
    FORM_ENDPOINT: 'https://example.com/api/subscribe',
    THANK_YOU_PAGE: './thank-you.html',
    GTM_ID: 'GTM-XXXXXXX',
};

document.addEventListener('DOMContentLoaded', function () {
    initializeForm();
    initializeCTAButtons();
    trackPageView();
});

function gtmPushEvent(eventName, eventData = {}) {
    if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
            event: eventName,
            ...eventData
        });
        console.log(`📊 GTM Event: ${eventName}`, eventData);
    } else {
        console.warn('Google Tag Manager no está inicializado');
    }
}

function trackPageView() {
    gtmPushEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href
    });
}

function trackFormStart() {
    gtmPushEvent('form_start', {
        form_id: 'captureForm',
        form_name: 'Lead Capture Form',
        timestamp: new Date().toISOString()
    });
}

function trackFormSubmit(formData) {
    gtmPushEvent('form_submit', {
        form_id: 'captureForm',
        form_name: 'Lead Capture Form',
        email: formData.email,
        timestamp: new Date().toISOString()
    });
}

function initializeForm() {
    const form = document.getElementById('captureForm');
    const emailInput = document.getElementById('email');
    let formStartTracked = false;

    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            if (!formStartTracked) {
                trackFormStart();
                formStartTracked = true;
            }
        });
    });

    emailInput.addEventListener('blur', function () {
        validateEmail(this);
    });

    emailInput.addEventListener('input', function () {
        if (this.classList.contains('invalid')) {
            validateEmail(this);
        }
    });

    form.addEventListener('submit', handleFormSubmit);
}

function validateEmail(emailInput) {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);

    if (email && !isValid) {
        emailInput.classList.add('invalid');
        showInputError(emailInput, 'Por favor ingresa un correo válido');
        return false;
    } else {
        emailInput.classList.remove('invalid');
        clearInputError(emailInput);
        return true;
    }
}

function showInputError(input, message) {
    clearInputError(input);

    input.style.borderColor = '#e74c3c';
    const errorElement = document.createElement('small');
    errorElement.className = 'input-error';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.display = 'block';
    errorElement.style.marginTop = '5px';
    input.parentNode.appendChild(errorElement);
}

function clearInputError(input) {
    const errorElement = input.parentNode.querySelector('.input-error');
    if (errorElement) {
        errorElement.remove();
    }
    input.style.borderColor = '';
}

function validateForm(formData) {
    const errors = {};

    if (!formData.firstName.trim()) {
        errors.firstName = 'El nombre es requerido';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
        errors.email = 'El correo es requerido';
    } else if (!emailRegex.test(formData.email)) {
        errors.email = 'El correo no es válido';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

async function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const submitButton = form.querySelector('.form-submit-btn');
    const originalButtonText = submitButton.textContent;

    const honeypot = document.getElementById('website')?.value;
    if (honeypot) {
        console.warn('Envío bloqueado por motivos de seguridad.');
        form.reset();
        return;
    }

    const formData = {
        firstName: document.getElementById('firstName').value,
        email: document.getElementById('email').value
    };

    const validation = validateForm(formData);
    if (!validation.isValid) {
        console.error('❌ Errores de validación:', validation.errors);
        Object.entries(validation.errors).forEach(([field, message]) => {
            const input = document.getElementById(field);
            if (input) showInputError(input, message);
        });
        return;
    }

    try {
        submitButton.disabled = true;
        submitButton.textContent = '⏳ Procesando...';

        const response = await submitForm(formData);

        if (response.success) {
            trackFormSubmit(formData);

            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: 'Coffee Guide Lead',
                    value: 0.00,
                    currency: 'USD'
                });
            }

            showSuccessMessage(form);

            setTimeout(() => {
                redirectToThankYouPage(formData);
            }, 2000);

            form.reset();
        } else {
            throw new Error(response.message || 'Error en el envío del formulario');
        }
    } catch (error) {
        console.error('❌ Error al enviar formulario:', error);
        showErrorMessage(form, error.message);
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
}

async function submitForm(formData) {
    try {
        const response = await fetch(CONFIG.FORM_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify({
                firstName: formData.firstName,
                email: formData.email,
                timestamp: new Date().toISOString(),
                source: 'landing_page'
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data || { success: true };
    } catch (error) {
        console.error('Error en submitForm:', error);
        throw new Error('No pudimos conectar con el servidor. Por favor, intenta de nuevo.');
    }
}

function showSuccessMessage(form) {
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const successMessage = document.createElement('div');
    successMessage.className = 'form-message success';
    successMessage.innerHTML = `
        <div style="text-align: center; padding: 20px; background: #d4edda; border: 1px solid #c3e6cb; border-radius: 4px; color: #155724; margin-bottom: 20px; font-family: var(--font-body);">
            <strong>✅ ¡Éxito!</strong>
            <p style="margin: 10px 0 0 0;">Tu guía está siendo preparada. Revisa tu correo en los próximos segundos.</p>
        </div>
    `;
    form.insertBefore(successMessage, form.firstChild);
}

function showErrorMessage(form, errorMessage) {
    const existingMessage = form.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-message error';
    errorDiv.innerHTML = `
        <div style="text-align: center; padding: 20px; background: #f8d7da; border: 1px solid #f5c6cb; border-radius: 4px; color: #721c24; margin-bottom: 20px; font-family: var(--font-body);">
            <strong>❌ Error</strong>
            <p style="margin: 10px 0 0 0;">${errorMessage}</p>
        </div>
    `;
    form.insertBefore(errorDiv, form.firstChild);
}

function redirectToThankYouPage(formData) {
    sessionStorage.setItem('formData', JSON.stringify(formData));
    window.location.href = CONFIG.THANK_YOU_PAGE;
}

function initializeCTAButtons() {
    const ctaButtons = document.querySelectorAll('.cta-button');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            gtmPushEvent('cta_click', {
                cta_text: this.textContent,
                cta_position: this.closest('section')?.className || 'unknown'
            });

            const formSection = document.querySelector('.form-section');
            if (formSection) {
                e.preventDefault();
                formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setTimeout(() => {
                    document.getElementById('firstName').focus();
                }, 500);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const whatsappButton = document.getElementById('whatsappButton');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function () {
            gtmPushEvent('whatsapp_click', {
                action: 'whatsapp_support',
                timestamp: new Date().toISOString()
            });
        });
    }
});

let scrollDepthTracked = {
    25: false,
    50: false,
    75: false,
    100: false
};

window.addEventListener('scroll', function () {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;

    [25, 50, 75, 100].forEach(depth => {
        if (scrolled >= depth && !scrollDepthTracked[depth]) {
            scrollDepthTracked[depth] = true;
            gtmPushEvent('scroll_depth', {
                depth: depth + '%',
                timestamp: new Date().toISOString()
            });
        }
    });
});

let timeOnPage = 0;

setInterval(function () {
    timeOnPage += 10;
}, 10000);

window.addEventListener('beforeunload', function () {
    gtmPushEvent('page_time', {
        time_seconds: Math.round(timeOnPage / 1000),
        page_url: window.location.href
    });
});

window.addEventListener('error', function (event) {
    console.error('❌ Error global:', event.error);
    gtmPushEvent('javascript_error', {
        error_message: event.error?.message || 'Unknown error',
        error_stack: event.error?.stack || 'No stack trace'
    });
});

function getDeviceType() {
    const ua = navigator.userAgent;
    if (/mobile|android|iphone|ipad|phone/i.test(ua.toLowerCase())) {
        return 'mobile';
    } else if (/tablet|ipad/i.test(ua.toLowerCase())) {
        return 'tablet';
    }
    return 'desktop';
}

document.addEventListener('DOMContentLoaded', function () {
    gtmPushEvent('device_type', {
        device: getDeviceType()
    });
});

console.log('🚀 Landing page script cargado exitosamente');