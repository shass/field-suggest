import { createApp, ref, computed, watch, nextTick } from 'vue';
import './style.scss';
import { PATTERNS, TEXT_TEMPLATES } from './constants';

createApp({
  setup() {
    const name = ref('');
    const showSuggest = ref(true);
    const normalizedName = ref('');

    /**
     * Define what part of placeholder to show
     * Pure computed property without side effects
     */
    const formattedName = computed(() => {
      const currentName = normalizedName.value;

      if (PATTERNS.oneWord.test(currentName)) {
        return `${currentName} ${TEXT_TEMPLATES.firstName}`;
      } else if (PATTERNS.twoWords.test(currentName)) {
        return `${currentName} ${TEXT_TEMPLATES.middleName}`;
      } else if (currentName) {
        return currentName;
      }
      return TEXT_TEMPLATES.fullName;
    });

    /**
     * Capitalize first letter of each word
     */
    const capitalizeFirstLetter = (str: string): string => {
      const lowercase = str.toLowerCase();
      return lowercase.replace(PATTERNS.capitalizePattern, (match) => {
        return match.toUpperCase();
      });
    };

    /**
     * Check if entered text is more than input width
     */
    const isTextOverflow = (field: HTMLElement): boolean => {
      const fieldWidth = field.clientWidth;
      const fieldPaddingLeft = parseFloat(
        window.getComputedStyle(field).getPropertyValue('padding-left')
      );
      const fieldPaddingRight = parseFloat(
        window.getComputedStyle(field).getPropertyValue('padding-right')
      );
      const fieldInnerWidth = fieldWidth - fieldPaddingLeft - fieldPaddingRight;

      const span = document.querySelector('.b-fields__calculation') as HTMLElement | null;
      if (!span) return true;

      const spanWidth = span.offsetWidth;

      return spanWidth <= fieldInnerWidth;
    };

    /**
     * Watch for name changes and handle side effects
     */
    watch(name, (newValue) => {
      // Capitalize the name
      normalizedName.value = capitalizeFirstLetter(newValue);

      // Check overflow asynchronously
      nextTick(() => {
        const field = document.querySelector('.b-fields__name') as HTMLElement | null;
        if (field) {
          showSuggest.value = isTextOverflow(field);
        }
      });
    });

    return {
      name,
      showSuggest,
      normalizedName,
      formattedName
    };
  }
}).mount('#app');
