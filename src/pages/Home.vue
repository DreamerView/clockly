<template>
    <Modal />
    <div class="mt-3">
        <Map :cities="worldClock.world_clock" />
        <div class="container-xl my-3">
            <div class="row g-3">
                <div class="col-xl-3 col-lg-4 col-md-6" v-for="item in worldClock.world_clock">
                    <div class="bg-body rounded-4 w-100 border px-3 py-4 text-center d-flex flex-column gap-2 h-100">
                        <component 
                            :is="item.timezone ? Clock : null" 
                            :timezone="item.timezone"
                            :key="item.id"
                        />
                        <p class="m-0 fw-light">{{ item.name || "Unknown" }}, {{ item.country || "Unknown" }}</p>
                        <p class="m-0"><i class="bi bi-clock-history"></i> {{item.timezone && getAppleDayOffsetLabel(item.timezone) }}</p>
                        <p class="m-0"><i class="bi bi-sunrise"></i> Sunrise: <b>{{ getSunriseString(item.lat,item.lon) }}</b></p>
                        <div>
                            <button @click="deleteFromWorldClock(item.id || null)" class="btn btn-outline-secondary border-0 rounded-4"><i class="bi bi-trash"></i> Delete</button>
                        </div>
                    </div>
                </div>
                <div
                    class="col-12 border bg-body rounded-4 px-3 py-5 text-center opacity-75"
                    v-if="worldClock.world_clock.length === 0"
                >
                    <i class="bi bi-globe-americas fs-1 d-block mb-3"></i>
                    <h4 class="fw-semibold mb-1">Your World Clock is empty</h4>
                    <p class="m-0">Tap “+ Add” to choose a city and track its local time.</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import Clock from '../components/Clock.vue';
    import Map from '../components/Map.vue';
    import Modal from '../components/Modal.vue';
    import { useWorldClockStore } from '../store/worldClockStore';
    import { getAppleDayOffsetLabel } from '../utils/getAppleDayOffsetLabel';
    import { getSunriseString } from '../utils/sunTimes';
    const worldClock = useWorldClockStore();
    worldClock.loadWorldClock();
    const deleteFromWorldClock = (id) => {
        if(!id) return;
        worldClock.removeFromWorldClock(id);
    }
</script>