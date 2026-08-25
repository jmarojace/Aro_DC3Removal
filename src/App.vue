<script setup>
import { ref } from "vue";
import StudentForm from "./components/StudentForm.vue";
import StudentDisplay from "./components/StudentDisplay.vue";

const student = ref(null);

function receiveStudent(studentData) {
  student.value = studentData;
}
</script>

<template>
  <div>
    <StudentForm @student-submitted="receiveStudent" />
    <StudentDisplay :student="student" />
  </div>
</template>