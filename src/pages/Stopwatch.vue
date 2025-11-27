<template>
    <div class="mt-4">
        <Map />
        <div class="mt-5 text-center">
            <h1 class="fw-light" style="font-size: 9rem;">{{ h }}:{{ m }}:{{ s }}</h1>
            <p class="text-muted fs-5">{{ date }}</p>
        </div>
    </div>
</template>

<script setup>
    import Map from '../components/Map.vue';
    import {ref,onMounted,onUnmounted} from 'vue';
    const h = ref("00");
    const m = ref("00");
    const s = ref("00");
    const date = ref("");
    let timer = null;
    const updateClock = () => {
        const d = new Date();
        h.value = String(d.getHours()).padStart(2, "0");
        m.value = String(d.getMinutes()).padStart(2, "0");
        s.value = String(d.getSeconds()).padStart(2, "0");
        date.value = d.toLocaleDateString();
    };
    onMounted(() => {
        updateClock(); // показать сразу
        timer = setInterval(updateClock, 1000);
    });
    onUnmounted(() => {
        clearInterval(timer);
    });
</script>