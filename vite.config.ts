import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      onLog(level, log, defaultHandler) {
        // @vueuse/core uses /* #__PURE__ */ annotations Rolldown can't parse yet
        if (log.code === 'INVALID_ANNOTATION')
          return
        defaultHandler(level, log)
      },
    },
  },
})
