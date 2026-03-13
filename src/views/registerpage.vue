<template>
    <div class="register-page">
      <h1>Register Page</h1>
      <form>
        <div>
          <label for="email">Email:</label>
          <input type="email" id="email" placeholder="Enter your email" />
        </div>
        <div>
          <label for="password">Password:</label>
          <input type="password" id="password" placeholder="Enter your password" />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  </template>
  
  <script>
  export default {
    name: "RegisterPage",
  };
  </script>
  
  <style scoped>
  .register-page {
    max-width: 600px;
    margin: auto;
    padding: 20px;
  }
  </style>
  