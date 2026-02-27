import { Comment } from './comment.model.js';

export const createCommentService = async (data, userId) => {
  const comment = await Comment.create({
    ...data,
    authorId: userId
  });

  return comment;
};

export const getCommentsByPublicationService = async (publicationId) => {
  return await Comment.findAll({
    where: { publicationId },
    order: [['created_at', 'DESC']]
  });
};

export const updateCommentService = async (id, userId, data) => {
  const comment = await Comment.findByPk(id);

  if (!comment) {
    throw new Error('Comentario no encontrado');
  }

  if (comment.authorId !== userId) {
    throw new Error('No autorizado');
  }

  await comment.update(data);
  return comment;
};

export const deleteCommentService = async (id, userId) => {
    const comment = await Comment.findByPk(id);

  if (!comment) {
    throw new Error('Comentario no encontrado');
  }

  if (comment.authorId !== userId) {
    throw new Error('No autorizado');
  }

    await comment.destroy();
    return comment;
};