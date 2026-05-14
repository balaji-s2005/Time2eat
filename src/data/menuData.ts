import idlyImage from "@/assets/idly.jpg";
import dosaImage from "@/assets/dosa.jpg";
import pooriImage from "@/assets/poori.jpg";
import vadaImage from "@/assets/vada.jpg";
import pongalImage from "@/assets/pongal.jpg";
import coffeeImage from "@/assets/coffee.jpg";
import teaImage from "@/assets/tea.jpg";
import sweetsImage from "@/assets/sweets.jpg";
import snacksImage from "@/assets/snacks.jpg";
import biscuitsImage from "@/assets/biscuits.jpg";
import chocolateImage from "@/assets/chocolate.jpg";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const menuItems: MenuItem[] = [
  // Breakfast Items
  {
    id: "idly",
    name: "Idly",
    price: 40,
    image: idlyImage,
    category: "Breakfast",
    description: "Soft steamed rice cakes served with chutney and sambar",
  },
  {
    id: "dosa",
    name: "Dosa",
    price: 60,
    image: dosaImage,
    category: "Breakfast",
    description: "Crispy golden crepe made from fermented rice batter",
  },
  {
    id: "poori",
    name: "Poori",
    price: 50,
    image: pooriImage,
    category: "Breakfast",
    description: "Deep-fried puffed bread with potato curry",
  },
  {
    id: "vada",
    name: "Vada",
    price: 35,
    image: vadaImage,
    category: "Breakfast",
    description: "Crispy lentil donuts with coconut chutney",
  },
  {
    id: "pongal",
    name: "Pongal",
    price: 55,
    image: pongalImage,
    category: "Breakfast",
    description: "Savory rice and lentil dish with ghee and spices",
  },
  // Beverages
  {
    id: "coffee",
    name: "Coffee",
    price: 25,
    image: coffeeImage,
    category: "Beverages",
    description: "Authentic South Indian filter coffee",
  },
  {
    id: "tea",
    name: "Tea",
    price: 20,
    image: teaImage,
    category: "Beverages",
    description: "Hot masala chai with aromatic spices",
  },
  // Snacks & Sweets
  {
    id: "sweets",
    name: "Sweets",
    price: 80,
    image: sweetsImage,
    category: "Sweets",
    description: "Assorted traditional Indian sweets",
  },
  {
    id: "snacks",
    name: "Snacks",
    price: 45,
    image: snacksImage,
    category: "Snacks",
    description: "Crispy savory snacks and mixtures",
  },
  {
    id: "biscuits",
    name: "Biscuits",
    price: 30,
    image: biscuitsImage,
    category: "Snacks",
    description: "Fresh baked biscuits and cookies",
  },
  {
    id: "chocolate",
    name: "Chocolate",
    price: 50,
    image: chocolateImage,
    category: "Sweets",
    description: "Premium chocolate bars and treats",
  },
];

export const categories = [
  "All",
  "Breakfast",
  "Beverages",
  "Snacks",
  "Sweets",
];
