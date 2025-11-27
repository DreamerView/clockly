<template>
    <div class="modal fade" id="findCityModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-fullscreen">
            <div class="modal-content">

                <!-- Header -->
                <div class="modal-header border-0">
                    <input type="text" class="form-control bg-body-secondary rounded-4 px-4" placeholder="Search"
                        @input="getTimeZoneByCity" />
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <!-- Body -->
                <div class="modal-body">

                    <!-- Loading -->
                    <div v-if="loading" class="text-center mt-5">
                        <div class="spinner-border text-dark"></div>
                    </div>

                    <!-- Error -->
                    <div v-else-if="error" class="text-center text-danger mt-5">
                        {{ error }}
                    </div>

                    <!-- Default popular cities -->
                    <div v-else-if="!searched && searchValue === ''">
                        <button v-for="item in popular" :key="item.id || item.name" @click="selectCity(item)"
                            class="btn w-100 text-start mb-2 py-2">
                            {{ item.name }}, {{ item.country }}
                        </button>
                    </div>

                    <!-- Empty result -->
                    <div v-else-if="country.length === 0 && searched">
                        <p class="text-center text-muted mt-4">No results found</p>
                    </div>

                    <!-- Search results -->
                    <div v-else>
                        <button v-for="item in country" :key="item.id" @click="selectCity(item)"
                            class="btn w-100 text-start mb-2 py-2">
                            {{ item.name || "Unknown" }},
                            {{ item.country || "Unknown" }}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import {
        ref,
        onMounted
    } from "vue";
    import * as bootstrap from "bootstrap";
    import { useWorldClockStore } from "../store/worldClockStore";
    const worldClock = useWorldClockStore();
    const country = ref([]);
    const popular = ref([]);
    const loading = ref(false);
    const error = ref("");
    const searched = ref(false);
    const searchValue = ref("");
    /* Города, которые надо подтянуть из API */
    const popularNames = [
        "Almaty",
        "Astana",
        "New York",
        "Tokyo",
        "Seoul",
        "London",
        "Dubai"
    ];
    /* 📌 Загружаем популярные города из API */
    const loadPopularCities = async () => {
        popular.value = [];
        for (const name of popularNames) {
            try {
                const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        name
      )}`;
                const res = await fetch(url);
                const data = await res.json();
                if (data.results && data.results.length) {
                    // Берем самый релевантный (первый)
                    popular.value.push(data.results[0]);
                    // const item = data.results[0];
                    // const formattedJSON = {
                    //     id:item['id'] || 0,
                    //     name:item['name'] || "Unknown",
                    //     lat:item['latitude'] || 0,
                    //     lon: item['longitude'] || 0,
                    //     country: item["country"] || "Unknown",
                    //     country_code: item['country_code'] || "Unknown",
                    //     timezone:item['timezone'] || null
                    // }
                    // worldClock.addToWorldClock(formattedJSON)
                }
            } catch (e) {
                console.error("Popular city load error:", name, e);
            }
        }
    };
    /* 📌 Поиск */
    const getTimeZoneByCity = async (event) => {
        const city = event.target.value.trim();
        searchValue.value = city;
        country.value = [];
        error.value = "";
        searched.value = false;
        if (!city) return;
        loading.value = true;
        try {
            const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city
    )}`;
            const res = await fetch(url);
            if (!res.ok) throw new Error("Network error");
            const data = await res.json();
            loading.value = false;
            searched.value = true;
            if (!data.results || data.results.length === 0) {
                country.value = [];
                return;
            }
            country.value = data.results;
        } catch (e) {
            loading.value = false;
            error.value = "Failed to load city data";
        }
    };
    /* 📌 Выбор города */
    const selectCity = (item) => {
        console.log("Выбран город:", item);
        const formattedJSON = {
            id:item['id'] || 0,
            name:item['name'] || "Unknown",
            lat:item['latitude'] || 0,
            lon: item['longitude'] || 0,
            country: item["country"] || "Unknown",
            country_code: item['country_code'] || "Unknown",
            timezone:item['timezone'] || null
        }
        worldClock.addToWorldClock(formattedJSON)
        const modal = bootstrap.Modal.getInstance(
            document.getElementById("findCityModal")
        );
        modal.hide();
    };
    /* 📌 Загружаем популярные города при первом открытии */
    onMounted(() => {
        loadPopularCities();
    });
</script>