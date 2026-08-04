export const loginData = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },

  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    errorMessage:
      'Sorry, this user has been locked out.',
  },

  invalidUsername: {
    username: 'invalid_user',
    password: 'secret_sauce',
    errorMessage:
      'Username and password do not match any user in this service',
  },

  invalidPassword: {
    username: 'standard_user',
    password: 'wrong_password',
    errorMessage:
      'Username and password do not match any user in this service',
  },

  emptyUsername: {
    username: '',
    password: 'secret_sauce',
    errorMessage:
      'Username is required',
  },

  emptyPassword: {
    username: 'standard_user',
    password: '',
    errorMessage:
      'Password is required',
  },

  emptyCredentials: {
    username: '',
    password: '',
    errorMessage:
      'Username is required',
  },
};

export const negativeLoginTests = [
  {
    name: 'Locked Out User',
    data: loginData.lockedOutUser,
  },

  {
    name: 'Invalid Username',
    data: loginData.invalidUsername,
  },

  {
    name: 'Invalid Password',
    data: loginData.invalidPassword,
  },

  {
    name: 'Empty Username',
    data: loginData.emptyUsername,
  },

  {
    name: 'Empty Password',
    data: loginData.emptyPassword,
  },

  {
    name: 'Empty Credentials',
    data: loginData.emptyCredentials,
  },
];