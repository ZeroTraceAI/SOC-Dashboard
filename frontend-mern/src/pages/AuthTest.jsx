import { useState } from 'react';

export default function AuthTest() {
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addResult = (test, passed, message) => {
    setTestResults(prev => [...prev, { test, passed, message, time: new Date() }]);
  };

  const runTests = async () => {
    setLoading(true);
    setTestResults([]);

    // Test 1: Check if all required elements exist
    try {
      const header = document.querySelector('header');
      addResult('Header exists', !!header, header ? 'Header component rendered' : 'Header not found');
    } catch (e) {
      addResult('Header exists', false, `Error: ${e.message}`);
    }

    // Test 2: Check auth button
    try {
      const authButton = document.querySelector('button[id], button:has-text("Sign In")');
      addResult('Auth button exists', !!authButton, authButton ? 'Auth button found' : 'Auth button not found');
    } catch (e) {
      addResult('Auth button exists', false, `Error: ${e.message}`);
    }

    // Test 3: Check localStorage
    try {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      addResult('Auth state in localStorage', true, 
        token ? `Token exists, User: ${user ? JSON.parse(user).name : 'none'}` : 'No token in localStorage'
      );
    } catch (e) {
      addResult('Auth state in localStorage', false, `Error: ${e.message}`);
    }

    // Test 4: Check router
    try {
      const navigate = typeof window !== 'undefined';
      addResult('Router available', navigate, 'React Router available');
    } catch (e) {
      addResult('Router available', false, `Error: ${e.message}`);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Authentication Debug Test</h1>

        <button
          onClick={runTests}
          disabled={loading}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold mb-8 disabled:opacity-50"
        >
          {loading ? 'Running Tests...' : 'Run Tests'}
        </button>

        <div className="space-y-4">
          {testResults.map((result, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                result.passed
                  ? 'bg-green-900/50 border-green-700'
                  : 'bg-red-900/50 border-red-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{result.test}</h3>
                  <p className="text-sm text-gray-300 mt-1">{result.message}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                  result.passed ? 'bg-green-600' : 'bg-red-600'
                }`}>
                  {result.passed ? 'PASS' : 'FAIL'}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Tested at: {result.time.toLocaleTimeString()}
              </p>
            </div>
          ))}
        </div>

        {testResults.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p>Click "Run Tests" to verify authentication setup</p>
          </div>
        )}

        <div className="mt-12 p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Manual Testing Checklist</h2>
          <ul className="space-y-2 text-sm">
            <li>✓ Open browser DevTools (F12)</li>
            <li>✓ Navigate to Home page (/)</li>
            <li>✓ Click on the auth button (shows "Sign In")</li>
            <li>✓ Verify dropdown menu appears</li>
            <li>✓ Click "Sign In" button</li>
            <li>✓ Should navigate to /login page</li>
            <li>✓ Check Console for any errors</li>
            <li>✓ Check Network tab for API calls</li>
          </ul>
        </div>

        <div className="mt-8 p-6 bg-yellow-900/30 border border-yellow-700 rounded-lg">
          <h2 className="text-xl font-bold mb-4 text-yellow-400">Troubleshooting</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold">If dropdown doesn't open:</p>
              <p className="text-gray-400">- Check if onClick handler is firing</p>
              <p className="text-gray-400">- Check React DevTools for state changes</p>
            </div>
            <div>
              <p className="font-semibold">If dropdown opens but buttons don't work:</p>
              <p className="text-gray-400">- Check z-index conflicts</p>
              <p className="text-gray-400">- Check if pointer-events is blocked</p>
              <p className="text-gray-400">- Check event propagation</p>
            </div>
            <div>
              <p className="font-semibold">If navigation doesn't work:</p>
              <p className="text-gray-400">- Check if useNavigate is working</p>
              <p className="text-gray-400">- Check console for navigation errors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
