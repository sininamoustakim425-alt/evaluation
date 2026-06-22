<template>
  <section class="formations-section">
    <div class="formations-header">
      <h2 class="formations-title">Nos Formations</h2>
      <p class="formations-subtitle">Choisissez parmi {{ formations.length }} formations professionnelles certifiantes.</p>
    </div>
    <div class="formations-grid">
      <div class="formations-grid__item" v-for="formation in formations" :key="formation.id">
        <FormationCard :formation="formation" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { formations } from '../data/formations';
import FormationCard from '../components/FormationCard.vue';
</script>
