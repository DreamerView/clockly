<template>
  <div id="map" class="map bg-black"></div>
</template>

<script setup>
import { onMounted, watch } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getTimezoneTimeString } from "../utils/timezone";

const props = defineProps({
  cities: Array
})

// Храним карту и маркеры
let map = null;
let markers = [];

function renderMarkers() {
  // Удаляем старые маркеры
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  // Добавляем новые
  props.cities.forEach(c => {
    const html = `
      <div class="label d-flex flex-column gap-1">
        <div class="d-flex gap-1">
          <span class="dot text-white"><i class="bi bi-geo-alt-fill"></i> </span>
          <span class="name text-white fw-bold">${c.name}</span>
        </div>
        ${c.timezone?`
        <span class="name text-white opacity-75" style="font-size:10px">
          <i class="bi bi-clock-history"></i> ${getTimezoneTimeString(c.timezone)}
        </span>`:""}
      </div>
    `;

    const icon = L.divIcon({
      html,
      className: "city-label",
      iconSize: [100, 20],
      iconAnchor: [0, 0],
    });

    const marker = L.marker([c.lat, c.lon], { icon }).addTo(map);
    markers.push(marker);
  });
}

onMounted(() => {
  map = L.map("map", {
    zoomControl: false,
    attributionControl: false
  }).setView([30, 20], 2);

  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
    { maxZoom: 19 }
  ).addTo(map);

  // первоначальный рендер
  renderMarkers();
});

// следим за изменениями массива
watch(
  () => props.cities,
  () => {
    renderMarkers();
  },
  { deep: true }
);
</script>

<style scoped>
.map {
  width: 100%;
  height: 400px;
  overflow: hidden;
}

.city-label {
  color: white;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

.label {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 10px;
  height: 10px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(255,255,255,0.8);
}

.name {
  color: white;
  font-size: 11px;
  font-weight: 600;
}
</style>
