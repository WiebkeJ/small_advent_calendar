<script setup lang="ts">
import AdventCalendar from './AdventCalendar.vue';


</script>

<template>
  <div class="page-container">
    <div class="content">
      <advent-calendar />
    </div>
  </div>
</template>

<style lang="css" scoped>
.page-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.content {
  width: 100%;
  min-width: 450px;
  max-width: 700px;
  margin: 0 auto;
}

</style>