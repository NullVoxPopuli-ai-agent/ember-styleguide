import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';

var esBanner = setComponentTemplate(precompileTemplate("<div class=\"es-banner\" data-test-es-banner>\n  {{yield}}\n</div>", {
  strictMode: true
}), templateOnly());

export { esBanner as default };
//# sourceMappingURL=es-banner.js.map
