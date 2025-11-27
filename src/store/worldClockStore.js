import { defineStore } from "pinia";

export const useWorldClockStore = defineStore("world-clock", {
  state: () => ({
    world_clock: [],
  }),

  actions: {
    addToWorldClock(item) {
      // 1. Загружаем существующие данные
      this.loadWorldClock();

      // 2. Проверяем, есть ли уже такой id
      const exists = this.world_clock.some((el) => el.id === item.id);

      if (exists) {
        console.warn("Item already exists in world_clock:", item.id);
        return; // ❗ НЕ добавляем повторно
      }

      // 3. Добавляем новый объект
      this.world_clock.push(item);

      // 4. Сохраняем в localStorage
      localStorage.setItem(
        "world-clock",
        JSON.stringify(this.world_clock)
      );
    },

    loadWorldClock() {
      try {
        const raw = localStorage.getItem("world-clock");

        if (!raw) {
          this.world_clock = [];
          return;
        }

        const parsed = JSON.parse(raw);

        this.world_clock = Array.isArray(parsed) ? parsed : [];
      } catch (error) {
        console.error("WorldClockStore JSON error:", error);
        this.world_clock = [];
      }
    },
    removeFromWorldClock(id) {
      // Загружаем текущие данные
      this.loadWorldClock();

      const before = this.world_clock.length;

      // Фильтруем без выбранного id
      this.world_clock = this.world_clock.filter((item) => item.id !== id);

      // Если ничего не удалилось
      if (before === this.world_clock.length) {
        console.warn("Item not found, nothing removed:", id);
      }

      // Сохраняем обновлённый список
      localStorage.setItem(
        "world-clock",
        JSON.stringify(this.world_clock)
      );
    },
  },
});
