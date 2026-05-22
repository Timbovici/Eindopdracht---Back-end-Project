const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getPropertiesService = async (filters) => {
  const { location, pricePerNight, amenities } = filters;
  
  return await prisma.property.findMany({
    where: {
      ...(location && { location: { contains: location } }),
      ...(pricePerNight && { pricePerNight: parseFloat(pricePerNight) }), 
      ...(amenities && { amenities: { contains: amenities } })
    }
  });
};

const getPropertyByIdService = async (id) => {
  return await prisma.property.findUnique({ where: { id } });
};

const createPropertyService = async (propertyData) => {
  return await prisma.property.create({ data: propertyData });
};

const updatePropertyService = async (id, propertyData) => {
  return await prisma.property.update({ where: { id }, data: propertyData });
};

const deletePropertyService = async (id) => {
  return await prisma.property.delete({ where: { id } });
};

module.exports = { 
  getPropertiesService, 
  getPropertyByIdService, 
  createPropertyService, 
  updatePropertyService, 
  deletePropertyService 
};