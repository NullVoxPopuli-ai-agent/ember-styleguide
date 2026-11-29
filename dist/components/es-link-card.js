import EsCardContent from './es-card-content.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var esLinkCard = setComponentTemplate(precompileTemplate("<li class=\"card card--link\" ...attributes>\n  <EsCardContent @icon={{@icon}}>\n    <h3><a href={{@href}}>{{@title}}</a></h3>\n\n    {{yield}}\n  </EsCardContent>\n</li>", {
  strictMode: true,
  scope: () => ({
    EsCardContent
  })
}), templateOnly());

export { esLinkCard as default };
//# sourceMappingURL=es-link-card.js.map
