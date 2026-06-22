<template>
  <section class="detail-section" v-if="formation">
    <div class="detail-container">
      <router-link to="/formations" class="detail-back">← Retour aux formations</router-link>

      <div class="detail-header">
        <div class="detail-badges">
          <span class="detail-niveau" :class="`detail-niveau--${niveauClass}`">{{ formation.niveau }}</span>
          <span class="detail-duree">{{ formation.duree }}</span>
        </div>
        <h1 class="detail-title">{{ formation.titre }}</h1>
        <p class="detail-description">{{ formation.description }}</p>
      </div>

      <div class="detail-body">
        <div class="detail-info-grid">
          <div class="detail-info-card">
            <span class="detail-info-card__icon">📅</span>
            <span class="detail-info-card__label">Durée</span>
            <span class="detail-info-card__value">{{ formation.duree }}</span>
          </div>
          <div class="detail-info-card">
            <span class="detail-info-card__icon">🎯</span>
            <span class="detail-info-card__label">Niveau</span>
            <span class="detail-info-card__value">{{ formation.niveau }}</span>
          </div>
          <div class="detail-info-card">
            <span class="detail-info-card__icon">💶</span>
            <span class="detail-info-card__label">Prix</span>
            <span class="detail-info-card__value">{{ formation.prix }} €</span>
          </div>
        </div>

        <div class="detail-actions">
          <button class="detail-btn-favoris" :class="{ active: estFavori }" @click="toggleFavori">
            <span>{{ estFavori ? '♥' : '♡' }}</span>
            {{ estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris' }}
          </button>
          <router-link to="/contact" class="detail-btn-contact">Nous contacter</router-link>
        </div>
      </div>
    </div>
  </section>

  <section class="detail-section" v-else>
    <div class="detail-container detail-notfound">
      <p>Formation introuvable.</p>
      <router-link to="/formations" class="detail-back">← Retour aux formations</router-link>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { formations } from '../data/formations';
import { useFavorisStore } from '../stores/favoris';

const route = useRoute();
const store = useFavorisStore();

const formation = computed(() =>
  formations.find(f => f.id === Number(route.params.id))
);

const niveauClass = computed(() => {
  const map = { 'Débutant': 'debutant', 'Intermédiaire': 'intermediaire', 'Avancé': 'avance' };
  return map[formation.value?.niveau] ?? 'debutant';
});

const estFavori = computed(() =>
  store.favoris.some(f => f.id === formation.value?.id)
);

function toggleFavori() {
  if (estFavori.value) {
    store.supprimer(formation.value.id);
  } else {
    store.ajouter(formation.value);
  }
}
</script>
