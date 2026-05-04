const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const AnswerOption = sequelize.define("AnswerOption", {
  text: DataTypes.STRING,
  isCorrect: DataTypes.BOOLEAN,
});

module.exports = { AnswerOption };