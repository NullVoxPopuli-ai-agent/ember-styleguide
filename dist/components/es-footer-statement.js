import Component from '@glimmer/component';
import EsIconComponent from './es-icon.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class EsFooterStatementComponent extends Component {
  constructor() {
    super(...arguments);
    this.currentYear = new Date().getUTCFullYear();
  }
  static {
    setComponentTemplate(precompileTemplate("<div class=\"footer-statement\">\n  <p class=\"footer-copyright container py-1\">\n    &copy; Copyright\n    {{this.currentYear}}\n    -\n    <a href=\"https://www.tilde.io/\" class=\"footer-copyright\">Tilde Inc.</a>\n    <br />\n    {{@tagline}}\n    {{#if @contributeLink}}\n      <br />\n      <a href={{@contributeLink}}>Contribute to this page\n        <EsIcon @icon=\"external-link\" /></a>\n    {{/if}}\n  </p>\n</div>", {
      strictMode: true,
      scope: () => ({
        EsIcon: EsIconComponent
      })
    }), this);
  }
}

export { EsFooterStatementComponent as default };
//# sourceMappingURL=es-footer-statement.js.map
