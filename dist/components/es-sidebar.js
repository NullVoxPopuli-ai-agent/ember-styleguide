import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { service } from '@ember/service';
import EsButtonComponent from './es-button.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime';

class EsSidebarComponent extends Component {
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  static {
    g(this.prototype, "isOpen", [tracked], function () {
      return false;
    });
  }
  #isOpen = (i(this, "isOpen"), void 0);
  constructor() {
    super(...arguments);
    this.router.on('routeDidChange', this.close);
  }
  willDestroy() {
    this.router.off('routeDidChange', this.close);
    super.willDestroy(...arguments);
  }
  toggle() {
    this.isOpen = !this.isOpen;
  }
  static {
    n(this.prototype, "toggle", [action]);
  }
  close() {
    if (this.isOpen) {
      this.isOpen = false;
    }
  }
  static {
    n(this.prototype, "close", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-unsupported-role-attributes --}}\n<nav class=\"es-sidebar\" aria-label=\"Secondary content navigation\" aria-expanded=\"{{this.isOpen}}\" ...attributes>\n  <EsButton @secondary={{true}} class=\"es-sidebar-close\" aria-label=\"Close Sidebar\" @type=\"button\" @onClicked={{this.close}}>\n    <svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12.343 10.929L18 16.585l5.657-5.656a1 1 0 011.414 1.414L19.415 18l5.656 5.657a1 1 0 01-1.414 1.414L18 19.415l-5.657 5.656a1 1 0 01-1.414-1.414L16.585 18l-5.656-5.657a1 1 0 011.414-1.414z\" fill=\"#FFF\" fill-rule=\"evenodd\" /></svg>\n  </EsButton>\n  <div class=\"es-sidebar-content\">\n    {{yield}}\n  </div>\n</nav>\n\n<EsButton class=\"es-sidebar-toggle\" aria-label=\"Toggle Sidebar\" @type=\"button\" @onClicked={{this.toggle}}>\n  <svg aria-hidden=\"true\" width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#FFF\" fill-rule=\"evenodd\" d=\"M28 24.5a1 1 0 010 2H13a1 1 0 010-2h15zm0-7a1 1 0 010 2H13a1 1 0 010-2h15zm0-7a1 1 0 010 2H13a1 1 0 010-2h15zM9 24a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0-7a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0-7a1.5 1.5 0 110 3 1.5 1.5 0 010-3z\" /></svg>\n</EsButton>", {
      strictMode: true,
      scope: () => ({
        EsButton: EsButtonComponent
      })
    }), this);
  }
}

export { EsSidebarComponent as default };
//# sourceMappingURL=es-sidebar.js.map
