import Component from '@glimmer/component';
import { service } from '@ember/service';
import { action } from '@ember/object';
import { on } from '@ember/modifier';
import { tracked } from '@glimmer/tracking';
import { modifier } from 'ember-modifier';
import { helper } from '@ember/component/helper';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime';

const isType = helper(([item, type]) => item.type === type);
class EsHeaderNavbarLink extends Component {
  static {
    g(this.prototype, "navbar", [service]);
  }
  #navbar = (i(this, "navbar"), void 0);
  static {
    g(this.prototype, "isDropdownOpen", [tracked], function () {
      return false;
    });
  }
  #isDropdownOpen = (i(this, "isDropdownOpen"), void 0);
  element = null;
  openedWithKeyboard = false;
  get isDropdown() {
    return this.args.link.type === 'dropdown';
  }
  // because aria-expanded requires a string value instead of a boolean
  get isExpanded() {
    return this.isDropdownOpen ? 'true' : 'false';
  }
  constructor() {
    super(...arguments);
    this.navbar.register(this);
  }
  setup = modifier(element => {
    this.element = element;
  });
  /**
  * A keyboard click has `detail` 0.
  * https://developer.mozilla.org/en-US/docs/Web/API/UIEvent/detail
  */
  focusFirstItem = modifier(list => {
    if (this.openedWithKeyboard) {
      list.querySelector('li:first-of-type a')?.focus();
    }
  });
  toggleDropdown(event) {
    this.navbar.closePopupMenu(this);
    this.openedWithKeyboard = event.detail === 0;
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  static {
    n(this.prototype, "toggleDropdown", [action]);
  }
  closeOnEscape(event) {
    if (event.key !== 'Escape') {
      return;
    }
    this.closeDropdown();
    this.element.querySelector('.navbar-list-item-dropdown-toggle').focus();
  }
  static {
    n(this.prototype, "closeOnEscape", [action]);
  }
  closeOnFocusLeave(event) {
    if (!this.element.contains(event.relatedTarget)) {
      this.closeDropdown();
    }
  }
  /**
  * The render that removes an open list fires `focusout` on its focused link,
  * and a closed dropdown must not set its state again in that render.
  */
  static {
    n(this.prototype, "closeOnFocusLeave", [action]);
  }
  closeDropdown() {
    if (this.isDropdownOpen) {
      this.isDropdownOpen = false;
    }
  }
  static {
    setComponentTemplate(precompileTemplate("<li class=\"navbar-list-item {{if this.isDropdown \"dropdown\"}}\" {{this.setup}} {{on \"focusout\" this.closeOnFocusLeave}}>\n  {{#if (isType @link \"link\")}}\n    <a class=\"navbar-list-item-link\" href={{@link.href}}>\n      {{@link.name}}\n    </a>\n  {{/if}}\n  {{#if (isType @link \"dropdown\")}}\n    <button type=\"button\" class=\"navbar-list-item-dropdown-toggle\n        {{if this.isDropdownOpen \"active\"}}\" aria-expanded={{this.isExpanded}} {{on \"click\" this.toggleDropdown}}>\n      {{@link.name}}\n    </button>\n    {{#if this.isDropdownOpen}}\n      <ul class=\"navbar-dropdown-list\" {{this.focusFirstItem}}>\n        {{#each @link.items as |item|}}\n          {{#if (isType item \"link\")}}\n            <li class=\"navbar-dropdown-list-item\">\n              <a class=\"navbar-dropdown-list-item-link\" href={{item.href}} {{on \"keydown\" this.closeOnEscape}}>\n                {{item.name}}\n              </a>\n            </li>\n          {{/if}}\n          {{#if (isType item \"divider\")}}\n            <li role=\"separator\" class=\"separator\"></li>\n          {{/if}}\n        {{/each}}\n      </ul>\n    {{/if}}\n  {{/if}}\n</li>", {
      strictMode: true,
      scope: () => ({
        on,
        isType
      })
    }), this);
  }
}

export { EsHeaderNavbarLink as default };
//# sourceMappingURL=es-header-navbar-link.js.map
