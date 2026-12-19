/* =====================================================================
   MAISON — JavaScript Vanilla (page d'accueil)
   Fonctionnalités : traduction FR/EN, menu mobile, recherche,
   menu utilisateur, animations d'apparition, navigation fluide.
   ===================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
   * 1. Traduction FR / EN
   *    Chaque texte traduisible porte un attribut data-i18n.
   *    La langue choisie est mémorisée dans le navigateur.
   * ------------------------------------------------------------------ */
  const TRADUCCIONES = {
    fr: {
      annonce: 'Livraison offerte en France à partir de 150 € — Retours gratuits sous 30 jours',
      nav_accueil: 'Accueil',
      nav_catalogue: 'Catalogue',
      nav_produit: 'Produit',
      nav_panier: 'Panier',
      nav_checkout: 'Commander',
      cuenta_titulo: 'Mon compte',
      cuenta_conexion: 'Connexion',
      cuenta_crear: 'Créer un compte',
      cuenta_pedidos: 'Mes commandes',
      buscar_cerrar: 'Fermer',
      buscar_placeholder: 'Rechercher un produit…',
      buscar_ayuda: 'Appuyez sur Entrée pour rechercher « {q} » dans le catalogue.',
      hero_etiqueta: 'Collection Automne / Hiver',
      hero_titulo: "L'élégance dans la simplicité.",
      hero_subtitulo: 'Des essentiels intemporels. Une nouvelle vision du style.',
      hero_cta: 'Découvrir la collection',
      nouveautes_etiqueta: 'Nouveautés',
      nouveautes_titulo: 'Nouveaux lancements',
      incontournables_etiqueta: 'Les incontournables',
      incontournables_titulo: 'Les plus vendus',
      tout_voir: 'Tout voir',
      etiqueta_new: 'New',
      etiqueta_best: 'Bestseller',
      banner_etiqueta: "L'esprit MAISON",
      banner_titulo: "La beauté réside dans l'essentiel.",
      banner_texto:
        'Chaque pièce MAISON est pensée pour traverser les saisons : des matières nobles, ' +
        'des coupes justes et une élégance qui ne crie jamais. Moins de vêtements, mieux choisis.',
      footer_descripcion: 'Mode contemporaine française. Des essentiels intemporels, pensés pour durer.',
      footer_categorias: 'Catégories',
      footer_informaciones: 'Informations',
      footer_contacto: 'Contact',
      footer_derechos: 'Tous droits réservés.',
      footer_conception: 'Conçu en France',
      cat_chaussures: 'Chaussures',
      cat_chemises: 'Chemises',
      cat_pantalons: 'Pantalons',
      cat_accesorios: 'Accessoires',
      info_condiciones: 'Conditions générales',
      info_privacidad: 'Politique de confidentialité',
      info_apropos: 'À propos',
      info_servicio: 'Service client'
    },
    es: {
      annonce: 'Envío gratis en Francia a partir de 150 € — Devoluciones gratuitas en 30 días',
      nav_accueil: 'Inicio',
      nav_catalogue: 'Catálogo',
      nav_produit: 'Producto',
      nav_panier: 'Carrito',
      nav_checkout: 'Pagar',
      cuenta_titulo: 'Mi cuenta',
      cuenta_conexion: 'Iniciar sesión',
      cuenta_crear: 'Crear una cuenta',
      cuenta_pedidos: 'Mis pedidos',
      buscar_cerrar: 'Cerrar',
      buscar_placeholder: 'Buscar un producto…',
      buscar_ayuda: 'Pulsa Enter para buscar « {q} » en el catálogo.',
      hero_etiqueta: 'Colección Otoño / Invierno',
      hero_titulo: 'La elegancia está en la sencillez.',
      hero_subtitulo: 'Esenciales atemporales. Una nueva visión del estilo.',
      hero_cta: 'Descubrir la colección',
      nouveautes_etiqueta: 'Novedades',
      nouveautes_titulo: 'Nuevos lanzamientos',
      incontournables_etiqueta: 'Los imprescindibles',
      incontournables_titulo: 'Los más vendidos',
      tout_voir: 'Ver todo',
      etiqueta_new: 'Nuevo',
      etiqueta_best: 'Más vendido',
      banner_etiqueta: 'El espíritu MAISON',
      banner_titulo: 'La belleza está en lo esencial.',
      banner_texto:
        'Cada pieza de MAISON está pensada para traspasar las estaciones: tejidos nobles, ' +
        'cortes precisos y una elegancia que nunca grita. Menos ropa, mejor elegida.',
      footer_descripcion: 'Moda contemporánea francesa. Esenciales atemporales, pensados para durar.',
      footer_categorias: 'Categorías',
      footer_informaciones: 'Información',
      footer_contacto: 'Contacto',
      footer_derechos: 'Todos los derechos reservados.',
      footer_conception: 'Diseñado en Francia',
      cat_chaussures: 'Calzado',
      cat_chemises: 'Camisas',
      cat_pantalons: 'Pantalones',
      cat_accesorios: 'Complementos',
      info_condiciones: 'Términos y condiciones',
      info_privacidad: 'Política de privacidad',
      info_apropos: 'Sobre nosotros',
      info_servicio: 'Atención al cliente'
    }
  };

  const CLAVE_IDIOMA = 'maison-langue';

  function aplicarIdioma(idioma) {
    const textos = TRADUCCIONES[idioma] || TRADUCCIONES.fr;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const clave = el.getAttribute('data-i18n');
      if (textos[clave]) {
        el.textContent = textos[clave];
      }
    });

    // Placeholder del buscador (atributo, no texto)
    const campo = document.getElementById('champ-recherche');
    if (campo && textos.buscar_placeholder) {
      campo.placeholder = textos.buscar_placeholder;
    }

    document.documentElement.lang = idioma === 'es' ? 'es' : 'fr';

    // Estado visual de los botones FR / ES
    document.querySelectorAll('.langue-option').forEach(function (b) {
      const activo = b.dataset.langue === idioma;
      b.classList.toggle('langue-activa', activo);
      b.setAttribute('aria-pressed', String(activo));
    });

    try {
      localStorage.setItem(CLAVE_IDIOMA, idioma);
    } catch (e) { /* almacenamiento no disponible: se ignora */ }
  }

  function idiomaInicial() {
    let guardado = null;
    try {
      guardado = localStorage.getItem(CLAVE_IDIOMA);
    } catch (e) { /* ignorar */ }
    if (guardado === 'es' || guardado === 'fr') return guardado;
    return navigator.language && navigator.language.indexOf('es') === 0 ? 'es' : 'fr';
  }

  const boutonsLangue = document.querySelectorAll('.langue-option');
  boutonsLangue.forEach(function (bouton) {
    bouton.addEventListener('click', function () {
      aplicarIdioma(bouton.dataset.langue);
    });
  });

  // Idioma actual antes de mostrar la página (evita el parpadeo FR→EN)
  const idiomaActual = idiomaInicial();
  if (idiomaActual !== 'fr') {
    aplicarIdioma(idiomaActual);
  } else {
    aplicarIdioma('fr');
  }

  /* ------------------------------------------------------------------
   * 2. Menu mobile
   * ------------------------------------------------------------------ */
  const btnMenuMobile = document.getElementById('btn-menu-mobile');
  const btnFermerMenu = document.getElementById('btn-fermer-menu');
  const menuMobile = document.getElementById('menu-mobile');

  function ouvrirMenu() {
    menuMobile.classList.remove('hidden');
    menuMobile.classList.add('flex');
    btnMenuMobile.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function fermerMenu() {
    menuMobile.classList.add('hidden');
    menuMobile.classList.remove('flex');
    btnMenuMobile.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (btnMenuMobile && btnFermerMenu && menuMobile) {
    btnMenuMobile.addEventListener('click', ouvrirMenu);
    btnFermerMenu.addEventListener('click', fermerMenu);
    menuMobile.querySelectorAll('a').forEach(function (lien) {
      lien.addEventListener('click', fermerMenu);
    });
  }

  /* ------------------------------------------------------------------
   * 3. Recherche
   * ------------------------------------------------------------------ */
  const btnRecherche = document.getElementById('btn-recherche');
  const btnFermerRecherche = document.getElementById('btn-fermer-recherche');
  const panneauRecherche = document.getElementById('panneau-recherche');
  const champRecherche = document.getElementById('champ-recherche');
  const resultatsRecherche = document.getElementById('resultats-recherche');
  const formRecherche = document.getElementById('form-recherche');

  function ouvrirRecherche() {
    panneauRecherche.classList.remove('hidden');
    btnRecherche.setAttribute('aria-expanded', 'true');
    champRecherche.focus();
  }

  function fermerRecherche() {
    panneauRecherche.classList.add('hidden');
    btnRecherche.setAttribute('aria-expanded', 'false');
    champRecherche.value = '';
    resultatsRecherche.textContent = '';
  }

  if (btnRecherche && panneauRecherche) {
    btnRecherche.addEventListener('click', ouvrirRecherche);
    btnFermerRecherche.addEventListener('click', fermerRecherche);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        fermerRecherche();
        fermerMenuCompte();
      }
    });
  }

  if (formRecherche) {
    // La recherche renvoie vers le catalogue avec le mot-clé en paramètre
    formRecherche.addEventListener('submit', function (e) {
      e.preventDefault();
      const requete = champRecherche.value.trim();
      if (requete.length > 0) {
        window.location.href = 'catalog.html?recherche=' + encodeURIComponent(requete);
      }
    });

    champRecherche.addEventListener('input', function () {
      const requete = champRecherche.value.trim();
      const textos = TRADUCCIONES[idiomaActual] || TRADUCCIONES.fr;
      if (requete.length > 0) {
        resultatsRecherche.textContent = textos.buscar_ayuda.replace('{q}', requete);
      } else {
        resultatsRecherche.textContent = '';
      }
    });
  }

  /* ------------------------------------------------------------------
   * 4. Menu utilisateur déroulant
   * ------------------------------------------------------------------ */
  const btnCompte = document.getElementById('btn-compte');
  const menuCompte = document.getElementById('menu-compte');

  function fermerMenuCompte() {
    if (menuCompte && !menuCompte.classList.contains('hidden')) {
      menuCompte.classList.add('hidden');
      btnCompte.setAttribute('aria-expanded', 'false');
    }
  }

  if (btnCompte && menuCompte) {
    btnCompte.addEventListener('click', function (e) {
      e.stopPropagation();
      const estOuvert = !menuCompte.classList.contains('hidden');
      menuCompte.classList.toggle('hidden', estOuvert);
      btnCompte.setAttribute('aria-expanded', String(!estOuvert));
    });

    document.addEventListener('click', function (e) {
      if (!menuCompte.contains(e.target) && e.target !== btnCompte) {
        fermerMenuCompte();
      }
    });
  }

  /* ------------------------------------------------------------------
   * 5. Animations d'apparition au défilement
   *    Les sections entrent en douceur (fondu + léger décalage).
   * ------------------------------------------------------------------ */
  const elementosReveal = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('reveal-visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementosReveal.forEach(function (el) {
      observador.observe(el);
    });
  } else {
    // Navegadores sin soporte: mostrar todo directamente
    elementosReveal.forEach(function (el) {
      el.classList.add('reveal-visible');
    });
  }

  /* ------------------------------------------------------------------
   * 6. Ombre de la navbar au défilement
   * ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('shadow-sm', window.scrollY > 10);
    }, { passive: true });
  }
})();
