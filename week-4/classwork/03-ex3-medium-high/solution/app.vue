<script setup>
const { data: messages, refresh } = await useFetch("/api/messages");
const name = ref("");
const content = ref("");
const error = ref("");
async function submitMessage() {
  error.value = "";
  try {
    // URL และ method ต้องตรงกับ route POST ของ Nitro
    await $fetch("/api/messages", {
      method: "POST",
      body: { name: name.value, content: content.value },
    });
    name.value = "";
    content.value = "";
    await refresh();
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : "ส่งข้อความไม่สำเร็จ";
  }
}
</script>
<template>
  <main>
    <h1>สมุดเยี่ยม</h1>
    <form @submit.prevent="submitMessage">
      <input v-model="name" aria-label="ชื่อ" /><textarea
        v-model="content"
        aria-label="ข้อความ"
      /><button>ส่ง</button>
    </form>
    <p role="alert">{{ error }}</p>
    <article v-for="m in messages" :key="m.id">
      {{ m.name }}: {{ m.content }}
    </article>
  </main>
</template>
