<script setup>
import { ref, computed, onMounted } from "vue";
import LevelSelector from './components/LevelSelector.vue';
import OtherWordsDrawer from './components/OtherWordsDrawer.vue';
import CharacterSearch from "./components/CharacterSearch.vue";

import * as HSK1DataSrc from './assets/data/hsk1.json';
import * as HSK2DataSrc from './assets/data/hsk2.json';
import * as HSK3DataSrc from './assets/data/hsk3.json';
import * as HSK4DataSrc from './assets/data/hsk4.json';
import * as HSK5DataSrc from './assets/data/hsk5.json';
import * as HSK6DataSrc from './assets/data/hsk6.json';
import FamiliarWordsDrawer from "./components/FamiliarWordsDrawer.vue";

const storageKey = "hanziProgress";
const familiarWordsKey = "familiarWords";
const defaultLevel = "hsk1-1";
const levelBreakDownList = {
  "hsk1-1": {
    src: HSK1DataSrc,
    startIndex: 1,
    endIndex: 170,
  },
  "hsk1-2": {
    src: HSK1DataSrc,
    startIndex: 171,
    endIndex: 340,
  },
  "hsk1-3": {
    src: HSK1DataSrc,
    startIndex: 341,
    endIndex: 500,
  },
  "hsk2-1": {
    src: HSK2DataSrc,
    startIndex: 1,
    endIndex: 155,
  },
  "hsk2-2":  {
    src: HSK2DataSrc,
    startIndex: 156,
    endIndex: 310,
  },
  "hsk2-3": {
    src: HSK2DataSrc,
    startIndex: 311,
    endIndex: 465,
  },
  "hsk2-4": {
    src: HSK2DataSrc,
    startIndex: 466,
    endIndex: 619,
  },
  "hsk2-5": {
    src: HSK2DataSrc,
    startIndex: 620,
    endIndex: 772,
  },
  "hsk3-1": {
    src: HSK3DataSrc,
    startIndex: 1,
    endIndex: 163,
  },
  "hsk3-2": {
    src: HSK3DataSrc,
    startIndex: 164,
    endIndex: 325,
  },
  "hsk3-3": {
    src: HSK3DataSrc,
    startIndex: 326,
    endIndex: 487,
  },
  "hsk3-4": {
    src: HSK3DataSrc,
    startIndex: 488,
    endIndex: 649,
  },
  "hsk3-5": {
    src: HSK3DataSrc,
    startIndex: 650,
    endIndex: 811,
  },
  "hsk3-6": {
    src: HSK3DataSrc,
    startIndex: 812,
    endIndex: 973,
  },
  "hsk4-1": {
    src: HSK4DataSrc,
    startIndex: 1,
    endIndex: 167,
  },
  "hsk4-2": {
    src: HSK4DataSrc,
    startIndex: 168,
    endIndex: 334,
  },
  "hsk4-3": {
    src: HSK4DataSrc,
    startIndex: 335,
    endIndex: 501,
  },
  "hsk4-4": {
    src: HSK4DataSrc,
    startIndex: 502,
    endIndex: 668,
  },
  "hsk4-5": {
    src: HSK4DataSrc,
    startIndex: 669,
    endIndex: 834,
  },
  "hsk4-6": {
    src: HSK4DataSrc,
    startIndex: 835,
    endIndex: 1000,
  },
  "hsk5-1": {
    src: HSK5DataSrc,
    startIndex: 1,
    endIndex: 153,
  },
  "hsk5-2": {
    src: HSK5DataSrc,
    startIndex: 154,
    endIndex: 306,
  },
  "hsk5-3": {
    src: HSK5DataSrc,
    startIndex: 307,
    endIndex: 459,
  },
  "hsk5-4": {
    src: HSK5DataSrc,
    startIndex: 460,
    endIndex: 612,
  },
  "hsk5-5": {
    src: HSK5DataSrc,
    startIndex: 613,
    endIndex: 765,
  },
  "hsk5-6": {
    src: HSK5DataSrc,
    startIndex: 766,
    endIndex: 918,
  },
  "hsk5-7": {
    src: HSK5DataSrc,
    startIndex: 919,
    endIndex: 1071,
  },
  "hsk6-1": {
    src: HSK6DataSrc,
    startIndex: 1,
    endIndex: 163,
  },
  "hsk6-2": {
    src: HSK6DataSrc,
    startIndex: 164,
    endIndex: 326,
  },
  "hsk6-3": {
    src: HSK6DataSrc,
    startIndex: 327,
    endIndex: 489,
  },
  "hsk6-4": {
    src: HSK6DataSrc,
    startIndex: 490,
    endIndex: 652,
  },
  "hsk6-5": {
    src: HSK6DataSrc,
    startIndex: 653,
    endIndex: 815,
  },
  "hsk6-6": {
    src: HSK6DataSrc,
    startIndex: 816,
    endIndex: 978,
  },
  "hsk6-7": {
    src: HSK6DataSrc,
    startIndex: 979,
    endIndex: 1140,
  },
};

