import { readFileSync } from 'node:fs';
import path from 'node:path';
import { faker } from '@faker-js/faker';

const testDataDirectory = path.resolve(__dirname, '..', 'testdata');

export function loadTestData(relativePath) {
  if (typeof relativePath !== 'string' || path.isAbsolute(relativePath)) {
    throw new TypeError('Test data path must be a relative path inside testdata/.');
  }

  const filePath = path.resolve(testDataDirectory, relativePath);
  const relativeFilePath = path.relative(testDataDirectory, filePath);
  if (
    relativeFilePath === '..' ||
    relativeFilePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeFilePath)
  ) {
    throw new Error('Test data path must resolve inside testdata/.');
  }

  return JSON.parse(readFileSync(filePath, 'utf8'));
}

export function createEmployeeData(overrides = {}) {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    ...overrides,
  };
}

export function createUniqueName(prefix) {
  if (typeof prefix !== 'string' || !prefix.trim()) {
    throw new TypeError('A non-empty prefix is required to create a unique name.');
  }

  return `${prefix.trim()} ${faker.string.alphanumeric(8)}`;
}
