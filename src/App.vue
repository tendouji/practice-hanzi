<script setup>
import LevelSelector from './components/LevelSelector.vue';
import OtherWordsDrawer from './components/OtherWordsDrawer.vue';
import CharacterSearch from "./components/CharacterSearch.vue";
import FamiliarWordsDrawer from "./components/FamiliarWordsDrawer.vue";
import { defaultLevel, levelBreakDownList } from "./config/levels";
import { usePracticeSession } from "./composables/usePracticeSession";

const storageKey = "hanziProgress";
const familiarWordsKey = "familiarWords";
const {
  level,
  counter,
  character,
  pinyin,
  meaning,
  currentListIndex,
  isDefinition,
  showOtherWords,
  showFamiliarWords,
  showLevelSelector,
  searchKey,
  searchedList,
  familiarWordsList,
  selectedLevelList,
  totalLevelList,
  listCount,
  showDefinition,
  nextItem,
  previousItem,
  levelListChangedHandler,
  searchCharacterHandler,
  checkOtherWords,
  closeCheckOtherWords,
  openLevelSelector,
  closeLevelSelector,
  openFamiliarWords,
  closeFamiliarWords,
  properLevelName,
  storeProgress,
  removeProgress,
  randomiseList,
  addRemoveFamiliarWords,
} = usePracticeSession({
  levelBreakDownList,
  defaultLevel,
  storageKey,
  familiarWordsKey,
});
</script>

<template>
  <div class="display" :class="{ 'defined': isDefinition }">
    <div class="character">
      <div class="text-wrapper" :class="`n-${character?.length || 1}`">
        <button 
          v-for="(c, index) in character"
          :key="`${counter}-${index}`"
          @click="() => checkOtherWords(c)"
        >
          {{ c }}
        </button>
      </div>
    </div>
    <button class="definition" @click="() => showDefinition(false)">
      <div class="pinyin">{{ pinyin }}</div>
      <div class="meaning">{{ meaning }}</div>
    </button>
    <div class="level-indicator">
      <strong :class="`text-${properLevelName(level)}`">{{ properLevelName(level) }}</strong>
      (No: {{ counter }}) {{ listCount - currentListIndex }}/{{ listCount }}
    </div>
    <button class="btn save" @click="storeProgress" title="Bookmark">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        height="24px" 
        viewBox="0 -960 960 960" 
        width="24px" 
        fill="#fff"
      >
        <path d="M200-120v-640q0-33 23.5-56.5T280-840h240v80H280v518l200-86 200 86v-278h80v400L480-240 200-120Zm80-640h240-240Zm400 160v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z" />
      </svg>
    </button>
    <button class="btn unsave" @click="removeProgress" title="Clear Bookmark">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        height="24px" 
        viewBox="0 -960 960 960" 
        width="24px" 
        fill="#fff"
      >
        <path d="M840-680H600v-80h240v80ZM200-120v-640q0-33 23.5-56.5T280-840h240v80H280v518l200-86 200 86v-278h80v400L480-240 200-120Zm80-640h240-240Z" />
      </svg>
    </button>
    <button class="btn randomise" @click="randomiseList" title="Randomise">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        height="24px" 
        viewBox="0 -960 960 960" 
        width="24px" 
        fill="#fff"
      >
        <path d="M560-160v-80h104L537-367l57-57 126 126v-102h80v240H560Zm-344 0-56-56 504-504H560v-80h240v240h-80v-104L216-160Zm151-377L160-744l56-56 207 207-56 56Z" />
      </svg>
    </button>
    <CharacterSearch class="search" @search-triggered="searchCharacterHandler" />
    <button class="btn familiar" @click="() => addRemoveFamiliarWords(counter)" title="Mark as Familiar Words">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        height="24px" 
        viewBox="0 -960 960 960" 
        width="24px" 
        fill="#fff"
      >
        <path d="M680-360q-17 0-28.5-11.5T640-400v-160q0-17 11.5-28.5T680-600h120q17 0 28.5 11.5T840-560v40h-60v-20h-80v120h80v-20h60v40q0 17-11.5 28.5T800-360H680Zm-300 0v-240h160q17 0 28.5 11.5T580-560v40q0 17-11.5 28.5T540-480q17 0 28.5 11.5T580-440v40q0 17-11.5 28.5T540-360H380Zm60-150h80v-30h-80v30Zm0 90h80v-30h-80v30Zm-320 60v-200q0-17 11.5-28.5T160-600h120q17 0 28.5 11.5T320-560v200h-60v-60h-80v60h-60Zm60-120h80v-60h-80v60Z"/>
      </svg>
    </button>
    <button class="btn familiar-list" @click="openFamiliarWords" title="View All Familiar Words">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        height="24px" 
        viewBox="0 -960 960 960" 
        width="24px" 
        fill="#fff"
      >
        <path d="M160-391h45l23-66h104l24 66h44l-97-258h-46l-97 258Zm81-103 38-107h2l38 107h-78Zm319-70v-68q33-14 67.5-21t72.5-7q26 0 51 4t49 10v64q-24-9-48.5-13.5T700-600q-38 0-73 9.5T560-564Zm0 220v-68q33-14 67.5-21t72.5-7q26 0 51 4t49 10v64q-24-9-48.5-13.5T700-380q-38 0-73 9t-67 27Zm0-110v-68q33-14 67.5-21t72.5-7q26 0 51 4t49 10v64q-24-9-48.5-13.5T700-490q-38 0-73 9.5T560-454ZM260-320q47 0 91.5 10.5T440-278v-394q-41-24-87-36t-93-12q-36 0-71.5 7T120-692v396q35-12 69.5-18t70.5-6Zm260 42q44-21 88.5-31.5T700-320q36 0 70.5 6t69.5 18v-396q-33-14-68.5-21t-71.5-7q-47 0-93 12t-87 36v394Zm-40 118q-48-38-104-59t-116-21q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740q51-30 106.5-45T700-800q52 0 102 12t96 36q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-60 0-116 21t-104 59ZM280-499Z" />
      </svg>
    </button>
  </div>
  <button class="btn define" @click="() => showDefinition(!isDefinition)" title="Define">
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      height="48px" 
      viewBox="0 -960 960 960" 
      width="48px" 
      fill="#fff"
    >
      <path d="m298-262-56-56 121-122H80v-80h283L242-642l56-56 218 218-218 218Zm222-18v-80h360v80H520Zm0-320v-80h360v80H520Zm120 160v-80h240v80H640Z" />
    </svg>
  </button>
  <button class="btn previous" @click="previousItem" title="Previous">
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      height="48px" 
      viewBox="0 -960 960 960" 
      width="48px" 
      fill="#fff"
    >
      <path d="M220-240v-480h80v480h-80Zm520 0L380-480l360-240v480Zm-80-240Zm0 90v-180l-136 90 136 90Z" />
    </svg>
  </button>
  <button class="btn next" @click="nextItem" title="Next">
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      height="48px" 
      viewBox="0 -960 960 960" 
      width="48px" 
      fill="#fff"
    >
      <path d="M660-240v-480h80v480h-80Zm-440 0v-480l360 240-360 240Zm80-240Zm0 90 136-90-136-90v180Z" />
    </svg>
  </button>
  <LevelSelector 
    :level-list="totalLevelList"
    :selected-level-list="selectedLevelList"
    :display="showLevelSelector" 
    @levelListChanged="levelListChangedHandler" 
    @close="closeLevelSelector" 
    @open="openLevelSelector" 
  />
  <OtherWordsDrawer 
    :display="showOtherWords" 
    :search-key="searchKey" 
    :data-list="searchedList" 
    @close="closeCheckOtherWords" 
  />
  <FamiliarWordsDrawer 
    :display="showFamiliarWords" 
    :data-list="familiarWordsList" 
    @close="closeFamiliarWords" 
    @removeWord="(wordId) => addRemoveFamiliarWords(wordId, false)" 
  />
