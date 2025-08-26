module.exports = {
    // Indicates which environment Jest should use
    testEnvironment: 'node', // or 'jsdom' for browser-like environment
    
    // The glob patterns Jest uses to detect test files
    testMatch: [
      '<rootDir>/src/**/__tests__/**/*.[jt]s?(x)',
      '<rootDir>/src/**/?(*.)+(spec|test).[jt]s?(x)',
    ],
    
    // Directories Jest should ignore
    testPathIgnorePatterns: [
      '/node_modules/',
    ],
  };
  