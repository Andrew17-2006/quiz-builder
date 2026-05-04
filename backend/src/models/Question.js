const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Question = sequelize.define("Question", {
  text: DataTypes.STRING,
  type: DataTypes.STRING,
});

module.exports = { Question };