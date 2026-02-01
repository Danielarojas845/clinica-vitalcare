// Año dinámico en footer
document.getElementById('year').textContent = new Date().getFullYear();

// 1) Toggle claro/oscuro con Bootstrap 5.3 color modes
// Doc "Get started" + color modes: usar data-bs-theme en <html>. [2](https://bootstrapbrain.com/component/bootstrap-5-masonry-layout-example/)
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function setTheme(mode) {
htmlEl.setAttribute('data-bs-theme', mode);
themeBtn.textContent = mode === 'light' ? '🌙 Oscuro' : '☀️ Claro';
themeBtn.setAttribute('aria-pressed', String(mode !== 'light'));
}

// Estado inicial
setTheme('light');
themeBtn.addEventListener('click', () => {
const next = htmlEl.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
setTheme(next);
});

// 2) Scroll animado a secciones (jQuery + easing nativo)
$('a.nav-link, a.btn[href^="#"]').on('click', function (e) {
const target = $(this).attr('href');
if (target && target.startsWith('#') && $(target).length) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: $(target).offset().top - 70 }, 400);
}
});

// 3) Formulario con validación en tiempo real + alerta éxito
const $form = $('#contactForm');
const $alert = $('#formAlert');

function validateField($el) {
const el = $el[0];
if (!el.checkValidity()) {
    $el.addClass('is-invalid').removeClass('is-valid');
    return false;
} else {
    $el.addClass('is-valid').removeClass('is-invalid');
    return true;
}
}

// Validación on input/change
$form.find('input, textarea').on('input change', function () {
validateField($(this));
});

// Submit simulado (solo front)
$form.on('submit', function (e) {
e.preventDefault();
let ok = true;
$(this).find('input, textarea').each(function () {
    ok = validateField($(this)) && ok;
});
if (ok) {
    $alert.removeClass('d-none');
    this.reset();
    $(this).find('.is-valid').removeClass('is-valid');
    // Autoocultar alerta
    setTimeout(() => $alert.addClass('d-none'), 3000);
}
});

// 4) Cambio de color de la sección "Contacto" al presionar botón
$('#colorSwap').on('click', function () {
$('#contacto').toggleClass('alt-bg');
});