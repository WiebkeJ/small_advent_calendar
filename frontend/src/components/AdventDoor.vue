<script setup lang="ts">
import type { Door } from '../types/Door';
import { computed } from 'vue';


const props = defineProps<{
  door: Door;
}>();

const doorIsOpen = computed(() => {
  return props.door.doorNumber < new Date().getDate();
});


</script>


<template>
  <div class="door" :class="doorIsOpen ? 'open' : 'closed'">
    <q-item-label v-if="!doorIsOpen" class="door-number">{{ props.door.doorNumber }}</q-item-label>
    <img
      v-if="doorIsOpen"
      :src="`/calendar/${props.door.pictureUrl}`"
      :alt="`Advent door ${props.door.doorNumber}`"
      style="width: 100%; height: 100%; object-fit: cover"
    />
  </div>
</template>


<style lang="css" scoped>

.door {
  width: 100px;
  height: 100px;
  gap: 5px;
  display: flex;
  align-items: stretch;
  position: relative;

  &.open {
    border-top: 0.5px solid rgb(62, 60, 60);
    border-right: 0.5px solid rgb(62, 60, 60);
    border-bottom: 0.5px solid rgb(62, 60, 60);
    border-left: 0.5px solid rgb(62, 60, 60);
    background-color: rgb(34, 34, 38);
  }

  &.closed {
    border-top: 1px solid black;
    border-right: 1px solid black;
    border-bottom: 1px solid black;
    border-left: 0.5px solid black;
    background-color: rgb(64, 160, 170);
  }
}

.door-number {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  font-size: 1.5rem;
}

</style>