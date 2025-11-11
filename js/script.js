// JavaScript Document// FRAME AND BEAT â€“ Interactividad principal ðŸŽ§

// Espera a que el contenido cargue
document.addEventListener("DOMContentLoaded", () => {

  console.log("ðŸš€ Frame and Beat activo");

  /* =============================
     1ï¸âƒ£  MENÃš DINÃMICO AL HACER SCROLL
  ============================= */
  const navbar = document.querySelector("nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scroll-activo");
    } else {
      navbar.classList.remove("scroll-activo");
    }
  });


  /* =============================
     2ï¸âƒ£  EFECTO SUAVE DE APARICIÃ“N AL HACER SCROLL
  ============================= */
  const elementos = document.querySelectorAll(".fade-up, .fade-left, .fade-right");

  const mostrarElemento = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(mostrarElemento, {
    threshold: 0.2
  });

  elementos.forEach(el => observer.observe(el));


  /* =============================
     3ï¸âƒ£  BOTÃ“N HERO INTERACTIVO
  ============================= */
  const botonHero = document.querySelector(".boton-hero");
  if (botonHero) {
    botonHero.addEventListener("click", () => {
      botonHero.classList.add("animando");
      botonHero.textContent = "Cargando ritmo... ðŸŽ¶";

      setTimeout(() => {
        botonHero.classList.remove("animando");
        botonHero.textContent = "Descubre mÃ¡s";
      }, 2500);
    });
  }

});

document.addEventListener("scroll", () => {
  const elementos = document.querySelectorAll(".texto-funciona, .imagen-funciona");
  elementos.forEach(el => {
    const posicion = el.getBoundingClientRect().top;
    if (posicion < window.innerHeight - 150) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});


document.querySelectorAll('.artista-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,102,0,0.15), #000)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = 'linear-gradient(180deg, #111 0%, #000 100%)';
  });
});

// === Animaciones al hacer scroll ===
const elementosAnimados = document.querySelectorAll('.texto-funciona, .imagen-funciona, .portadas-teaser, .contenedor-planes, .beneficios, .hero-texto');

const mostrarElemento = () => {
  const alturaPantalla = window.innerHeight * 0.85;
  elementosAnimados.forEach(el => {
    const distancia = el.getBoundingClientRect().top;
    if (distancia < alturaPantalla) {
      el.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', mostrarElemento);
mostrarElemento();

// === Animación parpadeo rítmico del logo ===
const logo = document.querySelector('.logo');
if (logo) {
  setInterval(() => {
    logo.style.filter = 'drop-shadow(0 0 10px #ff6600)';
    setTimeout(() => {
      logo.style.filter = 'none';
    }, 400);
  }, 4000);
}

// === Movimiento sutil con el mouse ===
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

// === Efecto de brillo al pasar el mouse por las portadas ===
const portadas = document.querySelectorAll('.portada1, .portada2, .portada3, .portada4, .portada5');

portadas.forEach(p => {
  p.addEventListener('mouseenter', () => {
    p.style.transform = 'scale(1.05)';
    p.style.boxShadow = '0 0 25px rgba(255, 102, 0, 0.6)';
  });
  p.addEventListener('mouseleave', () => {
    p.style.transform = 'scale(1)';
    p.style.boxShadow = 'none';
  });
});

// === Texto tipo fade-up en el hero ===
document.addEventListener('DOMContentLoaded', () => {
  const heroTexto = document.querySelector('.hero-texto');
  if (heroTexto) {
    heroTexto.style.opacity = '0';
    heroTexto.style.transform = 'translateY(30px)';
    setTimeout(() => {
      heroTexto.style.transition = 'all 1s ease';
      heroTexto.style.opacity = '1';
      heroTexto.style.transform = 'translateY(0)';
    }, 500);
  }
});

// --- Efecto typing en el título principal ---
const titulo = document.querySelector('h2');
if (titulo) {
  const textoOriginal = titulo.textContent;
  titulo.textContent = '';
  let i = 0;

  const escribir = () => {
    if (i < textoOriginal.length) {
      titulo.textContent += textoOriginal.charAt(i);
      i++;
      setTimeout(escribir, 80);
    }
  };
  escribir();
}

// --- Animaciones de aparición al hacer scroll ---
const elementosAnimados = document.querySelectorAll('.artista-card, .tarjeta-testimonio, .artista');

const aparecer = () => {
  const triggerBottom = window.innerHeight * 0.85;
  elementosAnimados.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', aparecer);
window.addEventListener('load', aparecer);

// --- Animaciones de aparición ---
const elementos = document.querySelectorAll(
  '.tarjeta-plan, .beneficio, form, h2, p, .artista-card, .tarjeta-testimonio, .artista'
);

const mostrar = () => {
  const trigger = window.innerHeight * 0.85;
  elementos.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', mostrar);
window.addEventListener('load', mostrar);

// --- Validación de formulario de contacto ---
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = form.querySelector('input[type="text"]').value.trim();
    const correo = form.querySelector('input[type="email"]').value.trim();
    const mensaje = form.querySelector('textarea').value.trim();

    if (!nombre || !correo || !mensaje) {
      alert('Por favor completa todos los campos ?');
    } else {
      alert(`¡Gracias ${nombre}! ?  
Tu mensaje ha sido enviado con éxito.  
Nos pondremos en contacto muy pronto.`);
      form.reset();
    }
  });
}


