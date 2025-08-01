<template>
  
    <WatherMaine />
 
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import WatherMaine from './components/utils/WatherMaine.vue';

export default defineComponent({
  name: 'App',
  components: {
    WatherMaine,
  },
});
</script>

<style>
/* استایل‌های جهانی */
#app {
  text-align: center;
}
</style>