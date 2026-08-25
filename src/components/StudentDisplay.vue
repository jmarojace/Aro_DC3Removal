<script setup>
defineProps({
  student: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <div v-if="student" class="display-container">
    <h2>Student Information</h2>

    <p><strong>Name:</strong> {{ student.name }}</p>
    <p><strong>Student ID:</strong> {{ student.studentId }}</p>
    <p><strong>Course:</strong> {{ student.course }}</p>
    <p><strong>Year Level:</strong> {{ student.yearLevel }}</p>
    <p><strong>Email:</strong> {{ student.email }}</p>
  </div>
</template>
