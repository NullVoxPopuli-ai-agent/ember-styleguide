import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import EsHeaderNavbarLink from './es-header-navbar-link.js';
import defaultLinks from '../constants/links.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i } from 'decorator-transforms/runtime';

const emberLogo = new URL('../assets/images/ember-logo.svg', import.meta.url).href;
const defautHomePage = 'https://www.emberjs.com';
class EsHeaderComponent extends Component {
  static {
    g(this.prototype, "expanded", [tracked], function () {
      return false;
    });
  }
  #expanded = (i(this, "expanded"), void 0);
  get navHome() {
    return this.args.home ?? defautHomePage;
  }
  get navLinks() {
    return this.args.links ?? defaultLinks;
  }
  onTogglerClick = () => {
    this.expanded = !this.expanded;
  };
  static {
    setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-redundant-role --}}\n<header class=\"es-header\" role=\"banner\" ...attributes>\n  <nav class=\"es-navbar {{if this.expanded \"navbar-expanded\"}}\" aria-label=\"Primary site navigation\">\n    <a class=\"navbar-brand-wrapper\" href={{this.navHome}}>\n      <img class=\"navbar-brand\" src={{emberLogo}} alt=\"home\" width=\"83\" height=\"40\" />\n    </a>\n\n    <button class=\"navbar-toggler\" type=\"button\" aria-expanded={{if this.expanded \"true\" \"false\"}} {{on \"click\" this.onTogglerClick}}>\n      {{if this.expanded \"Hide\" \"Show\"}}\n      Site Navigation\n    </button>\n\n    <ul class=\"navbar-list\">\n      {{#each this.navLinks as |link|}}\n        <EsHeaderNavbarLink @link={{link}} />\n      {{/each}}\n    </ul>\n\n    {{#if (has-block)}}\n      <div class=\"navbar-end\">\n        {{yield}}\n      </div>\n    {{/if}}\n  </nav>\n</header>", {
      strictMode: true,
      scope: () => ({
        emberLogo,
        on,
        EsHeaderNavbarLink
      })
    }), this);
  }
}

export { EsHeaderComponent as default };
//# sourceMappingURL=es-header.js.map
