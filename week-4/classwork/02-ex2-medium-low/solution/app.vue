<script setup>
const {
  data: messages,
  pending,
  error,
  refresh,
} = await useFetch("/api/messages");
const name = ref("");
const content = ref("");

async function submitMessage() {
  await $fetch("/api/messages", {
    method: "POST",
    body: { name: name.value, content: content.value },
  });
  name.value = "";
  content.value = "";
  await refresh();
}
</script>

<template>
  <main>
    <h1>สมุดเยี่ยม</h1>
    <form @submit.prevent="submitMessage">
      <input v-model="name" aria-label="ชื่อ" placeholder="ชื่อ" /><textarea
        v-model="content"
        aria-label="ข้อความ"
        placeholder="ข้อความ"
      /><button>ส่งข้อความ</button>
    </form>
    <p v-if="pending">กำลังโหลด</p>
    <p v-else-if="error">โหลดข้อมูลไม่สำเร็จ</p>
    <article v-for="message in messages" :key="message.id">
      <strong>{{ message.name }}</strong>
      <p>{{ message.content }}</p>
    </article>
  </main>
</template>
