import { test, expect } from '@playwright/test';

const API_VERSION = '1';

test.describe('Employees API Tests', () => {

  test('should get all employees', async ({ request }) => {
    const response = await request.get(`/api/v${API_VERSION}/employees`);
    expect(response.status()).toBe(200);

    const employees = await response.json();
    expect(Array.isArray(employees)).toBeTruthy();
  });

  test('should create a new employee', async ({ request }) => {
    const newEmployee = {
      name: 'Test Employee',
      email: 'test@email.com',
      phoneNumber: '+591-4-1234567',
      documentId: '12345678',
      company: 'Test Company',
      maxFixedAmount: 15000.0,
    };

    const response = await request.post(`/api/v${API_VERSION}/employees`, {
      data: newEmployee,
    });

    expect(response.status()).toBe(201);

    const createdEmployee = await response.json();
    expect(createdEmployee.name).toBe(newEmployee.name);
    expect(createdEmployee.id).toBeDefined();
  });

  test('should update an employee', async ({ request }) => {
    // 1. Crear empleado
    const createResponse = await request.post(`/api/v${API_VERSION}/employees`, {
      data: {
        name: 'Employee To Update',
        email: 'old@email.com',
        phoneNumber: '+591-4-7654321',
        documentId: '87654321',
        company: 'Old Company',
        maxFixedAmount: 8000.0,
      },
    });
    expect(createResponse.status()).toBe(201);
    const employee = await createResponse.json();

    // 2. Actualizar empleado
    const updateResponse = await request.put(
      `/api/v${API_VERSION}/employees/${employee.id}`,
      {
        data: {
          ...employee,
          name: 'Updated Employee',
          company: 'New Company',
        },
      }
    );

    // 3. PUT devuelve 204 No Content
    expect(updateResponse.status()).toBe(204);

    // 4. GET para comprobar actualización
    const getResponse = await request.get(
      `/api/v${API_VERSION}/employees/${employee.id}`
    );
    expect(getResponse.status()).toBe(200);
    const updated = await getResponse.json();
    expect(updated.name).toBe('Updated Employee');
    expect(updated.company).toBe('New Company');
  });

  test('should delete an employee', async ({ request }) => {
    // 1. Crear empleado
    const createResponse = await request.post(`/api/v${API_VERSION}/employees`, {
      data: {
        name: 'Employee To Delete',
        email: 'delete@email.com',
        phoneNumber: '+591-4-1111111',
        documentId: '11223344',
        company: 'Delete Company',
        maxFixedAmount: 5000.0,
      },
    });
    expect(createResponse.status()).toBe(201);
    const employee = await createResponse.json();

    // 2. Eliminar empleado
    const deleteResponse = await request.delete(
      `/api/v${API_VERSION}/employees/${employee.id}`
    );
    expect(deleteResponse.status()).toBe(204);

    // 3. GET debe dar 404
    const getResponse = await request.get(
      `/api/v${API_VERSION}/employees/${employee.id}`
    );
    expect(getResponse.status()).toBe(404);
  });
});
