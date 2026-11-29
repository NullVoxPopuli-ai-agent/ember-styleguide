import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { action } from '@ember/object';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { n } from 'decorator-transforms/runtime';

class EsButtonComponent extends Component {
  // default value
  _onClicked = () => {};
  _type = 'button';
  constructor() {
    super(...arguments);
    if (!this.args.onClicked) {
      if (this.args.type !== 'submit') {
        console.warn(new Error('Button created with no onClicked'));
      }
    } else {
      this._onClicked = this.args.onClicked;
    }
    if (!this.args.type) {
      console.warn(new Error('Button created with no @type defined - defaulting to `type="button"`'));
    } else {
      this._type = this.args.type;
    }
  }
  buttonClicked() {
    this._onClicked();
  }
  static {
    n(this.prototype, "buttonClicked", [action]);
  }
  static {
    setComponentTemplate(precompileTemplate("<button class={{if @secondary \"es-button-secondary\" \"es-button\"}} aria-label={{@label}} type={{this._type}} ...attributes {{on \"click\" this.buttonClicked}}>\n  {{#if (has-block)}}\n    {{yield}}\n  {{else}}\n    {{@label}}\n  {{/if}}\n</button>", {
      strictMode: true,
      scope: () => ({
        on
      })
    }), this);
  }
}

export { EsButtonComponent as default };
//# sourceMappingURL=es-button.js.map
