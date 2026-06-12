export type ErrorTypeI = {
  message: string;
  status: number;
};

export const ErrorType = {
  NOT_REGISTERED: {
    message: 'User is not registered yet',
    status: 400,
  },
  ALREADY_HAVE_AN_ACCOUNT: {
    message: 'The user already have an account',
    status: 400,
  },
  WRONG_PASSWORD: {
    message: 'Wrong password',
    status: 400,
  },
  NOT_AUTHORIZED: {
    message: 'Not authorized',
    status: 401,
  },
  FORBIDDEN: {
    message: 'User has no access to this resource',
    status: 403,
  },
  ERROR_LOGGING_OUT: {
    message: 'Error logging out',
    status: 500,
  },
  ERROR_DELETING_NOTE: {
    message: 'Error deleting note',
    status: 400,
  },
  ERROR_FETCHING_NOTES: {
    message: 'Error deleting note',
    status: 400,
  },
  INTERNAL_SERVER_ERROR: {
    message: 'Internal server error',
    status: 500,
  },
};
