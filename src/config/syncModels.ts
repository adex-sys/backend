import { CartItem } from "../models/cart.model";
import { User } from "../models/user.model";
import { sequelize } from "./database";

export const syncModels = async () => {
   try {
      await sequelize.sync({ alter: true });
      console.log("All models synchronized successfully.");
   } catch (error) {
      console.error("Error syncing models:", error);
   }
};

User.hasMany(CartItem, {
   foreignKey: "userId",
   as: "cart",
});

CartItem.belongsTo(User, {
   foreignKey: "userId",
   as: "user",
});