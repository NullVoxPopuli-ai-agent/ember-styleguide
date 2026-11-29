import Component from '@glimmer/component';
import { service } from '@ember/service';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime';

class EsProgressBarComponent extends Component {
  static {
    g(this.prototype, "progress", [service]);
  }
  #progress = (i(this, "progress"), void 0);
  static {
    setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-invalid-aria-attributes --}}\n<div class=\"progress-bar\" aria-hidden style={{this.progress.style}} ...attributes></div>", {
      strictMode: true
    }), this);
  }
}

export { EsProgressBarComponent as default };
//# sourceMappingURL=es-progress-bar.js.map
