<script setup>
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
    default: () => {},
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
  <div class="familiar-words-drawer" :class="{ 'displayed': display }">
    <div class="overlay" @click="closeDrawer"></div>
    <div class="drawer">
      <div class="title">
        Familiar words
      </div>
      <ul v-if="Object.keys(dataList).length > 0" class="search-list">
        <template v-for="level in Object.keys(dataList)">
          <li v-if="dataList[level].length > 0" class="level-item">
            <div class="level" :class="`bg-${level}`">{{ level }}</div>
            <ul class="item-list">
              <li v-for="item in dataList[level]" class="item">
                <span class="chinese" :class="`text-${level}`">{{ item.chinese }}</span>
                <span class="pinyin">{{ item.pinyin }}</span>
                <div class="meaning">{{ item.meaning }}</div>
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
              </li>
            </ul>
          </li>
        </template>
      </ul>
      <div v-else class="empty-state">
        No familiar words yet.
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.familiar-words-drawer {
  position: fixed;
  top: 0;
  left: 0;
  height: calc(100% - var(--free-site-bar-height));
  width: 100vw;
  pointer-events: none;
  overflow: hidden;
  
  .drawer {
    position: absolute;
    top: 0;
    left: 100%;
    height: 100%;
    width: calc(100vw - var(--drawer-gap));
    background-color: var(--bg-color);
    transition: left 200ms;

    .title {
      height: var(--selector-height / 2);
      padding: var(--general-padding);
      border-bottom: var(--general-border);
      text-align: center;
      box-sizing: border-box;
    }

    ul.search-list {
      height: calc(100% - var(--selector-height / 2));
      padding: 0;
      margin: 0;
      list-style: none;
      overflow: auto;
      
      li.level-item {
        display: block;
        border-bottom: var(--general-border);
        
        .level {
          padding: var(--general-padding);
          text-transform: uppercase;
          font-weight: bold;
        }

        ul.item-list {
          padding: 0;
          margin: 0;
          list-style: none;
      
          li.item {
            position: relative;
            display: block;
            padding: var(--general-padding);
            border-top: var(--general-border-light);

            .chinese {
              font-weight: bold;
              margin-right: var(--general-padding);
            }

            .btn.remove {
              position: absolute;
              top: var(--general-padding);
              right: var(--general-padding);
              padding: 0;
              background: none;
              border: 0;
            }
          }
        }
      }
    }

    .empty-state {
      padding: var(--general-padding);
      text-align: center;
      color: var(--primary-color);
    }
  }

  &.displayed {
    pointer-events: visible;
    
    .overlay {
      opacity: 1;
    }
    
    .drawer {
      left: var(--drawer-gap);
    }
  }
}
</style>