let totalFullList = {};
Object.keys(levelBreakDownList).forEach((key) => {
  const targetList = levelBreakDownList[key].src.default;
  const startIndex = targetList.findIndex((_, index) => `${ index + 1 }` === `${levelBreakDownList[key].startIndex}`);
  const endIndex = targetList.findIndex((_, index) => `${ index + 1 }` === `${levelBreakDownList[key].endIndex}`);
  const arrSlice = targetList.slice(startIndex, endIndex + 1);
  totalFullList[key] = [...mapList(arrSlice, key)];
});

const level = ref("");
const counter = ref(null);
const character = ref(null);
const pinyin = ref(null);
const meaning = ref(null);
const currentListIndex = ref(0);

const isDefinition = ref(false);
const showOtherWords = ref(false);
const showFamiliarWords = ref(false);
const showLevelSelector = ref(false);
const searchKey = ref("");
const searchedList = ref({});
const familiarWordsList = ref({});
const levelSelectorRef = ref(null);
const selectedLevelList = ref([]);
const fullList = ref([]);

const totalLevelList = Object.keys(totalFullList);

const listCount = computed(() => fullList.value.length);

function getFamiliarWordList() {
  const wordStore = localStorage.getItem(familiarWordsKey);
  return wordStore
    ? [...new Set(wordStore.split(",").filter(Boolean))]
    : [];
}

function saveFamiliarWordList(wordList) {
  localStorage.setItem(familiarWordsKey, [...new Set(wordList)].join(","));
}

function mapList(list, level) {
  return list.map((item) => ({
    level,
    ...item,
  }));
}

function rebuildFullList(levelList = selectedLevelList.value) {
  const familiarWordList = getFamiliarWordList();
  const selectedLevels = new Set(levelList);

  fullList.value = [];
  Object.keys(totalFullList).forEach((levelSegmentName) => {
    if (!selectedLevels.has(levelSegmentName)) return;

    totalFullList[levelSegmentName].forEach((item) => {
      if (!familiarWordList.includes(item.id)) {
        fullList.value.push(item);
      }
    });
  });

  if (currentListIndex.value >= fullList.value.length) {
    currentListIndex.value = Math.max(fullList.value.length - 1, 0);
  }
}

function showDefinition(show = true) {
  isDefinition.value = show;
}

function showItem() {
  if (fullList.value.length === 0) {
    counter.value = null;
    level.value = null;
    character.value = null;
    pinyin.value = null;
    meaning.value = null;
    currentListIndex.value = 0;
    return;
  }

  if (currentListIndex.value < 0) {
    currentListIndex.value = 0;
  }
  if (currentListIndex.value >= fullList.value.length) {
    currentListIndex.value = fullList.value.length - 1;
  }

  const targetItem = fullList.value[currentListIndex.value];
  counter.value = targetItem.id;
  level.value = targetItem.level;
  character.value = targetItem.chinese;
  pinyin.value = targetItem.pinyin;
  meaning.value = targetItem.meaning;
}

function nextItem() {
  isDefinition.value = false;
  if (fullList.value.length > 0 && currentListIndex.value < fullList.value.length - 1) {
    currentListIndex.value++;
  }
  showItem();
}

function previousItem() {
  isDefinition.value = false;
  if (currentListIndex.value > 0) {
    currentListIndex.value--;
  }
  showItem();
}

function levelListChangedHandler({ levelList }) {
  selectedLevelList.value = levelList;
  currentListIndex.value = 0;
  rebuildFullList(levelList);
  showItem();
}

function searchCharacterHandler(searchString) {
  checkOtherWords(searchString);
}

function checkOtherWords(character) {
  const tempList = {};
  Object.keys(totalFullList).forEach((key) => {
    const targetKey = properLevelName(key);
    const foundList = totalFullList[key].filter(
      (item) => item.chinese.includes(character)
    );
    if (tempList[targetKey] && tempList[targetKey].length > 0) {
      tempList[targetKey] = [
        ...tempList[targetKey],
        ...foundList,
      ];
    } else {
      tempList[targetKey] = foundList;
    }
  });
  searchKey.value = character;
  searchedList.value = tempList;
  showOtherWords.value = true;
  closeLevelSelector();
  closeFamiliarWords();
}

