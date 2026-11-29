import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

const arrowIcon = new URL('../assets/images/arrow-icon.svg', import.meta.url).href;
var esPagination = setComponentTemplate(precompileTemplate("<div class=\"pagination-wrapper\">\n  {{#if (has-block \"previous\")}}\n    {{#if @showPrevious}}\n      <div class=\"previous-wrapper\">\n        <img alt=\"left arrow\" src={{arrowIcon}} />\n        <div>{{yield to=\"previous\"}}</div>\n      </div>\n    {{/if}}\n  {{/if}}\n\n  {{#if (has-block \"next\")}}\n    {{#if @showNext}}\n      <div class=\"next-wrapper\">\n        <div>{{yield to=\"next\"}}</div>\n        <img alt=\"right arrow\" src={{arrowIcon}} />\n      </div>\n    {{/if}}\n  {{/if}}\n</div>", {
  strictMode: true,
  scope: () => ({
    arrowIcon
  })
}), templateOnly());

export { esPagination as default };
//# sourceMappingURL=es-pagination.js.map
