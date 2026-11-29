import EsIconComponent from './es-icon.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

const emberLogo = new URL('../assets/images/ember-logo.svg', import.meta.url).href;
var EsFooterInfo = setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-redundant-role --}}\n<div class=\"footer-info container\">\n  <div class=\"footer-info-links\">\n\n    <img src={{emberLogo}} height=\"40px\" width=\"83px\" alt role=\"presentation\" class=\"footer-logo\" />\n\n    <div class=\"spacer\"></div>\n\n    {{#each @infoLinks as |link|}}\n      <a href={{link.href}} class=\"info-link\">{{link.name}}</a>\n    {{/each}}\n  </div>\n  <div class=\"footer-social hide-on-mobile\">\n    {{#each @socialLinks as |link|}}\n      <a href={{link.href}} title={{link.title}} aria-label={{link.label}} rel=\"me\">\n        <EsIcon @icon={{link.class}} />\n        {{link.title}}\n      </a>\n    {{/each}}\n  </div>\n</div>", {
  strictMode: true,
  scope: () => ({
    emberLogo,
    EsIcon: EsIconComponent
  })
}), templateOnly());

export { EsFooterInfo as default };
//# sourceMappingURL=es-footer-info.js.map
