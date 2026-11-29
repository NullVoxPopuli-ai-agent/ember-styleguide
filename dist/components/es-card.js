import EsCardContent from './es-card-content.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var esCard = setComponentTemplate(precompileTemplate("<li class=\"card {{if @image \"card--image\"}}\" ...attributes>\n  <EsCardContent @icon={{@icon}} @image={{@image}}>\n    {{yield}}\n  </EsCardContent>\n</li>", {
  strictMode: true,
  scope: () => ({
    EsCardContent
  })
}), templateOnly());

export { esCard as default };
//# sourceMappingURL=es-card.js.map
