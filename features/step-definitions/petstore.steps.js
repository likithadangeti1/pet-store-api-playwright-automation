const assert = require('node:assert/strict');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('the Pet Store endpoint is {string}', function (endpoint) {
  this.endpoint = endpoint;
});

When('I request pets with status {string}', async function (status) {
  this.response = await this.api.get(this.endpoint, {
    params: { status },
  });
});

When('I request pets without a status parameter', async function () {
  this.response = await this.api.get(this.endpoint);
});

Then('the response status is {int}', function (expectedStatus) {
  assert.equal(this.response.status(), expectedStatus);
});

Then('the response status is {int} or {int}', function (firstStatus, secondStatus) {
  assert.ok(
    [firstStatus, secondStatus].includes(this.response.status()),
    `Expected response status ${firstStatus} or ${secondStatus}, got ${this.response.status()}`
  );
});

Then('the response content type includes {string}', function (expectedContentType) {
  const contentType = this.response.headers()['content-type'] || '';
  assert.ok(
    contentType.includes(expectedContentType),
    `Expected content-type to include "${expectedContentType}", got "${contentType}"`
  );
});

Then('the response body is an array', async function () {
  this.pets = await this.response.json();
  assert.ok(Array.isArray(this.pets), 'Expected the response body to be an array');
});

Then('the response body is an array or object', async function () {
  const body = await this.response.json();
  assert.ok(
    Array.isArray(body) || (body !== null && typeof body === 'object'),
    'Expected the response body to be an array or object'
  );
});

Then('the response body is an empty array', async function () {
  const pets = await this.response.json();
  assert.ok(Array.isArray(pets), 'Expected the response body to be an array');
  assert.equal(pets.length, 0, 'Expected no pets to match the status');
});

Then('every returned pet has status {string}', function (expectedStatus) {
  assert.ok(Array.isArray(this.pets), 'Parse the response array before checking pet statuses');

  for (const pet of this.pets) {
    assert.equal(pet.status, expectedStatus);
  }
});