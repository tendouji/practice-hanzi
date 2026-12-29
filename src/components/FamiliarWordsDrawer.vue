<script setup>
import WordListDrawer from "./WordListDrawer.vue";

const props = defineProps({
  display: {
    type: Boolean,
    default: false,
  },
  dataList: {
    type: Object,
    default: () => ({}),
  }
})

const emits = defineEmits(["close", "removeWord"]);

function closeDrawer() {
  emits("close");
}

function removeWord(wordId) {
  emits("removeWord", wordId);
}
</script>

<template>
  <WordListDrawer
    title="Familiar words"
    empty-text="No familiar words yet."
    :display="display"
    :data-list="dataList"
    @close="closeDrawer"
  >
    <template #item-action="{ item, level }">
      <button class="btn remove" :class="`bg-${level}`" @click="() => removeWord(item.id)" title="Return to practice">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          height="24px" 
          viewBox="0 -960 960 960" 
          width="24px" 
          fill="#fff"
        >
          <path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>
        </svg>
      </button>
    </template>
  </WordListDrawer>
</template>

<style lang="scss" scoped>
.btn.remove {
  position: absolute;
  top: var(--general-padding);
  right: var(--general-padding);
  padding: 0;
  background: none;
  border: 0;
}
</style>
