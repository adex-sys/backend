   import { DataTypes, Model } from "sequelize";
   import { sequelize } from "../config/database";

   interface FurnitureAttributes {
      id?: string | number;
      name: string;
      description?: string;
      tag: string;
      category: string;
      images: string[];
      accent: string;
      price: number
   }

   export class Furniture
      extends Model<FurnitureAttributes>
      implements FurnitureAttributes {
      declare id: string | number;
      declare name: string;
      declare description: string;
      declare images: string[];
      declare tag: string;
      declare category: string;
      declare accent: string;
      declare price: number;

   }

   Furniture.init(
      {
         id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
         },

         name: {
            type: DataTypes.STRING,
            allowNull: false,
         },

         description: {
            type: DataTypes.TEXT,
            allowNull: true,
         },
         accent: {
            type: DataTypes.TEXT,
            allowNull: true,
         },
         tag: {
            type: DataTypes.STRING,
            allowNull: false,
         },
         category: {
            type: DataTypes.STRING,
            allowNull: false,
         },
         price: {
            type: DataTypes.DECIMAL,
            allowNull: false,
         },
         images: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            allowNull: true,
         },
      },
      {
         sequelize,
         modelName: "Furniture",
         tableName: "Furniture",
         timestamps: true,
      }
   );
