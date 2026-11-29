import Component from '@glimmer/component';
import EsFooterContributions from './es-footer-contributions.js';
import EsFooterHelpComponent from './es-footer-help.js';
import EsFooterInfo from './es-footer-info.js';
import EsFooterStatementComponent from './es-footer-statement.js';
import { socialLinks, contributorLinks, tagline, infoLinks } from '../constants/es-footer.js';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

class EsFooterComponent extends Component {
  get socialLinks() {
    if (this.args.socialLinks) {
      return this.args.socialLinks;
    }
    return socialLinks;
  }
  get contributorLinks() {
    if (this.args.contributorLinks) {
      return this.args.contributorLinks;
    }
    return contributorLinks;
  }
  get tagline() {
    if (this.args.tagline) {
      return this.args.tagline;
    }
    return tagline;
  }
  get currentYear() {
    return new Date().getUTCFullYear();
  }
  get infoLinks() {
    if (this.args && this.args.infoLinks) {
      return this.args.infoLinks;
    }
    return infoLinks;
  }
  static {
    setComponentTemplate(precompileTemplate("<footer class=\"es-footer\" ...attributes>\n  {{!--\n    Pass footer properties to support\n    <EsFooter @infoLinks={{someOtherLinks}} />\n  --}}\n  <EsFooterInfo @infoLinks={{this.infoLinks}} @socialLinks={{this.socialLinks}} />\n\n  <EsFooterHelp @contributeLink={{@contributeLink}} />\n  <EsFooterStatement @tagline={{this.tagline}} @contributeLink={{@contributeLink}} />\n\n  <hr class=\"footer-spacer container py-0 my-3\" />\n\n  <EsFooterContributions @contributorLinks={{this.contributorLinks}} />\n</footer>", {
      strictMode: true,
      scope: () => ({
        EsFooterInfo,
        EsFooterHelp: EsFooterHelpComponent,
        EsFooterStatement: EsFooterStatementComponent,
        EsFooterContributions
      })
    }), this);
  }
}

export { EsFooterComponent as default };
//# sourceMappingURL=es-footer.js.map