</template>

<style lang="scss" scoped>
.display {
  position: relative;
  height: calc(100vh - var(--button-height));

  .btn.save,
  .btn.unsave,
  .btn.randomise,
  .btn.familiar,
  .btn.familiar-list {
    position: absolute;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--mini-button-height);
    width: var(--mini-button-width);
    padding: var(--small-padding);
    font-size: 1.5rem;
    cursor: pointer;
  }
  
  .btn.save {
    top: 0;
  }

  .btn.unsave {
    top: var(--mini-button-height);
  }

  .btn.randomise {
    top: calc(var(--mini-button-height) * 2);
  }

  .search {
    position: absolute;
    top: calc(var(--mini-button-height) * 3);
    right: 0;
  }

  .btn.familiar {
    top: calc(var(--mini-button-height) * 4);
  }

  .btn.familiar-list {
    top: calc(var(--mini-button-height) * 5);
  }

  .level-indicator { 
    padding: var(--general-padding);
    pointer-events: none;
    text-align: center;
    
    > strong {
      text-transform: uppercase;
    }
  }

  .character,
  .definition {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .character {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 13rem;

    .text-wrapper {
      text-align: center;

      > button {
        background: transparent;
        font-size: inherit;
        display: inline;
      }
  
      &.n-2 {
        font-size: 9rem;
      }
  
      &.n-3 {
        font-size: 8rem;
      }
  
      &.n-4 {
        font-size: 5rem;
      }
  
      &.n-5 {
        font-size: 5rem;
      }
  
      &.n-6 {
        font-size: 5rem;
      }
  
      &.n-7 {
        font-size: 5rem;
      }
  
      &.n-8 {
        font-size: 6rem;
      }
    }
  }

  .definition {
    display: none;
    padding: var(--general-padding);

    .pinyin {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    
    .meaning {
      font-size: 2rem;
    }
  }

  &.defined {
    .character {
      display: none;
    }

    .definition {
      display: block;
    }
  }
}

.btn.previous,
.btn.next,
.btn.define {
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--button-height);
}

.btn.previous {
  right: 35vw;
  width: 35vw;
  bottom: var(--free-site-bar-height);
}

.btn.next {
  right: 0;
  width: 35vw;
  bottom: var(--free-site-bar-height);
}

.btn.define {
  left: 0;
  width: 30vw;
  bottom: var(--free-site-bar-height);
}

</style>
