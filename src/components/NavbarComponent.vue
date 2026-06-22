<template>
  <nav class="navbar" :class="{ 'navbar--scrolled': scrolled }">
    <div class="navbar-inner">

      <!-- ── Logo ── -->
      <router-link class="navbar-brand" to="/" @click="closeMenu">
        <span class="brand-icon-wrap">
          <svg class="brand-icon-svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="10" fill="url(#logo-grad)"/>
            <path d="M16 7L24 11.5V20.5L16 25L8 20.5V11.5L16 7Z" fill="white" fill-opacity="0.15"/>
            <path d="M16 10L22 13.5V18.5L16 22L10 18.5V13.5L16 10Z" fill="white" fill-opacity="0.25"/>
            <circle cx="16" cy="16" r="4" fill="white" fill-opacity="0.9"/>
            <circle cx="16" cy="16" r="2" fill="url(#logo-grad)"/>
            <defs>
              <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
                <stop stop-color="#4a6cf7"/>
                <stop offset="1" stop-color="#8b5cf6"/>
              </linearGradient>
            </defs>
          </svg>
          <span class="brand-icon-glow"></span>
        </span>
        <span class="brand-text">
          <span class="brand-main">DWWM</span><span class="brand-accent">Academy</span>
        </span>
      </router-link>

      <!-- ── Nav desktop ── -->
      <div class="navbar-center" ref="navCenter">
        <span class="nav-pill" :style="pillStyle"></span>
        <ul class="navbar-links" ref="linksRef">
          <li>
            <router-link class="nav-link" to="/">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              Accueil
            </router-link>
          </li>
          <li>
            <router-link class="nav-link" to="/formations">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
              </svg>
              Formations
            </router-link>
          </li>
          <li>
            <router-link class="nav-link nav-link--fav" to="/favoris">
              <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
              </svg>
              Favoris
              <span class="badge" v-if="store.favoris.length > 0" :key="store.favoris.length">
                {{ store.favoris.length }}
                <span class="badge-ring"></span>
              </span>
            </router-link>
          </li>
        </ul>
      </div>

      <!-- ── Actions profil ── -->
      <div class="nav-actions">
        <router-link class="nav-action nav-action--secondary" to="/identification" @click="closeMenu">
          S'identifier
        </router-link>
        <router-link class="nav-cta" to="/inscription" @click="closeMenu">
          S'inscrire
        </router-link>
      </div>

      <!-- ── Hamburger ── -->
      <button
        class="hamburger"
        :class="{ 'is-active': menuOpen }"
        @click="toggleMenu"
        aria-label="Ouvrir le menu"
      >
        <span class="ham-line"></span>
        <span class="ham-line"></span>
        <span class="ham-line"></span>
      </button>
    </div>

    <!-- ── Overlay mobile ── -->
    <Transition name="fade">
      <div v-if="menuOpen" class="drawer-overlay" @click="closeMenu"></div>
    </Transition>

    <!-- ── Drawer mobile ── -->
    <Transition name="drawer">
      <div v-if="menuOpen" class="mobile-drawer">
        <div class="drawer-header">
          <span class="drawer-brand">
            <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="10" fill="url(#logo-grad2)"/>
              <circle cx="16" cy="16" r="4" fill="white" fill-opacity="0.9"/>
              <defs>
                <linearGradient id="logo-grad2" x1="0" y1="0" x2="32" y2="32">
                  <stop stop-color="#4a6cf7"/>
                  <stop offset="1" stop-color="#8b5cf6"/>
                </linearGradient>
              </defs>
            </svg>
            Navigation
          </span>
          <button class="drawer-close" @click="closeMenu" aria-label="Fermer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <ul class="drawer-links">
          <li>
            <router-link class="drawer-link" to="/" @click="closeMenu">
              <span class="drawer-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </span>
              Accueil
            </router-link>
          </li>
          <li>
            <router-link class="drawer-link" to="/formations" @click="closeMenu">
              <span class="drawer-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
                </svg>
              </span>
              Formations
            </router-link>
          </li>
          <li>
            <router-link class="drawer-link" to="/favoris" @click="closeMenu">
              <span class="drawer-link-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
                </svg>
              </span>
              Favoris
              <span class="badge badge--drawer" v-if="store.favoris.length > 0">{{ store.favoris.length }}</span>
            </router-link>
          </li>
        </ul>

        <div class="drawer-footer">
          <router-link class="drawer-cta drawer-cta--secondary" to="/identification" @click="closeMenu">
            S'identifier
          </router-link>
          <router-link class="drawer-cta" to="/inscription" @click="closeMenu">
            S'inscrire
          </router-link>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useFavorisStore } from '../stores/favoris';

const store = useFavorisStore();
const route  = useRoute();

const scrolled  = ref(false);
const menuOpen  = ref(false);
const linksRef  = ref(null);
const pillStyle = ref({ left: '0px', width: '0px', opacity: '0' });

function updatePill() {
  nextTick(() => {
    const list   = linksRef.value;
    const active = list?.querySelector('.router-link-active');
    if (!active || !list) return;
    const lr = list.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    pillStyle.value = {
      left:    `${ar.left - lr.left}px`,
      width:   `${ar.width}px`,
      opacity: '1',
    };
  });
}

watch(() => route.path, updatePill);
onMounted(() => {
  updatePill();
  window.addEventListener('scroll', onScroll);
  window.addEventListener('resize', updatePill);
});
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', updatePill);
});

function onScroll()  { scrolled.value = window.scrollY > 12; }
function toggleMenu(){ menuOpen.value = !menuOpen.value; }
function closeMenu() { menuOpen.value = false; }
</script>
