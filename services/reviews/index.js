const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getReviewsService = async () => {
  return await prisma.review.findMany();
};

const getReviewByIdService = async (id) => {
  return await prisma.review.findUnique({ where: { id } });
};

const createReviewService = async (reviewData) => {
  return await prisma.review.create({ data: reviewData });
};

const updateReviewService = async (id, reviewData) => {
  return await prisma.review.update({ where: { id }, data: reviewData });
};

const deleteReviewService = async (id) => {
  return await prisma.review.delete({ where: { id } });
};

module.exports = { 
  getReviewsService, 
  getReviewByIdService, 
  createReviewService, 
  updateReviewService, 
  deleteReviewService 
};