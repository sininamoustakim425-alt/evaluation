
<template>
  <!-- Copie du hero pour pouvoir l'expliquer et la réutiliser -->
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-badge">Nouvelle session 2026</div>
      <h1 class="hero-title">Bienvenue chez <span class="hero-title--accent">DWWM Academy</span></h1>
      <p class="hero-subtitle">Découvrez nos formations professionnelles certifiantes et lancez votre carrière dans le numérique.</p>

      <div class="hero-actions">
        <router-link to="/formations" class="hero-btn hero-btn--primary">Voir les formations</router-link>
        <router-link to="/contact" class="hero-btn hero-btn--outline">Nous contacter</router-link>
      </div>

      <div class="hero-stats">
        <div class="hero-stat">
          <span class="hero-stat__value">8+</span>
          <span class="hero-stat__label">Formations</span>
        </div>
        <div class="hero-stat__divider"></div>
        <div class="hero-stat">
          <span class="hero-stat__value">100%</span>
          <span class="hero-stat__label">En ligne</span>
        </div>
        <div class="hero-stat__divider"></div>
        <div class="hero-stat">
          <span class="hero-stat__value">Certifiant</span>
          <span class="hero-stat__label">Diplôme reconnu</span>
        </div>
      </div>
    </div>
  </section>
</template>
