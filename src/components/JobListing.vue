<script setup>
import jobData from '@/jobs.json'
import {ref} from 'vue'
const jobs = ref(jobs._value.jobs)
console.log(jobs._value.jobs)
</script>

<template>
    <div v-for="jobs in jobs" :key="job.id">
    {{ job.title }}    
    </div>
</template>