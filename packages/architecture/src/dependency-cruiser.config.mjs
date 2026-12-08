import picomatch from 'picomatch';

/**
@param {string} glob
*/
export function globToRegex(glob) {
  return picomatch.makeRe(glob).source;
}

const testFiles = globToRegex('src/**/*.test.*');

/**
@satisfies {import("dependency-cruiser").IConfiguration}
*/
const config = {
  extends: 'dependency-cruiser/configs/recommended-strict',
  forbidden: [
    {
      comment: 'Non-test modules must not depend on test modules.',
      from: { pathNot: testFiles },
      name: 'not-to-test',
      severity: 'error',
      to: { path: testFiles },
    },
  ],
};

export default config;
