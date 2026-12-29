<script setup>
import WordListDrawer from "./WordListDrawer.vue";

const props = defineProps({
  display: {
    type: Boolean,
    default: false,
  },
  searchKey: {
    type: String,
    default: "",
  },
  dataList: {
    type: Object,
    default: () => ({}),
  }
})

const emits = defineEmits(["close"]);

function closeDrawer() {
  emits("close");
}
</script>

<template>
  <WordListDrawer
    title="Other words containing"
    empty-text="No matching words found."
    :highlight-text="searchKey"
    :display="display"
    :data-list="dataList"
    @close="closeDrawer"
  />
</template>
