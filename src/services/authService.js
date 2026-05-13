const demoUsers = [
  {
    name: "Student Demo",
    email: "student@lms.com",
    password: "student123",
    role: "student",
  },
  {
    name: "Admin Demo",
    email: "admin@lms.com",
    password: "admin123",
    role: "admin",
  },
];

const usersKey = "lmsUsers";
const currentUserKey = "lmsUser";

const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
};

export const getCurrentUser = () => readJson(currentUserKey, null);

export const getUsers = () => [
  ...demoUsers,
  ...readJson(usersKey, []),
];

export const loginUser = ({ email, password, role }) => {
  const user = getUsers().find(
    (item) =>
      item.email === email &&
      item.password === password &&
      item.role === role
  );

  if (!user) {
    return null;
  }

  localStorage.setItem(currentUserKey, JSON.stringify(user));
  return user;
};

export const signupUser = (newUser) => {
  const existingUsers = readJson(usersKey, []);
  const emailExists = getUsers().some(
    (user) => user.email === newUser.email
  );

  if (emailExists) {
    return {
      ok: false,
      message: "An account with this email already exists.",
    };
  }

  localStorage.setItem(
    usersKey,
    JSON.stringify([...existingUsers, newUser])
  );

  return {
    ok: true,
    message: "Signup successful. Please login.",
  };
};

export const logoutUser = () => {
  localStorage.removeItem(currentUserKey);
};
