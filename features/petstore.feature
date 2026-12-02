Feature: Pet Store find pets by status API

  Background:
    Given the Pet Store endpoint is "pet/findByStatus"

  @smoke @positive
  Scenario: Find available pets
    When I request pets with status "available"
    Then the response status is 200
    And the response content type includes "application/json"
    And the response body is an array
    And every returned pet has status "available"

  @smoke @positive
  Scenario: Find pending pets
    When I request pets with status "pending"
    Then the response status is 200
    And the response content type includes "application/json"
    And the response body is an array
    And every returned pet has status "pending"

  @smoke @negative
  Scenario: Handle pets request without a status parameter
    When I request pets without a status parameter
    Then the response status is 200 or 400
    And the response body is an array or object

  @regression @positive
  Scenario: Find sold pets
    When I request pets with status "sold"
    Then the response status is 200
    And the response content type includes "application/json"
    And the response body is an array
    And every returned pet has status "sold"

  @regression @positive
  Scenario: Find pets using multiple status values
    When I request pets with status "available,pending"
    Then the response status is 200
    And the response content type includes "application/json"
    And the response body is an array

  @regression
  Scenario: Return no pets for an unsupported status value
    When I request pets with status "unknown-status"
    Then the response status is 200
    And the response body is an empty array