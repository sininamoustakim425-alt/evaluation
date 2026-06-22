<template>
  <section class="inscription-section">
    <div class="inscription-container">
      <div class="inscription-card">
        <div class="inscription-card-body">
          <p class="inscription-kicker">Rejoignez la prochaine session</p>
          <h2 class="inscription-title">Créer votre compte</h2>
          <p class="inscription-text">Renseignez vos informations pour recevoir les détails de la formation qui vous intéresse.</p>

          <form class="inscription-form" @submit.prevent="handleSubmit">
            <div class="form-grid">
              <div class="form-group">
                <label for="firstName" class="form-label">Prénom</label>
                <input id="firstName" v-model="form.firstName" type="text" class="form-control" placeholder="Votre prénom" />
              </div>
              <div class="form-group">
                <label for="lastName" class="form-label">Nom</label>
                <input id="lastName" v-model="form.lastName" type="text" class="form-control" placeholder="Votre nom" />
              </div>
            </div>

            <div class="form-grid">
              <div class="form-group">
                <label for="email" class="form-label">Email</label>
                <input id="email" v-model="form.email" type="email" class="form-control" placeholder="Votre email" />
              </div>
              <div class="form-group">
                <label for="phone" class="form-label">Téléphone</label>
                <input id="phone" v-model="form.phone" type="tel" class="form-control" placeholder="Votre téléphone" />
              </div>
            </div>

            <div class="form-group">
              <label for="formation" class="form-label">Formation souhaitée</label>
              <select id="formation" v-model="form.formation" class="form-control">
                <option value="">Choisissez une formation</option>
                <option value="Developpeur web">Développeur Web</option>
                <option value="Data">Data</option>
                <option value="Cybersécurité">Cybersécurité</option>
                <option value="Marketing digital">Marketing digital</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message" class="form-label">Votre objectif</label>
              <textarea id="message" v-model="form.message" class="form-control" rows="4" placeholder="Dites-nous en quelques mots pourquoi vous voulez vous inscrire"></textarea>
            </div>

            <button type="submit" class="inscription-button">S'inscrire</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue';

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  formation: '',
  message: '',
});

function handleSubmit() {
  if (!form.firstName || !form.lastName || !form.email || !form.formation) {
    return;
  }

  console.log('Inscription envoyée :', { ...form });

  form.firstName = '';
  form.lastName = '';
  form.email = '';
  form.phone = '';
  form.formation = '';
  form.message = '';
}
</script>
