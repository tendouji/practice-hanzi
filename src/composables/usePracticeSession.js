import { computed, onMounted, onUnmounted, ref } from "vue";
import { readCsvList, readJson, writeCsvList, writeJson } from "../utils/storage";

export function usePracticeSession({
  levelBreakDownList,
  defaultLevel,
  storageKey = "hanziProgress",
  familiarWordsKey = "familiarWords",
}) {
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
  const selectedLevelList = ref([]);
  const fullList = ref([]);

  const totalFullList = buildTotalFullList(levelBreakDownList);
  const totalLevelList = Object.keys(totalFullList);
  const listCount = computed(() => fullList.value.length);

  function mapList(list, levelName) {
    return list.map((item) => ({
      level: levelName,
      ...item,
    }));
  }

  function buildTotalFullList(breakDownList) {
    const result = {};
    Object.keys(breakDownList).forEach((key) => {
      const targetList = breakDownList[key].src.default;
      const startIndex = Math.max(breakDownList[key].startIndex - 1, 0);
      const endIndex = breakDownList[key].endIndex;
      const arrSlice = targetList.slice(startIndex, endIndex);
      result[key] = [...mapList(arrSlice, key)];
    });
    return result;
  }

  function getFamiliarWordList() {
    return readCsvList(familiarWordsKey);
  }

  function saveFamiliarWordList(wordList) {
    writeCsvList(familiarWordsKey, wordList);
  }

  function properLevelName(levelName) {
    if (levelName.includes("-")) {
      return levelName.substring(0, levelName.indexOf("-"));
    }
    return levelName;
  }

  function showDefinition(show = true) {
    isDefinition.value = show;
  }

  function rebuildFullList(levelList = selectedLevelList.value) {
    const familiarWordSet = new Set(getFamiliarWordList());
    const selectedLevels = new Set(levelList);

    fullList.value = [];
    Object.keys(totalFullList).forEach((levelSegmentName) => {
      if (!selectedLevels.has(levelSegmentName)) return;

      totalFullList[levelSegmentName].forEach((item) => {
        if (!familiarWordSet.has(item.id)) {
          fullList.value.push(item);
        }
      });
    });

    if (currentListIndex.value >= fullList.value.length) {
      currentListIndex.value = Math.max(fullList.value.length - 1, 0);
    }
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

  function checkOtherWords(ch) {
    const tempList = {};
    Object.keys(totalFullList).forEach((key) => {
      const targetKey = properLevelName(key);
      const foundList = totalFullList[key].filter((item) => item.chinese.includes(ch));
      if (tempList[targetKey] && tempList[targetKey].length > 0) {
        tempList[targetKey] = [...tempList[targetKey], ...foundList];
      } else {
        tempList[targetKey] = foundList;
      }
    });

    searchKey.value = ch;
    searchedList.value = tempList;
    showOtherWords.value = true;
    closeLevelSelector();
    closeFamiliarWords();
  }

  function searchCharacterHandler(searchString) {
    checkOtherWords(searchString);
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
    const wordSet = new Set(getFamiliarWordList());
    const tempList = {};

    Object.keys(totalFullList).forEach((key) => {
      const targetKey = properLevelName(key);
      const foundList = totalFullList[key].filter((item) => wordSet.has(item.id));
      if (!foundList.length) return;

      if (tempList[targetKey] && tempList[targetKey].length > 0) {
        tempList[targetKey] = [...tempList[targetKey], ...foundList];
      } else {
        tempList[targetKey] = foundList;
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

  function storeProgress() {
    writeJson(storageKey, {
      selectedLevelList: selectedLevelList.value,
      currentLevel: level.value,
      currentNo: counter.value,
    });
  }

  function removeProgress() {
    localStorage.removeItem(storageKey);
  }

  function getStoredProgress() {
    const tempStorage = readJson(storageKey, null);

    if (!tempStorage) {
      selectedLevelList.value = [defaultLevel];
      levelListChangedHandler({ levelList: selectedLevelList.value });
      return;
    }

    const { selectedLevelList: storedLevelList, currentLevel, currentNo } = tempStorage;
    const isValidStorage =
      Array.isArray(storedLevelList) &&
      storedLevelList.length > 0 &&
      Boolean(currentLevel) &&
      Boolean(currentNo);

    if (!isValidStorage) {
      selectedLevelList.value = [defaultLevel];
      levelListChangedHandler({ levelList: selectedLevelList.value });
      return;
    }

    selectedLevelList.value = storedLevelList;
    levelListChangedHandler({ levelList: selectedLevelList.value });
    const currentItemIndex = fullList.value.findIndex(
      (item) => item.id === currentNo && item.level === currentLevel
    );
    if (currentItemIndex >= 0) {
      currentListIndex.value = currentItemIndex;
      showItem();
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

  function blurButtonOnClick(e) {
    const targetButton = e.target.closest("button");
    if (targetButton) {
      e.target.blur();
      document.body.focus();
    }
  }

  function shouldIgnoreKeyboardShortcut(e) {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return false;
    return (
      target.isContentEditable ||
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT" ||
      Boolean(target.closest("[contenteditable='true']"))
    );
  }

  function keyDownHandler(e) {
    if (shouldIgnoreKeyboardShortcut(e)) return;

    if (e.code === "ArrowRight") {
      nextItem();
    }
    if (e.code === "ArrowLeft") {
      previousItem();
    }
    if (e.code === "Space" && !isDefinition.value) {
      e.preventDefault();
      showDefinition(true);
    }
  }

  function keyUpHandler(e) {
    if (shouldIgnoreKeyboardShortcut(e)) return;

    if (e.code === "Space" && isDefinition.value) {
      e.preventDefault();
      showDefinition(false);
    }
  }

  onMounted(() => {
    getStoredProgress();
    showItem();
    document.addEventListener("click", blurButtonOnClick);
    document.addEventListener("keydown", keyDownHandler);
    document.addEventListener("keyup", keyUpHandler);
  });

  onUnmounted(() => {
    document.removeEventListener("click", blurButtonOnClick);
    document.removeEventListener("keydown", keyDownHandler);
    document.removeEventListener("keyup", keyUpHandler);
  });

  return {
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
    fullList,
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
  };
}
