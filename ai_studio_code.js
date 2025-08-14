document.addEventListener('DOMContentLoaded', function() {
    // Desplazamiento suave para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Validación del formulario de contacto
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
        contactForm.reset();
    });

    // Validación del formulario de pago (ejemplo básico)
    const paymentForm = document.getElementById('payment-form');
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const cardName = document.getElementById('card-name').value;
        const cardNumber = document.getElementById('card-number').value;

        if (cardName && cardNumber) {
            alert('¡Pago procesado con éxito!');
            paymentForm.reset();
        } else {
            alert('Por favor, completa todos los campos de pago.');
        }
    });
});