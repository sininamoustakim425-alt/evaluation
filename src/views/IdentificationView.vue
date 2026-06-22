<template>
  <section class="identification-section">
    <div class="identification-container">
      <div class="identification-card">
        <div class="identification-card-body">
          <p class="identification-kicker">Accès rapide</p>
          <h2 class="identification-title">S'identifier selon votre statut</h2>
          <p class="identification-text">Choisissez votre profil pour accéder à l’accompagnement qui vous correspond.</p>

          <div class="status-tabs">
            <button
              v-for="option in statusOptions"
              :key="option.value"
              type="button"
              class="status-tab"
              :class="{ 'status-tab--active': form.status === option.value }"
              @click="form.status = option.value"
            >
              {{ option.label }}
            </button>
          </div>

          <div class="status-panel">
            <h3>{{ currentStatus.title }}</h3>
            <p>{{ currentStatus.description }}</p>
          </div>

          <form class="identification-form" @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="status" class="form-label">Votre statut</label>
              <select id="status" v-model="form.status" class="form-control">
                <option v-for="option in statusOptions" :key="option.value" :value="option.value">
                  {{ option.label }}
                </option>
              </select>
            </div>

            <div class="form-group">
              <label for="email" class="form-label">Email</label>
              <input id="email" v-model="form.email" type="email" class="form-control" placeholder="Votre email" />
            </div>

            <div class="form-group" v-if="currentStatus.extraLabel">
              <label :for="currentStatus.extraKey" class="form-label">{{ currentStatus.extraLabel }}</label>
              <input
                :id="currentStatus.extraKey"
                v-model="form.extraValue"
                type="text"
                class="form-control"
                :placeholder="currentStatus.extraPlaceholder"
              />
            </div>

            <button type="submit" class="identification-button">Valider mon identification</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive } from 'vue';

const statusOptions = [
  {
    value: 'etudiant',
    label: 'Étudiant',
    title: 'Profil étudiant',
    description: 'Découvrez les formations adaptées à votre parcours et à vos objectifs.',
    extraLabel: 'Établissement',
    extraKey: 'school',
    extraPlaceholder: 'Nom de votre établissement',
  },
  {
    value: 'salarie',
    label: 'Salarié',
    title: 'Profil salarié',
    description: 'Accédez à des formations pour renforcer vos compétences professionnelles.',
    extraLabel: 'Entreprise',
    extraKey: 'company',
    extraPlaceholder: 'Nom de votre entreprise',
  },
  {
    value: 'demandeur',
    label: 'Demandeur d’emploi',
    title: 'Profil demandeur d’emploi',
    description: 'Trouvez des parcours orientés vers l’emploi et la reconversion.',
    extraLabel: 'Dernier poste',
    extraKey: 'lastJob',
    extraPlaceholder: 'Votre dernier poste',
  },
  {
    value: 'reconversion',
    label: 'Reconvertion',
    title: 'Profil reconversion',
    description: 'Bénéficiez d’un accompagnement pour préparer votre nouvelle carrière.',
    extraLabel: 'Projet',
    extraKey: 'project',
    extraPlaceholder: 'Votre projet professionnel',
  },
];

const form = reactive({
  status: 'etudiant',
  email: '',
  extraValue: '',
});

const currentStatus = computed(() => {
  return statusOptions.find((option) => option.value === form.status) || statusOptions[0];
});

function handleSubmit() {
  if (!form.email || !form.status) {
    return;
  }

  console.log('Identification envoyée :', { ...form });

  form.email = '';
  form.extraValue = '';
}
</script>
