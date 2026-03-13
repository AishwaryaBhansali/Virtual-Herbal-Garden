<template>
  <div class="plants-directory">
    <header class="directory-header bg-green-600 text-white p-6">
      <h1 class="text-3xl font-bold">Plants Directory</h1>
      <input type="text" placeholder="Search plants..." v-model="searchQuery" @input="filterPlants" class="search-input px-4 py-2 rounded" />
    </header>

    <div class="filters-container p-6 bg-gray-100 flex justify-between items-center">
      <div>
        <button @click="toggleFilterType" class="bg-green-500 text-white px-4 py-2 rounded">Filter: {{ filterType }}</button>
      </div>
      <select v-if="filterType === 'Sector'" v-model="selectedFilter" @change="applyFilter" class="filter-select rounded p-2">
        <option value="all">All ({{ countEntries('all') }})</option>
        <option value="ayurveda">Ayurveda ({{ countEntries('ayurveda') }})</option>
        <option value="yoga">Yoga ({{ countEntries('yoga') }})</option>
        <option value="unani">Unani ({{ countEntries('unani') }})</option>
        <option value="siddha">Siddha ({{ countEntries('siddha') }})</option>
        <option value="homeopathy">Homeopathy ({{ countEntries('homeopathy') }})</option>
      </select>
      <select v-else v-model="sortOrder" @change="sortPlants" class="sort-select rounded p-2">
        <option value="asc">A-Z</option>
        <option value="desc">Z-A</option>
      </select>
    </div>

    <div class="plant-list grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
      <div v-for="plant in filteredPlants" :key="plant.id" class="plant-item bg-white p-4 rounded shadow">
        <div :id="'model-container-' + plant.id" class="model-container" @click="showPlantDetails(plant)"></div>
        <h3 class="mt-4 font-bold">{{ plant.commonName }}</h3>
        <p><em>{{ plant.botanicalName }}</em></p>
      </div>
    </div>
  </div>

  <!-- Popup for Plant Details -->
  <div v-if="showPopup" class="popup-overlay">
    <div class="popup-content">
      <button @click="closePopup" class="close-popup">Close</button>
      <h2>{{ selectedPlant.commonName }}</h2>
      <p><strong>Botanical Name:</strong> {{ selectedPlant.botanicalName }}</p>
      <p><strong>Sector:</strong> {{ selectedPlant.sector }}</p>
      <!-- You can add any additional information about the plant here -->
      <div v-if="selectedPlant.modelUrl">
        <p><strong>Model:</strong></p>
        <div :id="'model-container-popup' + selectedPlant.id" class="model-container-popup"></div>
      </div>
    </div>
  </div>
</template>

