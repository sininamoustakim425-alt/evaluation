<template>
  <article class="card">
    <div class="card-header">
      <span class="card-niveau" :class="`card-niveau--${niveauClass}`">{{ formation.niveau }}</span>
      <button class="card-favori-btn" :class="{ active: estFavori }" @click.prevent="toggleFavori" :title="estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris'">
        {{ estFavori ? '♥' : '♡' }}
      </button>
    </div>
    <div class="card-body">
      <h5 class="card-title">{{ formation.titre }}</h5>
      <p class="card-meta">{{ formation.duree }}</p>
      <p class="card-text">{{ formation.description }}</p>
    </div>
    <div class="card-footer">
      <span class="card-prix">{{ formation.prix }} €</span>
      <router-link :to="`/formations/${formation.id}`" class="card-btn">Voir détails</router-link>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import { useFavorisStore } from '../stores/favoris';

const props = defineProps({ formation: Object });
const store = useFavorisStore();

const niveauClass = computed(() => {
  const map = { 'Débutant': 'debutant', 'Intermédiaire': 'intermediaire', 'Avancé': 'avance' };
  return map[props.formation.niveau] ?? 'debutant';
});

const estFavori = computed(() =>
  store.favoris.some(f => f.id === props.formation.id)
);

function toggleFavori() {
  if (estFavori.value) {
    store.supprimer(props.formation.id);
  } else {
    store.ajouter(props.formation);
  }
}
</script>
