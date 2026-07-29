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
export interface CartItemType extends FurnitureAttributes {
   userId: string;
}

export class CartItem extends Model<CartItemType> implements CartItemType {
   declare id: string;
   declare userId: string;

   declare name: string;
   declare description?: string;
   declare tag: string;
   declare category: string;
   declare images: string[];
   declare accent: string;
   declare price: number;
}

CartItem.init(
   {
      id: {
         type: DataTypes.UUID,
         primaryKey: true,
         defaultValue: DataTypes.UUIDV4,
      },

      name: {
         type: DataTypes.STRING,
         allowNull: false,
      },

      description: {
         type: DataTypes.TEXT,
      },

      tag: {
         type: DataTypes.STRING,
         allowNull: false,
      },

      category: {
         type: DataTypes.STRING,
         allowNull: false,
      },

      images: {
         type: DataTypes.ARRAY(DataTypes.STRING),
         allowNull: false,
      },

      accent: {
         type: DataTypes.STRING,
         allowNull: false,
      },

      price: {
         type: DataTypes.FLOAT,
         allowNull: false,
      },

      userId: {
         type: DataTypes.UUID,
         allowNull: false,
         references: {
            model: "Users",
            key: "id",
         },
      },
   },
   {
      sequelize,
      modelName: "CartItem",
      tableName: "CartItems",
   }
);