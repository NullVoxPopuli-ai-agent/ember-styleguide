import Component from '@glimmer/component';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';

const tomsterImage = new URL('../assets/images/mascots/tomster.png', import.meta.url).href;
const zoeyImage = new URL('../assets/images/mascots/zoey.png', import.meta.url).href;
const Mascots = {
  tomster: {
    image: tomsterImage,
    name: 'Tomster'
  },
  zoey: {
    image: zoeyImage,
    name: 'Zoey'
  }
};
function randomMascot() {
  let mascotKeys = Object.keys(Mascots);
  let randomIndex = Math.floor(Math.random() * Math.floor(mascotKeys.length));
  return Mascots[mascotKeys[randomIndex]];
}
class EsNoteComponent extends Component {
  constructor() {
    super(...arguments);
    if (this.args.mascot) {
      this.mascot = Mascots[this.args.mascot];
    } else {
      this.mascot = randomMascot();
    }
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- template-lint-disable no-redundant-role --}}\n<div class=\"cta\" ...attributes>\n  <div class=\"cta-note\">\n    <div class=\"cta-note-body\">\n      <div class=\"cta-note-heading\" data-test-es-note-heading>{{this.mascot.name}} says...</div>\n      <div class=\"cta-note-message\">{{yield}}</div>\n    </div>\n    <img src={{this.mascot.image}} role=\"presentation\" alt />\n  </div>\n</div>", {
      strictMode: true
    }), this);
  }
}

export { EsNoteComponent as default };
//# sourceMappingURL=es-note.js.map
