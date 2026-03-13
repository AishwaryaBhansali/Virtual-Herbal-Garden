<template>
    <div>
      <h1>Forgot Password</h1>
      <form @submit.prevent="requestPasswordReset">
        <div>
          <label>Email</label>
          <input type="email" v-model="email" required />
        </div>
        <button type="submit">Request Reset</button>
      </form>
      <p v-if="message">{{ message }}</p>
    </div>
  </template>
  
  <script>
  import axios from 'axios';
  
  export default {
    data() {
      return {
        email: '',
        message: '',
      };
    },
    methods: {
        async requestPasswordReset() {
      try {
        // Configure Axios instance inline
        const api = axios.create({
          baseURL: 'http://localhost:5000/api/', // Replace with your backend's URL
        });

        // Use the configured Axios instance for the request
        const response = await api.post('/forgot-password', { email: this.email });
        this.message = response.data.message;
      } catch (error) {
        this.message = error.response?.data?.error || 'An error occurred.';
      }
    },
    },
  };
  </script>
  