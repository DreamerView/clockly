<script setup>
import { onMounted, ref } from "vue";
import { clock, css, flipClock, theme } from "flipclock";
import { getTimezoneDate } from "../utils/getTimezoneDate";

const props = defineProps({
    timezone:String
})

const clockRef = ref(null);

onMounted(() => {
  flipClock({
    parent: clockRef.value,
    face: clock({
      date: getTimezoneDate(props.timezone),
      format: "[HH]:[mm]"
    }),
    theme: theme({
      dividers: ":",
      css: css({
        fontSize: "2rem",
      }),
    }),
  });
});
</script>

<template>
  <div ref="clockRef" class="mx-auto"></div>
</template>
