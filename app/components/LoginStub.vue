<template>
  <div class="modal-backdrop" role="presentation" @click.self="$emit('close')">
    <section class="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <button class="modal-close" type="button" aria-label="Close login" @click="$emit('close')">×</button>
      <h2 id="login-title">로그인</h2>
      <p>Development stub only. This form does not call the original backend.</p>

      <form class="login-form" @submit.prevent="submit">
        <label>
          아이디
          <input v-model="form.username" autocomplete="username" placeholder="demo-user" />
        </label>
        <label>
          비밀번호
          <input v-model="form.password" type="password" autocomplete="current-password" placeholder="••••••••" />
        </label>
        <button class="btn btn-primary" type="submit">Stub login</button>
      </form>

      <p v-if="message" class="form-message">{{ message }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
defineEmits<{ close: [] }>()

const { login } = useStubAuth()
const form = reactive({ username: '', password: '' })
const message = ref('')

function submit() {
  const result = login({ username: form.username || 'demo-user', password: form.password })
  message.value = result.message
}
</script>
