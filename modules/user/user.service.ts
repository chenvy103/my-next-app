import userRepository from './user.repository';

// ----------------------------------------------------------------------

async function getUsers() {
  return await userRepository.getUsers()
}

// ----------------------------------------------------------------------

const userService = {
  getUsers,
}

export default userService;