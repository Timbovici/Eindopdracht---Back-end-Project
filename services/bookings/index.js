const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getBookingsService = async (filters) => {
  const { userId } = filters;
  
  return await prisma.booking.findMany({
    where: {
      ...(userId && { userId }) 
    }
  });
};

const getBookingByIdService = async (id) => {
  return await prisma.booking.findUnique({ where: { id } });
};

const createBookingService = async (bookingData) => {
  return await prisma.booking.create({ data: bookingData });
};

const updateBookingService = async (id, bookingData) => {
  return await prisma.booking.update({ where: { id }, data: bookingData });
};

const deleteBookingService = async (id) => {
  return await prisma.booking.delete({ where: { id } });
};

module.exports = { 
  getBookingsService, 
  getBookingByIdService, 
  createBookingService, 
  updateBookingService, 
  deleteBookingService 
};