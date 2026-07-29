import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface UserAttributes {
   id?: string;
   username: string;
   password: string;
   email: string;

}



export class User
   extends Model<UserAttributes>
   implements UserAttributes {
   declare id: string;

   declare username: string;

   declare password: string;

   declare email: string;




}

User.init(
   {
      id: {
         type: DataTypes.UUID,
         defaultValue: DataTypes.UUIDV4,
         primaryKey: true,
      },

      username: {
         type: DataTypes.STRING,
         allowNull: false,
      },

      email: {
         type: DataTypes.STRING,
         allowNull: false,
         unique: true,
      },

      password: {
         type: DataTypes.STRING,
         allowNull: true,
      },

   },
   {
      sequelize,
      modelName: "User",
      tableName: "Users",
      timestamps: true,
   }
);