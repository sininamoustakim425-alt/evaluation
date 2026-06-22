<template>
  <section class="favoris-section">
    <div class="favoris-header">
      <h2 class="favoris-title">Mes Favoris</h2>
      <p class="favoris-subtitle">
        {{ store.favoris.length }} formation{{ store.favoris.length !== 1 ? 's' : '' }} enregistrée{{ store.favoris.length !== 1 ? 's' : '' }}.
      </p>
    </div>

    <!-- Liste des favoris -->
    <div class="favoris-grid" v-if="store.favoris.length > 0">
      <div class="favoris-grid__item" v-for="formation in store.favoris" :key="formation.id">
        <div class="favoris-card-wrapper">
          <FormationCard :formation="formation" />
          <button class="favoris-remove-btn" @click="store.supprimer(formation.id)" title="Retirer des favoris">
            ✕ Retirer
          </button>
        </div>
      </div>
    </div>

    <!-- État vide -->
    <div class="favoris-empty" v-else>
      <div class="favoris-empty__icon">🔖</div>
      <h3 class="favoris-empty__title">Aucun favori pour l'instant</h3>
      <p class="favoris-empty__text">Explorez nos formations et ajoutez vos préférées ici.</p>
      <router-link to="/formations" class="favoris-btn">Découvrir les formations</router-link>
    </div>

  </section>
</template>

<script setup>
import { useFavorisStore } from '../stores/favoris';
import FormationCard from '../components/FormationCard.vue';

const store = useFavorisStore();
</script>
