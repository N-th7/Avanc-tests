import { test, expect } from '@playwright/test';

const API_VERSION = '1';

test.describe('Companies API Tests', () => {

  test('should get all companies', async ({ request }) => {
    const response = await request.get(`/api/v${API_VERSION}/companies`);
    expect(response.status()).toBe(200);
  });

  test('should create a new company', async ({ request }) => {
    const newCompany = {
      companyName: 'Test Company',
      taxIdNumber: '1234567890123',
      legalRepresentativeName: 'Test Rep',
      email: 'test@company.com',
      phoneNumber: '+591-4-1234567'
    };

    const response = await request.post(`/api/v${API_VERSION}/companies`, {
      data: newCompany
    });

    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created.id).toBeDefined();
  });

  test('should update a company', async ({ request }) => {
  const createResponse = await request.post(`/api/v${API_VERSION}/companies`, {
    data: {
      companyName: 'Company To Update',
      taxIdNumber: '9876543210000',
      legalRepresentativeName: 'Old Rep',
      email: 'old@company.com',
      phoneNumber: '+591-4-7654321'
    }
  });
  expect(createResponse.status()).toBe(201);
  const company = await createResponse.json();

  const updateResponse = await request.put(`/api/v${API_VERSION}/companies/${company.id}`, {
    data: {
      ...company,
      companyName: 'Updated Company',
      legalRepresentativeName: 'New Rep'
    }
  });

  expect(updateResponse.status()).toBe(204);

  const getResponse = await request.get(`/api/v${API_VERSION}/companies/${company.id}`);
  expect(getResponse.status()).toBe(200);
  const updated = await getResponse.json();
  expect(updated.companyName).toBe('Updated Company');
  expect(updated.legalRepresentativeName).toBe('New Rep');
});


  test('should delete a company', async ({ request }) => {
    const createResponse = await request.post(`/api/v${API_VERSION}/companies`, {
      data: {
        companyName: 'Company To Delete',
        taxIdNumber: '5555555555555',
        legalRepresentativeName: 'Delete Rep',
        email: 'delete@company.com',
        phoneNumber: '+591-4-9999999'
      }
    });
    expect(createResponse.status()).toBe(201);
    const company = await createResponse.json();

    const deleteResponse = await request.delete(`/api/v${API_VERSION}/companies/${company.id}`);
    expect(deleteResponse.status()).toBe(204);

    const getResponse = await request.get(`/api/v${API_VERSION}/companies/${company.id}`);
    expect(getResponse.status()).toBe(404);
  });
});
