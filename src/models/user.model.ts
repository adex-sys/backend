import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/database";

interface UserAttributes {
   id: string;
   username: string;
   password?: string;
   email: string;
   createdAt?: Date;
   updatedAt?: Date;
   onboarded?: boolean
   linkedinUrl?: string;
   preferredRole?: string;
   skills?: string[]
}

export interface UserCreationAttributes
   extends Optional<
      UserAttributes,
      "id" | "createdAt" | "updatedAt"
   > { }

export class User
   extends Model<UserAttributes, UserCreationAttributes>
   implements UserAttributes {
   declare id: string;

   declare username: string;

   declare password: string;

   declare email: string;

   declare readonly createdAt: Date;

   declare readonly updatedAt: Date;
   declare onboarded: boolean;
   declare linkedinUrl?: string;
   declare preferredRole?: string;
   declare skills?: string[];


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
      onboarded: {
         type: DataTypes.BOOLEAN,
         defaultValue: false,
         allowNull: false
      },
      linkedinUrl: {
         type: DataTypes.STRING,

      },
      preferredRole: {
         type: DataTypes.STRING,
      },
      skills: {
         type: DataTypes.ARRAY(DataTypes.STRING),

      },
   },
   {
      sequelize,
      modelName: "User",
      tableName: "Users",
      timestamps: true,
   }
);