const { Before, After } = require('@cucumber/cucumber');

Before(async function () {
  await this.createApiContext();
});

After(async function () {
  await this.disposeApiContext();
});