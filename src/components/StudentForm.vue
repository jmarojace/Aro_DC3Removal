<script setup>
import { ref } from "vue";

const emit = defineEmits(["student-submitted"]);

const studentName = ref("");
const studentId = ref("");
const course = ref("");
const yearLevel = ref("");
const email = ref("");

function submitStudent() {
  const student = {
    name: studentName.value,
    studentId: studentId.value,
    course: course.value,
    yearLevel: yearLevel.value,
    email: email.value
  };

  emit("student-submitted", student);
}
</script>

<template>
  <div class="form-container">
    <h2>Student Information Form</h2>

    <form @submit.prevent="submitStudent">
      <label>Student Name:</label>
      <input
        type="text"
        v-model="studentName"
        placeholder="Enter student name"
        required
      />

      <label>Student ID:</label>
      <input
        type="text"
        v-model="studentId"
        placeholder="Enter student ID"
        required
      />

      <label>Course:</label>
      <select v-model="course" required>
        <option value="">Select Course</option>
        <option value="BSIT">BSIT</option>
        <option value="BSCS">BSCS</option>
        <option value="BSIS">BSIS</option>
      </select>

      <label>Year Level:</label>

      <div class="radio-group">
        <label>
          <input type="radio" value="1st Year" v-model="yearLevel" required />
          1st Year
        </label>

        <label>
          <input type="radio" value="2nd Year" v-model="yearLevel" />
          2nd Year
        </label>

        <label>
          <input type="radio" value="3rd Year" v-model="yearLevel" />
          3rd Year
        </label>

        <label>
          <input type="radio" value="4th Year" v-model="yearLevel" />
          4th Year
        </label>
      </div>

      <label>Email:</label>
      <input
        type="email"
        v-model="email"
        placeholder="Enter email"
        required
      />

      <button type="submit">Submit Student</button>
    </form>
  </div>
</template>

<style scoped>


form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.radio-group label {
  display: flex;
  gap: 5px;
}

button {
  margin-top: 10px;
  padding: 10px;
  font-size: 16px;
  cursor: pointer;
}
</style>