<template>

  <div ref="clockRef" class="my-flip mx-auto"></div>
</template>

<script setup>
import { onMounted, ref } from "vue";

import { alphanumeric, css, faceValue, flipClock, theme } from 'flipclock';

const clockRef = ref(null);

onMounted(() => {
  flipClock({
        parent:clockRef.value,
        timer: 200,
        face: alphanumeric({
            value: faceValue('1234567'),
            targetValue: faceValue('Clockly'),
            sequencer: {
                stopAfterChanges: 3
            },
            skipChars: 5
        }),
        theme: theme({
            dividers: ' ',
            css: css({
                animationDuration: '100ms',
                fontSize: '1.5rem'
            })
        })
    });
});
</script>
