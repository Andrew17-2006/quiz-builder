const { Quiz } = require("./Quiz");
const { Question } = require("./Question");
const { AnswerOption } = require("./AnswerOption");

Quiz.hasMany(Question);
Question.belongsTo(Quiz);

Question.hasMany(AnswerOption);
AnswerOption.belongsTo(Question);

module.exports = { Quiz, Question, AnswerOption };