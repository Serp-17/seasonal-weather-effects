<template>
  <div class="seasonal-app">
    <h1>Vue + Seasonal Effects</h1>
    
    <div class="controls">
      <button @click="changeEffect('snow')">Snow Effect</button>
      <button @click="changeEffect('leaves')">Leaves Effect</button>
      <button @click="pauseEffect">Pause</button>
      <button @click="resumeEffect">Resume</button>
    </div>

    <div class="content">
      <h2>Current Effect: {{ effectType }}</h2>
      <p>This Vue component demonstrates how to use seasonal effects with Vue lifecycle hooks.</p>
      <p>The effect automatically cleans up when the component is unmounted.</p>
    </div>
  </div>
</template>

<script>
import { initSeasonalEffect } from 'seasonal-effects';

export default {
  name: 'SeasonalApp',
  data() {
    return {
      effect: null,
      effectType: 'snow'
    };
  },
  mounted() {
    this.createEffect();
  },
  beforeUnmount() {
    if (this.effect) {
      this.effect.destroy();
    }
  },
  methods: {
    createEffect() {
      if (this.effect) {
        this.effect.destroy();
      }
      
      this.effect = initSeasonalEffect({
        type: this.effectType,
        density: 'high',
        size: 14,
        speed: 1,
        wind: 0.3
      });
    },
    changeEffect(type) {
      this.effectType = type;
      this.createEffect();
    },
    pauseEffect() {
      if (this.effect) this.effect.pause();
    },
    resumeEffect() {
      if (this.effect) this.effect.resume();
    }
  }
};
</script>

<style scoped>
.seasonal-app {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  color: white;
}

.controls {
  margin: 20px 0;
}

.controls button {
  margin: 5px;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.controls button:hover {
  background: rgba(255, 255, 255, 0.3);
}

.content {
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}
</style>
