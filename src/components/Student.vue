<!-- <script setup>
import { ref } from 'vue'
import Student from './Student.vue'

const name = ref('')
const age = ref('')
const address = ref('')
const course = ref('')
const year = ref('')

const fname = ref('')
const lname = ref('')
const mi = ref('')
const email = ref('')
const birthdate = ref('')
const description = ref('')

const message = ref('No changes yet.')

function submitForm() {
  alert('Registration Successful!')
}

function receiveMessage(data) {
  message.value = data
}
</script>

<template>
  <div>
    
    <h1>Welcome Form</h1>

    <form>
      <input
        v-model="name"
        type="text"
        placeholder="Name"
        required
      />
      <br><br>

      <input
        v-model="age"
        type="number"
        placeholder="Age"
        required
      />
      <br><br>

      <input
        v-model="address"
        type="text"
        placeholder="Address"
        required
      />
      <br><br>

      <input
        v-model="course"
        type="text"
        placeholder="Course"
        required
      />
      <br><br>

      <input
        v-model="year"
        type="number"
        placeholder="Year"
        required
      />
    </form>

    <h2>Welcome!</h2>

    <p>Name: {{ name }}</p>
    <p>Age: {{ age }}</p>
    <p>Address: {{ address }}</p>
    <p>Course: {{ course }}</p>
    <p>Year: {{ year }}</p>

    <hr>

    <h1>Registration Form</h1>

    <form @submit.prevent="submitForm">

      <input
        v-model="fname"
        type="text"
        placeholder="First Name"
        required
      />
      <br><br>

      <input
        v-model="lname"
        type="text"
        placeholder="Last Name"
        required
      />
      <br><br>

      <input
        v-model="mi"
        type="text"
        placeholder="Middle Initial"
        maxlength="1"
        required
      />
      <br><br>

      <input
        v-model="address"
        type="text"
        placeholder="Address"
        required
      />
      <br><br>

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        required
      />
      <br><br>

      <input
        v-model="birthdate"
        type="date"
        required
      />
      <br><br>

      <textarea
        v-model="description"
        placeholder="Short description about yourself"
        required
      ></textarea>

      <br><br>

      <button type="submit">Register</button>
    </form>

    <h2>Registration Information</h2>

    <p>Name: {{ fname }} {{ mi }}. {{ lname }}</p>
    <p>Address: {{ address }}</p>
    <p>Email: {{ email }}</p>
    <p>Birthdate: {{ birthdate }}</p>
    <p>Description: {{ description }}</p>

    <hr>

    <!-- PARENT TO CHILD / CHILD TO PARENT -->
    <!-- <h1>Parent and Child Component</h1>

    <p>Parent Message: {{ message }}</p> -->

    <!-- <Student
      :name="fname"
      :age="Number(age)"
      :course="course"
      :year="Number(year)"
      :address="address"
      @student-change="receiveMessage" -->
    />
  <!-- </div>
</template> --> -->