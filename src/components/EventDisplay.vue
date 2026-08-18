<script setup>
const props = defineProps({
  info: Object,
});
</script>

<template>
  <div v-if="info">
    <h2>Submitted Information</h2>

    <p><strong>Name:</strong> {{ info.name }}</p>
    <p><strong>Student ID:</strong> {{ info.studentId }}</p>
    <p><strong>Email:</strong> {{ info.email }}</p>
    <p><strong>Event:</strong> {{ info.event }}</p>
    <p><strong>Attendance:</strong> {{ info.attendance }}</p>
    <p>
      <strong>Confirmation:</strong>
      {{ info.confirmation ? "Confirmed" : "Not Confirmed" }}
    </p>
    <p><strong>Purpose:</strong> {{ info.purpose }}</p>
  </div>
</template>