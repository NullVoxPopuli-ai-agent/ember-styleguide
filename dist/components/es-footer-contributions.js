import EsIconComponent from './es-icon.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var EsFooterContributions = setComponentTemplate(precompileTemplate("<div class=\"footer-contributions-wrapper container pt-0 pb-3\">\n  <div class=\"footer-contributions\">\n    <span>Ember is generously supported by</span>\n    <div class=\"sponsor-icons\">\n      {{#each @contributorLinks as |link|}}\n        <a href={{link.href}} title={{link.title}} aria-label={{link.title}} class=\"mr-2\">\n          <EsIcon @icon={{link.class}} @class=\"footer-contributor-logo\" />\n        </a>\n      {{/each}}\n    </div>\n  </div>\n</div>", {
  strictMode: true,
  scope: () => ({
    EsIcon: EsIconComponent
  })
}), templateOnly());

export { EsFooterContributions as default };
//# sourceMappingURL=es-footer-contributions.js.map
