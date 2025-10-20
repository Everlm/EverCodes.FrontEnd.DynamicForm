export interface User {
  name: string;
  phonenumber: string;
  username: string;
  email: string;
  password: string;
  role: '' | 'admin' | 'user' | 'guest';
}

export const createEmptyUser = (): User => ({
  name: '',
  phonenumber: '',
  username: '',
  email: '',
  password: '',
  role: '',
});