function closeCheckOtherWords() {
  showOtherWords.value = false;
}

function openLevelSelector() {
  showLevelSelector.value = true;
  closeCheckOtherWords();
  closeFamiliarWords();
}

function closeLevelSelector() {
  showLevelSelector.value = false;
}

function openFamiliarWords() {
  const wordList = getFamiliarWordList();
  const tempList = {};
  Object.keys(totalFullList).forEach((key) => {
    const targetKey = properLevelName(key);
    const foundList = totalFullList[key].filter(
      (item) => wordList.includes(item.id)
    );
    if (foundList.length) {
      if (tempList[targetKey] && tempList[targetKey].length > 0) {
        tempList[targetKey] = [
          ...tempList[targetKey],
          ...foundList,
        ];
      } else {
        tempList[targetKey] = foundList;
      }
    }
  });
  familiarWordsList.value = tempList;
  showFamiliarWords.value = true;
  closeLevelSelector();
  closeCheckOtherWords();
}

function closeFamiliarWords() {
  showFamiliarWords.value = false;
}

function properLevelName(level) {
  if (level.includes("-")) {
    return level.substring(0, level.indexOf("-"));
  }
  return level;
}

function storeProgress() {
  const information = {
    selectedLevelList: selectedLevelList.value,
    currentLevel: level.value, 
    currentNo: counter.value,
  };
  localStorage.setItem(storageKey, JSON.stringify(information));
}

function removeProgress() {
  localStorage.removeItem(storageKey);
}

function getStoredProgress() {
  const tempStorage = localStorage.getItem(storageKey);
  if (tempStorage) {
    const {
      selectedLevelList: _selectedLevelList,
      currentLevel,
      currentNo
    } = JSON.parse(tempStorage);
    if (
      _selectedLevelList &&
      _selectedLevelList.length > 0 &&
      currentLevel &&
      currentNo
    ) {
      selectedLevelList.value = _selectedLevelList;
      levelListChangedHandler({ levelList: selectedLevelList.value });
      const currentItemIndex = fullList.value.findIndex(
        (item) => item.id === currentNo && item.level === currentLevel
      );
      if (currentItemIndex >= 0) {
        currentListIndex.value = currentItemIndex;
        showItem();
      }
    } else {
      selectedLevelList.value = [defaultLevel];
      levelListChangedHandler({ levelList: selectedLevelList.value });
    }
  } else {
    selectedLevelList.value = [defaultLevel];
    levelListChangedHandler({ levelList: selectedLevelList.value });
  }
}

function randomiseList() {
  for (let i = fullList.value.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fullList.value[i], fullList.value[j]] = [fullList.value[j], fullList.value[i]];
  }
  currentListIndex.value = 0;
  showItem();
}

function addRemoveFamiliarWords(wordId, isAdd = true) {
  if (!wordId) return;

  let wordList = getFamiliarWordList();
  if (isAdd) {
    if (!wordList.includes(wordId)) {
      wordList.push(wordId);
    }
  } else {
    wordList = wordList.filter((item) => item !== wordId);
  }

  saveFamiliarWordList(wordList);
  rebuildFullList();
  showItem();

  if (!isAdd) {
    openFamiliarWords();
  }
}
onMounted(() => {
  getStoredProgress();
  showItem();
  document.addEventListener("click", (e) => {
    const targetButton = e.target.closest("button");
    if (targetButton) {
      e.target.blur();
      document.body.focus();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.code === "ArrowRight") {
      nextItem();
    }
    if (e.code === "ArrowLeft") {
      previousItem();
    }
    if (e.code === "Space") {
      if (!isDefinition.value) {
        showDefinition(true);
      }
    }
  });
  document.addEventListener("keyup", (e) => {
    if (e.code === "Space") {
      if (isDefinition.value) {
        showDefinition(false);
      }
    }
  });
});
</script>

<template>
  <div class="display" :class="{ 'defined': isDefinition }">
    <div class="character">
      <div class="text-wrapper" :class="`n-${character?.length || 1}`">
        <button 
          v-for="c in character"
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
    ref="levelSelectorRef" 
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

.drawer {
  position: fixed;
  
  .search-key {
    height: var(--selector-height);
  }

  ul.entry-list {
    height: calc(100vh - var(--selector-height));
    list-style: none;
    padding: 0;
    margin: 0;
    overflow: auto;
    
    > li {
      display: block;
      
      > a {
        display: block;
        padding: var(--general-padding);
      }
    }
  }
}
</style>
