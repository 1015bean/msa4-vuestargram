<script setup>
import { useCounterStore } from '../stores/useCounterStore.js';

const CounterStore = useCounterStore();
</script>

<template>
<h1>피니아 테스트: state {{ CounterStore.cnt }}</h1>
<h1>카운트 게터: getter {{ CounterStore.getOnePlusCnt }}</h1>
<button type="button" @click="CounterStore.addCnt(10)">액션: action</button>
</template>

<style>

</style>