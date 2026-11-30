/**
 * Funcionalidad interactiva para la Landing Page de Cooperativa Grupo Azul Ltda.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Navbar scroll elevation
  const navbar = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('shadow-md');
    } else {
      navbar.classList.remove('shadow-md');
    }
  });

  // 3. Contact Form Submission & WhatsApp Dispatch
  const contactForm = document.getElementById('contact-form');
  const formSuccessAlert = document.getElementById('form-success-alert');
  const sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nombre = document.getElementById('nombre').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const email = document.getElementById('email').value.trim();
      const servicio = document.getElementById('servicio').value;
      const mensaje = document.getElementById('mensaje').value.trim();

      if (!nombre || !telefono || !servicio) {
        alert('Por favor complete los campos requeridos (Nombre, Teléfono y Servicio).');
        return;
      }

      // Show success feedback
      if (formSuccessAlert) {
        formSuccessAlert.classList.remove('hidden');
        formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Prepare simulated email action or WhatsApp draft
      const formattedWhatsAppMsg = encodeURIComponent(
        `¡Hola Grupo Azul! Mi nombre es *${nombre}*.\n` +
        `📞 Teléfono: ${telefono}\n` +
        `📧 Correo: ${email || 'No especificado'}\n` +
        `📋 Servicio de interés: *${servicio}*\n` +
        `💬 Mensaje: ${mensaje || 'Deseo recibir más información sobre el cuidado de adultos mayores.'}`
      );

      // Store in memory for WhatsApp button
      if (sendWhatsAppBtn) {
        sendWhatsAppBtn.href = `https://wa.me/5493425237007?text=${formattedWhatsAppMsg}`;
      }

      // Reset form
      contactForm.reset();
    });
  }

  // Quick WhatsApp trigger from contact form helper button
  const directWpBtn = document.getElementById('direct-wp-action');
  if (directWpBtn) {
    directWpBtn.addEventListener('click', () => {
      const nombre = document.getElementById('nombre')?.value.trim() || 'un interesado/a';
      const servicio = document.getElementById('servicio')?.value || 'Cuidados de adulto mayor';
      const msg = encodeURIComponent(`Hola Cooperativa Grupo Azul, me contacto desde su sitio web. Mi nombre es ${nombre} y me gustaría consultar sobre ${servicio}.`);
      window.open(`https://wa.me/5493425237007?text=${msg}`, '_blank');
    });
  }

  // 4. Scroll to anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = navbar.getBoundingClientRect().height;
        const availableHeight = Math.max(0, window.innerHeight - navHeight);
        const section = targetElement.getBoundingClientRect();
        const intro = targetElement.firstElementChild?.firstElementChild || targetElement;
        let top = 0;

        if (targetId !== '#inicio') {
          if (section.height <= availableHeight) {
            top = window.scrollY + section.top - navHeight - (availableHeight - section.height) / 2;
          } else {
            const spacing = Math.min(80, Math.max(16, availableHeight * 0.1));
            top = window.scrollY + intro.getBoundingClientRect().top - navHeight - spacing;
          }
        }

        window.scrollTo({
          top,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
      }
    });
  });
});
