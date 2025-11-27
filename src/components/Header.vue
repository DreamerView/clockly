<template>
    <header class="container mt-3">
        <div class="row align-items-center g-4">
            <div class="col-lg-6 col-6 order-lg-1 order-1">
                <Logo />
            </div>
            <!-- <div class="col-md-8 col-12 order-lg-2 order-3">
                <div class="d-flex gap-2 w-100 justify-content-lg-center overflow-auto">
                    <button v-for="item in list" :class="item.active?'btn-dark':'bg-body-secondary'" class="btn rounded-5 px-3 border text-nowrap">
                        {{ item.name }}
                    </button>
                </div>
            </div> -->
            <div class="col-lg-6 col-6 d-flex justify-content-end order-lg-3 order-2">
                <div>
                <button data-bs-toggle="modal" data-bs-target="#findCityModal" class="btn btn-dark rounded-5 py-2 px-3 border d-flex gap-2 align-items-center justify-content-center">
                    <i class="bi bi-plus-lg"></i> Add 
                </button>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup>
    import Logo from './Logo.vue';
    const list = [
        {
            name: "World Clock",
            active:true
        },
        {
            name:"Alarms",
            active:false
        },
        {
            name:"Stopwatch",
            active:false
        },
        {
            name:"Timers",
            active:false
        }
    ]
</script>