import Component from '@glimmer/component';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class EsFooterHelpComponent extends Component {
  get linkUrl() {
    return this.args.contributeLink || 'https://github.com/ember-learn/ember-website';
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-whitespace-for-layout --}}\n<div class=\"footer-help\">\n  <p class=\"container py-1\">\n\n    If you want help you can contact us by\n    <a href=\"mailto:help@emberjs.com?subject=Help\">email</a>, open an\n    <a href=\"{{this.linkUrl}}/issues/new\"> issue</a>, or get realtime help\n    by joining the\n    <a href=\"https://discord.gg/emberjs\">Ember Discord</a>.\n\n  </p>\n</div>", {
      strictMode: true
    }), this);
  }
}

export { EsFooterHelpComponent as default };
//# sourceMappingURL=es-footer-help.js.map
