/**
 * Simulates an asynchronous login request.
 * @param {string} username
 * @param {string} password
 * @returns {Promise<{ success: boolean, token?: string, user?: object, message: string }>}
 */
async function dummyLoginChangedAgain(username, password) {
  // Mock user database
  const MOCK_USER = {
    id: 1,
    username: "admin",
    password: "password123",
    name: "Demo User",
    role: "admin",
  };

  // Simulate network delay (800ms)
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Basic input validation
  if (!username || !password) {
    return {
      success: false,
      message: "Username and password are required.",
    };
  }

  // Credential check
  if (username === MOCK_USER.username && password === MOCK_USER.password) {
    return {
      success: true,
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy-payload.signature",
      user: {
        id: MOCK_USER.id,
        username: MOCK_USER.username,
        name: MOCK_USER.name,
        role: MOCK_USER.role,
      },
      message: "Login successful.",
    };
  }

  return {
    success: false,
    message: "Invalid username or password.",
  };
}

// Example usage:
(async () => {
  const response = await dummyLogin("admin", "password123");
  console.log(response);
})();
