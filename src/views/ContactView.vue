<template>
  <section class="contact-section">
    <div class="contact-container">
      <div class="contact-card">
        <div class="contact-card-body">
          <h2 class="contact-title">Contactez-nous</h2>
          <form class="contact-form" @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="name" class="form-label">Nom</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                class="form-control"
                placeholder="Votre nom"
              />
            </div>
            <div class="form-group">
              <label for="email" class="form-label">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-control"
                placeholder="Votre email"
              />
            </div>
            <div class="form-group">
              <label for="message" class="form-label">Message</label>
              <textarea
                id="message"
                v-model="form.message"
                class="form-control"
                rows="5"
                placeholder="Écrivez votre message"
              ></textarea>
            </div>
            <button type="submit" class="contact-button">Envoyer</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue';

const form = reactive({
  name: '',
  email: '',
  message: '',
});

function handleSubmit() {
  if (!form.name || !form.email || !form.message) {
    return;
  }

  console.log('Formulaire envoyé :', { ...form });

  form.name = '';
  form.email = '';
  form.message = '';
}
</script>