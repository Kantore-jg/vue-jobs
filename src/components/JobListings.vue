<script setup>
import { RouterLink } from 'vue-router';
// import jobData from '@/jobs.json'
import { defineProps ,onMounted, reactive} from 'vue';
import JobListing from './JobListing.vue';
import pulseLoader from 'vue-spinner/src/PulseLoader.vue'
import axios from 'axios'

const states = reactive(
    {
        jobs:[],
        isLoading:true
    }
)
console.log(states.jobs)
defineProps({
    limit:Number,
    showButton:{
        type:Boolean,
        default:false

    }
})
onMounted(async()=>{
    try{
    const response =await axios.get('/api/jobs')
    states.jobs = response.data
    }catch(e){
        console.log('error while fetching data',e)
    }
    finally{
        states.isLoading=false
    }
})
</script>

<template>
    <section class="bg-blue-50 px-4 py-10">
        <div class="container-xl lg:container m-auto">
            <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
                Browse Jobs
            </h2>
            <div v-if="states.isLoading" class="text-center text-gray-500 py-6">
            <pulseLoader/>
            </div>
            <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">

            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <JobListing v-for="job in states.jobs.slice(0,limit || states.jobs.length)" :key="job.id" :job="job"/>

            </div>
        </div>

    </section>
    <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
      <RouterLink
        to="/jobs"
        class="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
        >View All Jobs</RouterLink
      >
    </section>
    <!-- <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <JobListing v-for="job in states.jobs.slice(0,limit || states.jobs.length)" :key="job.id" :job="job"/>
                </div> -->

</template>