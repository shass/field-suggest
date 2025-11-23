import { createApp } from 'vue';
import './style.scss';

// Регулярные выражения вынесены в константы
const PATTERNS = {
  oneWord: /^[A-Za-zА-яёЁ-]+$/,
  twoWords: /^[A-Za-zА-яёЁ-]+ [A-Za-zА-яёЁ-]+$/,
  capitalizePattern: /(^|[-\s])([a-zа-яё])/g
};

createApp({
  data: () => ({
    name: '',
    showSuggest: true,
    normalizedName: ''
  }),

  computed: {
    /**
    * Define what part of placeholder to show
    * Чистая функция без побочных эффектов
    */
    formattedName() {
      const name = this.normalizedName;

      if (PATTERNS.oneWord.test(name)) {
        return name + ' Имя Отчество';
      } else if (PATTERNS.twoWords.test(name)) {
        return name + ' Отчество';
      } else if (name) {
        return name;
      }
      return 'Фамилия Имя Отчество';
    }
  },

  watch: {
    /**
    * Обработка побочных эффектов при изменении name
    */
    name(newValue) {
      // Капитализация имени
      this.normalizedName = this.capitalizeFirstLetter(newValue);

      // Проверка переполнения текста выполняется асинхронно
      this.$nextTick(() => {
        const field = this.$el.querySelector('.b-fields__name');
        if (field) {
          this.showSuggest = this.isTextOverflow(field);
        }
      });
    }
  },

  methods: {
    /**
    * Capitalize first letter of each word
    */
    capitalizeFirstLetter(str) {
      const normalizedName = str.toLowerCase();
      return normalizedName.replace(PATTERNS.capitalizePattern, (match) => {
        return match.toUpperCase();
      });
    },

    /**
    * Know if entered text is more than input width
    */
    isTextOverflow(field) {
      const fieldWidth = field.clientWidth;
      const fieldPaddingLeft = parseFloat(this.getElementPropertyValue(field, 'padding-left'));
      const fieldPaddingRight = parseFloat(this.getElementPropertyValue(field, 'padding-right'));
      const fieldInnerWidth = fieldWidth - fieldPaddingLeft - fieldPaddingRight;

      const span = this.$refs.calculation;
      if (!span) return true;

      const spanWidth = span.offsetWidth;

      return spanWidth <= fieldInnerWidth;
    },

    /**
    * Get any element property value
    */
    getElementPropertyValue(elm, property) {
      return window.getComputedStyle(elm, null).getPropertyValue(property);
    }
  }
}).mount('#app');
