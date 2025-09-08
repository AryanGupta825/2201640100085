interface RegisterPayload {
  email: string;
  name: string;
  mobileNo: string;
  githubUsername: string;
  rollNo: string;
  accessCode: string;
}

interface AuthPayload extends RegisterPayload {
  clientID: string;
  clientSecret: string;
}

export async function registerUser(data: RegisterPayload) {
  const response = await fetch('http://20.244.56.144/evaluation-service/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function authenticateUser(data: AuthPayload) {
  const response = await fetch('http://20.244.56.144/evaluation-service/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}
