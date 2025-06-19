const prisma = require('../../config/prismaClient');

async function createDebate(data){
    return await prisma.debates.create({data});
}

async function getDebateById(debateId){
    return await prisma.debates.findUnique({
        where: {id: debateId},
        include: {
          statements: true,
          participants: true,
          votes: true,
          supports: true,
        }
    })
}

async function updateDebate(debateId,data){
    const updateDebate = await prisma.debates.update({
        where : {id: debateId},
        data
    })
    return updateDebate;

}

async function deleteDebate(debateId){
    const deletedDebate = await prisma.debates.delete({
        where: {id: debateId}
    })
    return deletedDebate;
}

async function addStatementData(debateId,statementdata){
    const createStatement = await prisma.debate_statements.create({
        data:{
            content: statementdata.content,
             debateId
        }
    })
    return createStatement;
}

async function updateStatement(statementId,data){
    const updateStatement = await prisma.debate_statements.update({
         where: {id:statementId},
         data
    })
    return updateStatement;
}

async function deleteStatement(statementId){
    const deleteStatement = await prisma.debate_statements.delete({
        where: {id: statementId}
    })
    return deleteStatement;
}

async function getAnalyticDebate(debateId){
  const votes = await prisma.debate_votes.count({ 
  where: { debateId } });
  const participants = await prisma.debate_participants.count({
  where: { debateId } });
  const statements = await prisma.debate_statements.count({
  where: { debateId } });
  return { votes, participants, statements };
}

module.exports = {
    createDebate,
    getDebateById,
    updateDebate,
    deleteDebate,
    addStatementData,
    updateStatement,
    deleteStatement,
    getAnalyticDebate,
};