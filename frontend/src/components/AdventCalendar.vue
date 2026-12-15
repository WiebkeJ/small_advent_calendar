<script lang="ts" setup>
import AdventDoor from './AdventDoor.vue';
import { ref, onMounted } from 'vue';
import { API } from '../services/API';
import type { Door } from '../types/Door';
import type { AdventCalendar } from '../types/AdventCalendar';


const adventCalendars = ref<AdventCalendar[]>();
const adventCalendar = ref<AdventCalendar>();

async function loadData() {
  return API.get('/advent-calendars')
    .then(response => {
      adventCalendars.value = response.data;
      if (adventCalendars.value?.length) {
        adventCalendar.value = adventCalendars.value[0];
      }
    })
    .catch(error => {
      console.error('Error loading data:', error);
    });
}

function getDoorByPosition(position: number): Door | undefined {
  if (!adventCalendar.value || position === 13) {
    return undefined;
  }
  if (position > 13) {
    position--;
  }

  return adventCalendar.value.doors.find((door: Door) => door.position === position);
}

onMounted(() => {
  loadData();
});


</script>


<template>
  <div v-if="adventCalendar">
    <div class="title">Advent Calendar</div>
    <div class="advent-grid">
      <template v-for="position in 25" :key="position">
        <advent-door
          v-if="getDoorByPosition(position)"
          :door="getDoorByPosition(position)!"
        />
        <div v-else class="empty-door"/>
      </template>
    </div>
  </div>
</template>


<style lang="css" scoped>
.advent-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: 2px;
  width: 100%;
  padding: 12px;
}

.empty-door {
  aspect-ratio: 1;
}

.title {
  font-weight: bolder;
  font-size: 20px;
  padding-bottom: 5px;
  padding-left: 45%;
  color: rgb(99, 38, 125);
  text-shadow: 0.3px 0.3px;
}

</style>