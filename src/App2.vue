<script setup>
  import { onMounted, ref } from 'vue';

  const name = ref("Kantore")
  const statut = ref("active")
  const tasks = ref(['Church','propeties','code'])
  const newTask = ref('')


  const togglestatus = ()=>{
    if (statut.value ==="active") {
      statut.value = "pending"

    }else if(statut.value === "pending"){
      statut.value = "active"
    }else{
      statut.value = "inactive"
    }
  }
  const deleteTask = (index)=>{
    tasks.value.splice(index,1)
  }
  const AddNewTask = ()=>{
    if (newTask.value.trim()!== ''){
      tasks.value.push(newTask.value)
      newTask.value = ''
    }
  }
  onMounted(async ()=>{
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/todos")
        const data =await response.json()
        tasks.value = data.slice(0,30).map((task)=>task.title)
    }catch(e){
      console.log("error while fetching data",e)
    }
  });
</script>

<!-- <template>
  <h1>{{ name }}</h1>
  <p v-if="statut === 'active'">user is Active</p>
  <p v-else-if="statut === 'pending'">user is inactive</p>
  <p v-else>user is inactive</p>
  <form @submit.prevent="AddNewTask">
    <label for="NewTask">Add new task</label>
    <input type="text" id="AddTask" name="AddTask" placeholder="please add new task" v-model="newTask">
    <button type="subimt">Add</button>
  </form>
  <ul>
    <li v-for="(task,index) in tasks" :key="task">
      {{ task }}
      <button @click="deleteTask(index)">X</button>

    </li>
  </ul>

  <button @click="togglestatus">Change statut</button>
</template> -->


<template>
  <div class="container">
    <div class="card">
      <h1>{{ name }}</h1>
      
      <div class="status-wrapper">
        <p v-if="statut === 'active'" class="status active">User is Active</p>
        <p v-else-if="statut === 'pending'" class="status pending">User is Pending</p>
        <p v-else class="status inactive">User is Inactive</p>
        <button class="btn-toggle" @click="togglestatus">Change Status</button>
      </div>

      <hr />

      <form @submit.prevent="AddNewTask" class="task-form">
        <div class="input-group">
          <input type="text" v-model="newTask" placeholder="What needs to be done?">
          <button type="submit" class="btn-add">Add</button>
        </div>
      </form>

      <ul class="task-list">
        <li v-for="(task, index) in tasks" :key="index" class="task-item">
          <span>{{ task }}</span>
          <button class="btn-delete" @click="deleteTask(index)">×</button>
        </li>
      </ul>
    </div>
  </div>
</template>



<style scoped>
/* Center everything and set a background */
.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 50px;
  background: #f0f2f5;
  font-family: 'Inter', -apple-system, sans-serif;
}

/* The main white box */
.card {
  background: white;
  width: 100%;
  max-width: 450px;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgb(243, 237, 237);
}

h1 {
  margin: 0 0 1rem;
  color: #7a7f8a;
  font-size: 1.5rem;
}

/* Status Badges */
.status-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.status {
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  margin: 0;
}

.active { background: #c6f6d5; color: #22543d; }
.pending { background: #feebc8; color: #744210; }
.inactive { background: #edf2f7; color: #2d3748; }

.btn-toggle {
  background: none;
  border: 1px solid #e2e8f0;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: all 0.2s;
}

.btn-toggle:hover { background: #f7fafc; border-color: #cbd5e0; }

hr { border: 0; border-top: 1px solid #edf2f7; margin: 1.5rem 0; }

/* Form Styles */
.task-form { margin-bottom: 1.5rem; }

.input-group {
  display: flex;
  gap: 8px;
}

input[type="text"] {
  flex: 1;
  padding: 12px;
  border: 2px solid #edf2f7;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s;
}

input[type="text"]:focus { border-color: #42b883; }

.btn-add {
  background: #42b883;
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

/* List Styles */
.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #dddde4;
  margin-bottom: 8px;
  border-radius: 8px;
  transition: transform 0.1s;
}

.task-item:hover {
  background: #9099a1;
  transform: scale(1.01);
}

.btn-delete {
  background: #fff5f5;
  color: #c53030;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: background 0.2s;
}

.btn-delete:hover { background: #fed7d7; }
</style>