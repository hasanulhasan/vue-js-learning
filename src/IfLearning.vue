<script>
  export default {
    data(){
      return {
        name: "Jon doe",
        status: "pending",
        tasks: ["Task one", "Task two", "Task three"]
      }
    },
    methods: {
      toggleStatus (){
        if(this.status === "active"){
          this.status = 'pending';
        } else if(this.status === 'pending'){
          this.status = 'inactive';
        } else{
          this.status = 'active';
        }
      }
    }
  }
</script>
<template>
    <h1>Name : {{ name }}</h1>
    <p v-if="status === 'active'">Status is active</p>
    <p v-else-if="status === 'pending'">Status is pending</p>
    <p v-else>Status is inactive</p>

    <h3>Tasks</h3>
    <ul>
      <li v-for="task in tasks" :key="task">{{ task }}</li>
    </ul>
    <!-- <button v-on:click="toggleStatus">Change Status</button> -->
    <button @click="toggleStatus">Change Status</button>
</template>