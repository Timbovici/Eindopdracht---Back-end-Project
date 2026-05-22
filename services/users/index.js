const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getUsersService = async (filters) => {
  const { username, email } = filters;
  return await prisma.user.findMany({
    where: {
      ...(username && { username }),
      ...(email && { email })
    },

    select: { id: true, username: true, name: true, email: true, phoneNumber: true, pictureUrl: true }
  });
};

const getUserByIdService = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
    select: { id: true, username: true, name: true, email: true, phoneNumber: true, pictureUrl: true }
  });
};

const createUserService = async (userData) => {
  return await prisma.user.create({ data: userData });
};

const updateUserService = async (id, userData) => {
  return await prisma.user.update({ where: { id }, data: userData });
};

const deleteUserService = async (id) => {
  return await prisma.user.delete({ where: { id } });
};

module.exports = { getUsersService, getUserByIdService, createUserService, updateUserService, deleteUserService };