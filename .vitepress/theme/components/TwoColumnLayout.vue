<script setup>
import { useSlots, h, computed } from 'vue';

const slots = useSlots();
const slotContent = slots.default ? slots.default() : [];

const extractMedia = (nodes) => {
  let mediaNode = null;
  const contentNodes = [];
  
  const findMedia = (nodeArray) => {
    for (const node of nodeArray) {
      if (mediaNode) {
        contentNodes.push(node);
        continue;
      }
      
      // -- BẮT ĐẦU THAY ĐỔI --
      // Ưu tiên tìm kiếm media-group trước
      if (node.type === 'div' && node.props?.class?.includes('media-group')) {
        mediaNode = node;
        continue; // Bỏ qua, không thêm vào contentNodes
      }
      // -- KẾT THÚC THAY ĐỔI --
      
      if (typeof node.type === 'string' && ['img', 'video'].includes(node.type.toLowerCase())) {
        mediaNode = node;
      } else if (node.children && Array.isArray(node.children)) {
        const tempMedia = node.children.find(child => 
            (typeof child.type === 'string' && ['img', 'video'].includes(child.type.toLowerCase())) ||
            (child.type === 'div' && child.props?.class?.includes('media-group')) // Thêm kiểm tra trong children
        );
        if (tempMedia) {
          mediaNode = tempMedia;
          const otherChildren = node.children.filter(child => child !== tempMedia);
          if(otherChildren.length > 0) {
             contentNodes.push(h(node.type, node.props, otherChildren));
          }
        } else {
            contentNodes.push(node);
        }
      } else {
        contentNodes.push(node);
      }
    }
  };
  
  findMedia(nodes);
  
  return { mediaNode, contentNodes };
};

const panels = computed(() => {
  // ... phần này giữ nguyên không đổi ...
  const result = [];
  let currentPanelNodes = [];

  for (const node of slotContent) {
    if (node.type === 'hr') {
      if (currentPanelNodes.length > 0) {
        result.push(extractMedia(currentPanelNodes));
      }
      currentPanelNodes = [];
    } else {
      currentPanelNodes.push(node);
    }
  }

  if (currentPanelNodes.length > 0) {
    result.push(extractMedia(currentPanelNodes));
  }
  
  return result;
});
</script>

<template>
  <div class="two-column-container">
    <div
      v-for="(panel, index) in panels"
      :key="index"
      class="panel"
      :class="{ 'has-media': panel.mediaNode, 'full-width': !panel.mediaNode }"
    >
      <div class="left-pane">
        <!-- Render nội dung bên trái -->
        <component :is="() => panel.contentNodes" />
      </div>

      <div v-if="panel.mediaNode" class="right-pane">
        <div class="media-sticky-wrapper">
          <!-- Render media bên phải -->
          <component :is="panel.mediaNode" />
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.two-column-container {
  display: flex;
  flex-direction: column;
  gap: 2.5rem; /* Đã giảm khoảng cách */
  max-width: 1152px;
  margin: 0 auto;
}

.panel {
  display: flex;
  gap: 2rem;
  min-height: 50vh;
}

.panel.has-media {
  flex-direction: row;
}

.panel.has-media .left-pane {
  flex: 1;
  min-width: 0;
  padding-right: 2rem;
}

.panel.has-media .right-pane {
  flex: 1;
  min-width: 0;
}

.media-sticky-wrapper {
  position: sticky;
  top: 100px;
  height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.media-sticky-wrapper > :deep(img),
.media-sticky-wrapper > :deep(video) {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
}

/* -- BẮT ĐẦU CSS MỚI -- */
.media-sticky-wrapper > :deep(.media-group) {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center; /* Canh giữa nhóm theo chiều dọc */
  gap: 1.5rem; /* Khoảng cách giữa các hình */
}

:deep(figure) {
  margin: 0;
  padding: 0;
  text-align: center;
}

:deep(figure img) {
  max-width: 100%;
  border-radius: 8px;
  display: block;
  margin: 0 auto;
}

:deep(figcaption) {
  margin-top: 0.75rem; /* 12px */
  font-size: 0.875rem; /* 14px */
  line-height: 1.25rem; /* 20px */
  color: var(--vp-c-text-2); /* Màu chữ phụ của VitePress */
}
/* -- KẾT THÚC CSS MỚI -- */


.panel.full-width .left-pane {
  width: 100%;
  max-width: 720px;
}

@media (max-width: 768px) {
  .panel.has-media {
    flex-direction: column;
  }
  
  .panel.has-media .left-pane {
    padding-right: 0;
    margin-bottom: 2rem;
  }

  .media-sticky-wrapper {
    position: relative;
    top: 0;
    height: auto;
  }
}
</style>