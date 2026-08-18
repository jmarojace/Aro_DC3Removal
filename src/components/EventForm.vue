<script setup>
import { ref } from "vue";

const emit = defineEmits(["registration-submitted"]);

const participantName = ref("");
const studentId = ref("");
const email = ref("");
const event = ref("");
const attendance = ref("");
const confirmation = ref(false);
const purpose = ref("");

function submitForm() {
  emit("registration-submitted", {
    name: participantName.value,
    studentId: studentId.value,
    email: email.value,
    event: event.value,
    attendance: attendance.value,
    confirmation: confirmation.value,
    purpose: purpose.value,
  });
}
</script>

<template>
  <form @submit.prevent="submitForm">
    <input v-model="participantName" type="text" placeholder="Participant Name" />

    <input v-model="studentId" type="text" placeholder="Student ID" />

    <input v-model="email" type="email" placeholder="Email" />

    <select v-model="event">
      <option disabled value="">Select Event</option>
      <option>Intramurals</option>
      <option>IT Week</option>
      <option>Technology Summit</option>
      <option>Student Leadership Seminar</option>
    </select>

    <p>Attendance Type</p>
    <label>
      <input v-model="attendance" type="radio" value="On-site" />
      On-site
    </label>

    <label>
      <input v-model="attendance" type="radio" value="Online" />
      Online
    </label>

    <br /><br />

    <label>
      <input v-model="confirmation" type="checkbox" />
      I confirm my participation in this event.
    </label>

    <textarea
      v-model="purpose"
      placeholder="Purpose"
    ></textarea>

    <button type="submit">Submit Registration</button>
  </form>
</template>