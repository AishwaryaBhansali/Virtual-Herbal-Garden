<template>
  <div id="app">
    <!-- Header -->
    <header class="bg-green-600">
      <div class="container mx-auto flex justify-between items-center p-6 text-white">
        <div class="flex items-center space-x-2">
          <img src="@/assets/Images/weblogo.png" class="h-10 w-auto" alt="MoAYUSH Logo"> <!-- Add your logo here -->
          <h1 class="text-3xl font-bold">
            <router-link to="/" class="hover:text-green-300" style="font-family: Georgia; font-size: small;">
              <span style="display: block; margin-bottom: -4px;">Government of India</span>
              <span style="display: block;">Ministry of AYUSH</span>
            </router-link>
          </h1>
        </div>
        <nav>
          <ul class="flex space-x-4 relative">
            <li><router-link to="/home" class="flex items-center hover:bg-green-700 px-3 py-2 rounded">Home</router-link></li>
            <li><router-link to="/about-us" class="flex items-center hover:bg-green-700 px-3 py-2 rounded">About</router-link></li>
            <li class="relative group">
              <router-link to="#" class="flex items-center px-3 py-2 rounded hover:bg-green-700">Explore <i class="fa fa-caret-down pl-1"></i></router-link>
              <ul class="absolute hidden group-hover:block bg-green-600 mt-1">
                <li><router-link to="/plants-directory" class="block px-3 py-2 hover:bg-green-700">Plants Directory</router-link></li>
                <li><router-link to="/virtual-tour" class="block px-3 py-2 hover:bg-green-700">Virtual Tour</router-link></li>
                <!-- <li><router-link to="/build-your-garden" class="block px-3 py-2 hover:bg-green-700">Build Your Garden</router-link></li>
                <li><router-link to="/ai-recommendations" class="block px-3 py-2 hover:bg-green-700">AI Recommendations</router-link></li> -->
                <li><router-link to="/blog" class="block px-3 py-2 hover:bg-green-700">Blog</router-link></li>
                <!-- <li><router-link to="/shop" class="block px-3 py-2 hover:bg-green-700">Shop</router-link></li> -->
              </ul>
            </li>
            <li><router-link to="/virtual-tour" class="flex items-center hover:bg-green-700 px-3 py-2 rounded">Virtual Tour</router-link></li>
            <li><router-link to="/contact-us" class="flex items-center hover:bg-green-700 px-3 py-2 rounded">Contact Us</router-link></li>
          </ul>
        </nav>
        <div class="flex items-center space-x-4">
          <!-- Search Box -->
          <div class="flex items-center">
            <input type="text" v-model="searchQuery" placeholder="Search..." class="rounded-l-full pl-4 py-2">
            <button @click="performSearch" class="bg-green-600 p-2 rounded-r-full">
              <i class="fas fa-search text-white"></i>
            </button>
          </div>
          <!-- User Profile Icon -->
          <router-link to="/login"><i class="fas fa-user-circle text-2xl"></i></router-link>
          <!-- Shopping Cart Icon -->
          <!-- <router-link to="/shop"><i class="fas fa-shopping-cart text-2xl"></i></router-link> -->
          <!-- Bookmark Icon -->
          <router-link to="/bookmark"><i class="fas fa-bookmark text-2xl"></i></router-link>
        </div>
      </div>
    </header>
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      searchQuery: '',
    };
  },
  methods: {
    performSearch() {
      console.log('Search Query:', this.searchQuery);
    },
  },
};
</script>

<style scoped>
/* Responsive Styles */

/* General: Make navigation and icons stack for smaller screens */
@media (max-width: 1024px) { /* Tablets */
  .container {
    flex-wrap: wrap;
    justify-content: center; /* Center content */
  }

  nav ul {
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px; /* Add spacing between nav items */
  }

  nav ul li {
    flex: 1 1 auto; /* Let nav items take up space evenly */
    text-align: center;
  }
}

@media (max-width: 768px) { /* Mobile Devices */
  .container {
    flex-direction: column; /* Stack header items vertically */
    align-items: center; /* Center-align the content */
  }

  /* Adjust header logo and title for mobile */
  .container h1 {
    text-align: center;
    width: 100%;
  }

  /* Adjust navigation for mobile */
  nav ul {
    flex-direction: column;
    gap: 12px;
    width: 100%; /* Full width for nav items */
  }

  nav ul li {
    flex: 1 1 100%; /* Nav items stack on top of each other */
    text-align: center;
  }

  /* Adjust icons layout for mobile */
  .flex.items-center.space-x-4 {
    justify-content: space-evenly;
    width: 100%;
  }

  .flex.items-center input {
    width: 100%; /* Full width search bar for mobile */
    margin-bottom: 10px;
  }
}
/* Update the navbar to be more thematic */
header {
  background-color: rgba(0, 0, 0, 0.3); /* Transparent dark background for the navbar */
  backdrop-filter: blur(10px); /* Optional: adds a subtle blur effect */
  position: sticky;
  top: 0;
  z-index: 1000; /* Ensures navbar stays on top of other content */
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}

.nav-item {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  font-size: 1.2rem;
  font-weight: bold;
  transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out;
  border-radius: 8px;
}

.nav-item:hover, .nav-item:focus {
  background-color: rgba(255, 255, 255, 0.2); /* Subtle translucent hover effect */
  color: #ccff90; /* Light green hover text */
}

.search-bar {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  width: 200px;
  outline: none;
  transition: box-shadow 0.3s ease-in-out;
}

.search-bar:focus {
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.5); /* Green glow on focus */
}

.search-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.5rem;
  margin-left: 0.5rem;
  transition: color 0.3s ease-in-out;
}

.search-btn:hover {
  color: #ccff90; /* Match hover color with nav-item */
}

button {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.5rem;
  transition: color 0.3s ease-in-out;
}

button:hover {
  color: #ccff90; /* Light green hover color */
}

@media (max-width: 768px) {
  nav ul {
    flex-direction: column;
    gap: 1rem;
  }
}
input[type="text"] {
  background-color: rgba(255, 255, 255, 0.2); /* Slightly translucent background for input field */
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  outline: none;
}

input[type="text"]::placeholder {
  color: rgba(255, 255, 255, 0.6); /* Light placeholder text */
}

input[type="text"]:focus {
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.5); /* Subtle green glow on focus */
}
</style>