<script>
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export default {
  name: 'PlantsDirectory',
  data() {
    return {
      searchQuery: '',
      selectedFilter: 'all',
      sortOrder: 'asc',
      filterType: 'Sector', 
      sectorFilter: 'all',  // Initialized sectorFilter
      plants: [],  // Will hold the fetched data
      filteredPlants: [],
      selectedPlant: null,  // Store the selected plant's details
    showPopup: false,  // Flag to control visibility of the popup
    };
  },
  methods: {
    showPlantDetails(plant) {
    this.selectedPlant = plant;  // Set the selected plant
      this.showPopup = true;  // Show the popup
    },

    closePopup() {
      this.showPopup = false;  // Close the popup
    },
    fetchPlants() {
      return new Promise((resolve) => {
        setTimeout(() => {
          this.plants = [
          {
              id: 1, 
              commonName: "Moringa", 
              botanicalName: "Moringa oleifera", 
              modelUrl: '/moringa.glb', 
              sector: 'ayurveda' 
            },
            { 
              id: 2, 
              commonName: "Neem", 
              botanicalName: "Azadirachta indica", 
              modelUrl: '/neem_tree.glb', 
              sector: 'ayurveda' 
            },
            {
              id: 3, 
              commonName: "Rose", 
              botanicalName: "Rosa", 
              modelUrl: '/rose.glb', 
              sector: 'siddha' 
            },
            { 
              id: 4, 
              commonName: "Aloe Vera", 
              botanicalName: "Aloe barbadensis", 
              modelUrl: '/aloevera.glb', 
              sector: 'unani' 
            },
            { 
              id: 5, 
              commonName: "Banana", 
              botanicalName: "Musa", 
              modelUrl: '/banana.glb', 
              sector: 'yoga' 
            },
            { 
              id: 6, 
              commonName: "Blackberries", 
              botanicalName: "Rubus fruticosus", 
              modelUrl: '/nettle_blackberry.glb', 
              sector: 'homeopathy' 
            },
            { 
              id: 7, 
              commonName: "Cactus", 
              botanicalName: "Cactaceae", 
              modelUrl: '/cactus.glb', 
              sector: 'siddha' 
            },
            { 
              id: 8, 
              commonName: "Coconut", 
              botanicalName: "Cocos nucifera", 
              modelUrl: '/coconut.glb', 
              sector: 'yoga' 
            },
            { 
              id: 9, 
              commonName: "Corn", 
              botanicalName: "Zea mays", 
              modelUrl: '/corn.glb', 
              sector: 'homeopathy' 
            },
            { 
              id: 10, 
              commonName: "Maple", 
              botanicalName: "Acer", 
              modelUrl: '/maple.glb', 
              sector: 'ayurveda' 
            },
            { 
              id: 11, 
              commonName: "Sunflower", 
              botanicalName: "Helianthus annuus", 
              modelUrl: '/sunflower.glb', 
              sector: 'unani' 
            },
            { 
              id: 12, 
              commonName: "Tulsi", 
              botanicalName: "Ocimum sanctum", 
              modelUrl: '/tulsi.glb', 
              sector: 'ayurveda' 
            }

          ];
          this.applyFilter();  // Apply initial filter and sort
          resolve();
        }, 1000);
      });
    },
    filterPlants() {
      this.filteredPlants = this.plants.filter(plant => {
        return plant.commonName.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
              (this.selectedFilter === 'all' || plant.sector === this.selectedFilter);
      });
      this.sortPlants();  // Call sort after filter
    },
    applyFilter() {
      this.filterPlants();
    },
    sortPlants() {
      if (this.sortOrder === 'asc') {
        this.filteredPlants.sort((a, b) => {
          if (a.commonName && b.commonName) {
            return a.commonName.localeCompare(b.commonName);
          }
          return 0; // If any of the names is undefined, return 0 (no change)
        });
      } else {
        this.filteredPlants.sort((a, b) => {
          if (a.commonName && b.commonName) {
            return b.commonName.localeCompare(a.commonName);
          }
          return 0; // If any of the names is undefined, return 0 (no change)
        });
      }
    },
    toggleFilterType() {
      this.filterType = this.filterType === 'Sector' ? 'Alphabetical' : 'Sector';
      this.applyFilter();  // Reapply filters based on new type
    },
    countEntries(sector) {
      if (sector === 'all') {
        return this.plants.length;
      } else {
        return this.plants.filter(plant => plant.sector === sector).length;
      }
    },

    initModel(plant, containerId) {
      let container = document.getElementById(containerId);
      let scene = new THREE.Scene();
      let camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
      let renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      camera.position.z = 2;

      // Ambient Light
      const ambientLight = new THREE.AmbientLight(0x404040, 2);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
      directionalLight.position.set(5, 5, 5).normalize();
      scene.add(directionalLight);

      let loader = new GLTFLoader();
      loader.load(plant.modelUrl, (gltf) => {
        let model = gltf.scene;

        // Calculate the bounding box to center the model
        const box = new THREE.Box3().setFromObject(model);
        const center = new THREE.Vector3();
        box.getCenter(center); // Get the center of the model

        // Offset the model to the center
        model.position.sub(center);  // Move the model to the center

        // Scale the model to fit the container (you can adjust the scale factor as needed)
        const scaleFactor = 1.5; // Adjust this factor to your needs
        model.scale.set(scaleFactor, scaleFactor, scaleFactor);

        // Add the model to the scene
        scene.add(model);

        // Adjust camera position to fit the model
        const maxDim = Math.max(box.getSize(new THREE.Vector3()).x, box.getSize(new THREE.Vector3()).y, box.getSize(new THREE.Vector3()).z);
        camera.position.z = maxDim * 1.5;  // Adjust camera position based on model size

        // Create orbit controls to allow interaction
        let controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = true;

        // Animation loop
        function animate() {
          requestAnimationFrame(animate);
          renderer.render(scene, camera);
        }
        animate();
      });
    }
  },
  mounted() {
    this.fetchPlants().then(() => {
      this.filteredPlants.forEach(plant => {
        this.initModel(plant, 'model-container-' + plant.id);
      });
    });
    if (this.selectedPlant) {
      this.initModel(this.selectedPlant, 'model-container-popup' + this.selectedPlant.id);
    }
  },
  watch: {
    searchQuery() {
      this.filterPlants();
    },
    selectedFilter() {
      this.applyFilter();
    },
    sortOrder() {
      this.sortPlants();
    }
  }
};
</script>

<style scoped>
  .search-input {
    margin-top: 1rem;
  }

  .filter-select {
    margin-bottom: 1rem;
  }

  .plant-item {
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Add shadow */
    transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
  }

  .plant-item:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2); /* More prominent shadow on hover */
    background-color: #ccf1cb; /* Light blue background color on hover */
  }

  .model-container {
    width: 300px;
    height: 300px;
    margin: auto;
  }

  .directory-header {
    background-color: #38a169; /* Green header */
  }

  .filters-container {
    background-color: #f7fafc; /* Lighter gray background for the filter section */
  }

  .plant-list {
    padding: 2rem;
  }

  .plant-item {
    margin-bottom: 1rem; /* Add space between cards */
  }
  /* Popup Overlay */
  .popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  /* Popup Content */
  .popup-content {
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    width: 80%;
    max-width: 600px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  /* Close Button */
  .close-popup {
    background-color: #38a169;
    color: white;
    padding: 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }

  /* Style for the 3D model in the popup */
  .model-container-popup {
    width: 100%;
    height: 400px;
    margin: 20px 0;
  }
</style>