import EsIconComponent from './es-icon.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var EsCardContent = setComponentTemplate(precompileTemplate("{{!-- template-lint-disable require-valid-alt-text --}}\n{{!-- Bug link: https://github.com/ember-template-lint/ember-template-lint/issues/1286 --}}\n\n{{#if @icon}}\n  <EsIcon @icon={{@icon}} @class=\"card__icon\" width=\"60px\" />\n{{/if}}\n\n{{#if @image}}\n  <img class=\"card__image\" src={{@image.src}} alt={{if @image.alt @image.alt \"\"}} role={{unless @image.alt \"presentation\"}} width={{@image.width}} height={{@image.width}} />\n{{/if}}\n\n<div class=\"card__content\">\n  {{yield}}\n</div>", {
  strictMode: true,
  scope: () => ({
    EsIcon: EsIconComponent
  })
}), templateOnly());

export { EsCardContent as default };
//# sourceMappingURL=es-card-content.js.map
