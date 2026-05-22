const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getHostsService = async (filters) => {
  const { name } = filters;
  return await prisma.host.findMany({
    where: {
      ...(name && { name: { contains: name } }) 
    }
  });
};

const getHostByIdService = async (id) => {
  return await prisma.host.findUnique({ where: { id } });
};

const createHostService = async (hostData) => {
  return await prisma.host.create({ data: hostData });
};

const updateHostService = async (id, hostData) => {
  return await prisma.host.update({ where: { id }, data: hostData });
};

const deleteHostService = async (id) => {
  return await prisma.host.delete({ where: { id } });
};

module.exports = { getHostsService, getHostByIdService, createHostService, updateHostService, deleteHostService };