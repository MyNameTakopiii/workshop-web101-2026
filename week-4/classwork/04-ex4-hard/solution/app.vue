<script setup>
const {
  data: messages,
  pending,
  error: loadError,
  refresh,
} = await useFetch("/api/messages");
const name = ref("");
const content = ref("");
const busy = ref(false);
const actionError = ref("");
async function submitMessage() {
  busy.value = true;
  actionError.value = "";
  try {
    await $fetch("/api/messages", {
      method: "POST",
      body: { name: name.value, content: content.value },
    });
    name.value = "";
    content.value = "";
    await refresh();
  } catch (error) {
    actionError.value =
      error instanceof Error ? error.message : "ส่งข้อความไม่สำเร็จ";
  } finally {
    busy.value = false;
  }
}
async function deleteMessage(id) {
  actionError.value = "";
  try {
    await $fetch(`/api/messages/${id}`, { method: "DELETE" });
    await refresh();
  } catch (error) {
    actionError.value =
      error instanceof Error ? error.message : "ลบข้อความไม่สำเร็จ";
  }
}
</script>
<template>
  <main>
    <h1>สมุดเยี่ยม</h1>
    <form @submit.prevent="submitMessage">
      <input v-model="name" aria-label="ชื่อ" required /><textarea
        v-model="content"
        aria-label="ข้อความ"
        required
      /><button :disabled="busy">{{ busy ? "กำลังส่ง" : "ส่งข้อความ" }}</button>
    </form>
    <p v-if="pending">กำลังโหลดข้อมูล</p>
    <p v-if="loadError" role="alert">โหลดข้อมูลไม่สำเร็จ</p>
    <p v-if="actionError" role="alert">{{ actionError }}</p>
    <article v-for="m in messages" :key="m.id">
      <strong>{{ m.name }}</strong>
      <p>{{ m.content }}</p>
      <button type="button" @click="deleteMessage(m.id)">ลบ</button>
    </article>
  </main>
</template>
