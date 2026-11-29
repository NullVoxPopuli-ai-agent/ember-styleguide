import { buildTask } from 'ember-concurrency/async-arrow-runtime';
import Service, { service } from '@ember/service';
import { htmlSafe } from '@ember/template';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { rawTimeout } from 'ember-concurrency';
import { buildWaiter } from '@ember/test-waiters';
import { g, i, n } from 'decorator-transforms/runtime';

const SPEED = 200;
let waiter = buildWaiter('progress-bar');
class ProgressService extends Service {
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  count = 0;
  progress = 0;
  static {
    g(this.prototype, "_style", [tracked], function () {
      return '';
    });
  }
  #_style = (i(this, "_style"), void 0);
  constructor() {
    super(...arguments);
    this.router.on('routeWillChange', this.onRouteWillChange);
    this.router.on('routeDidChange', this.onRouteDidChange);
  }
  willDestroy() {
    this.router.off('routeWillChange', this.onRouteWillChange);
    this.router.off('routeDidChange', this.onRouteDidChange);
    super.willDestroy(...arguments);
  }
  get style() {
    return htmlSafe(this._style);
  }
  async onRouteWillChange() {
    this.updateTask.perform();
  }
  static {
    n(this.prototype, "onRouteWillChange", [action]);
  }
  onRouteDidChange() {
    this.updateTask.cancelAll();
  }
  static {
    n(this.prototype, "onRouteDidChange", [action]);
  }
  updateTask = buildTask(() => ({
    context: this,
    generator: function* () {
      let token = waiter.beginAsync();
      this.progress = 0;
      this._style = `width: 0%`;
      try {
        while (true) {
          yield rawTimeout(SPEED);
          let currentAmount;
          if (this.progress >= 0 && this.progress < 0.2) {
            currentAmount = 0.1;
          } else if (this.progress >= 0.2 && this.progress < 0.5) {
            currentAmount = 0.04;
          } else if (this.progress >= 0.5 && this.progress < 0.8) {
            currentAmount = 0.02;
          } else if (this.progress >= 0.8 && this.progress < 0.99) {
            currentAmount = 0.005;
          } else {
            currentAmount = 0;
          }
          this.progress += currentAmount;
          if (this.progress > 0.998) {
            this.progress = 0.998;
          }
          this._style = `transition: width ${SPEED}ms linear; width: ${this.progress * 100}%`;
        }
      } finally {
        this._style = `transition: width ${SPEED}ms linear; width: 100%`;
        yield rawTimeout(SPEED);
        this._style = `transition: opacity ${SPEED * 2}ms linear; width: 100%; opacity: 0`;
        waiter.endAsync(token);
      }
    }
  }), {
    drop: true
  }, "updateTask", null);
}

export { ProgressService as default };
//# sourceMappingURL=progress.js.map
