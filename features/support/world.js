const { World, setWorldConstructor } = require('@cucumber/cucumber');
const { request } = require('playwright');

class PetStoreWorld extends World {
  async createApiContext() {
    const baseURL = (
      process.env.PETSTORE_BASE_URL || 'https://petstore.swagger.io/v2'
    ).replace(/\/+$/, '') + '/';

    this.api = await request.newContext({
      baseURL,
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });
  }

  async disposeApiContext() {
    if (this.api) {
      await this.api.dispose();
    }
  }
}

setWorldConstructor(PetStoreWorld);