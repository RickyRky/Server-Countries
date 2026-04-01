const {DataTypes} = require("sequelize")

module.exports = ((sequelize)=>{
    sequelize.define(
        'Country',
        {
            id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true,
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            flag: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            continent: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            capital: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            subregion: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            area: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            population: {
                type: DataTypes.INTEGER,
                allowNull: true,
            }
        }
    )
})