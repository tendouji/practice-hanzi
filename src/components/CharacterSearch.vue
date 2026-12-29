<script setup>
import { ref } from 'vue';

const display = ref(false);
const searchCharacterInputRef = ref();
const searchKey = ref("");

const emits = defineEmits(["searchTriggered"]);


function searchCharacter() {
  emits("searchTriggered", searchKey.value);
}

function openCloseSearch() {
  if (display.value) {
    display.value = false;
  } else {
    display.value = true
    searchCharacterInputRef.value.focus();
  }
}
</script>

<template>
  <div class="character-search-wrapper" :class="{ 'displayed': display }">
    <div class="search-form">
      <div class="input">
        <input 
          v-model="searchKey"
          ref="searchCharacterInputRef"
          type="text" 
          @keyup.enter="searchCharacter"
        />
      </div>
      <button class="btn search" @click="searchCharacter" title="Search">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          height="24px" 
          viewBox="0 -960 960 960" 
          width="24px" 
          fill="#fff"
        >
          <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
        </svg>
      </button>
    </div>
    <button class="btn open-search" @click="openCloseSearch" title="Find Character">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        height="24px" 
        viewBox="0 -960 960 960" 
        width="24px" 
        fill="#fff"
      >
        <path d="M80-200v-80h400v80H80Zm0-200v-80h200v80H80Zm0-200v-80h200v80H80Zm744 400L670-354q-24 17-52.5 25.5T560-320q-83 0-141.5-58.5T360-520q0-83 58.5-141.5T560-720q83 0 141.5 58.5T760-520q0 29-8.5 57.5T726-410l154 154-56 56ZM560-400q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Z"/>
      </svg>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.character-search-wrapper {
  position: relative;
  height: var(--mini-button-height);
  width: var(--mini-button-height);
  overflow: hidden;

  .search-form,
  .search-form .input,
  .search-form .btn.search,
  .btn.open-search {
    position: absolute;
    top: 0;
    height: var(--mini-button-height);
  }

  .search-form .btn.search,
  .btn.open-search {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--mini-button-width);
    padding: var(--small-padding);
    font-size: 1.5rem;
    cursor: pointer;
  }

  .search-form {
    right: -calc(var(--mini-button-width));
    width: calc(var(--mini-button-width) * 2.5);

    .input {
      right: var(--mini-button-width);
      width: calc(var(--mini-button-width) * 1.5);
      
      input[type="text"] {
        width: 100%;
        height: 100%;
        padding: var(--general-padding);
        box-sizing: border-box;
        border: 1px solid var(--primary-color-light);
        border-radius: 0;

        &:active,
        &:focus {
          outline: none;
        }
      }
    }
  
    .btn.search {
      right: 0;
    }
  }

  .btn.open-search {
    right: 0;
  }

  &.displayed {
    width: calc(var(--mini-button-width) * 3.5);

    .search-form {
      right: calc(var(--mini-button-width));
    }
  }
}
</style>
