<template>
  <div>
    <h1>Reset Your Password</h1>
    <form @submit.prevent="submitForm">
      <div>
        <label for="password">New Password</label>
        <input
          type="password"
          id="password"
          v-model="newPassword"
          placeholder="Enter new password"
          required
        />
      </div>
      <button type="submit">Reset Password</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      newPassword: '',
      token: '', // Token extracted from the URL
    };
  },
  created() {
    // Extract the token from the URL
    const queryParams = new URLSearchParams(window.location.search);
    this.token = queryParams.get('token');

    if (!this.token) {
      alert('Invalid or missing token.');
      this.$router.push('/'); // Redirect to home page if no token
    }
  },
  methods: {
    async submitForm() {
      try {
        // Send token and new password to the backend
        const response = await axios.post('http://localhost:5000/api/', {
          token: this.token,
          newPassword: this.newPassword,
        });

        alert(response.data.message);
        this.$router.push('/login'); // Redirect to login page
      } catch (error) {
        console.error('Error resetting password:', error);
        alert(error.response?.data?.error || 'An error occurred.');
      }
    },
  },
};
</script>

<style scoped>
/* Add styling as needed */
form {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
form div {
  margin-bottom: 15px;
}
form label {
  display: block;
  font-weight: bold;
}
form input {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 3px;
}
form button {
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
}
form button:hover {
  background-color: #0056b3;
}
</style>
