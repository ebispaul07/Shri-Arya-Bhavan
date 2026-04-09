import idlyImg from '../assets/idly.png';
import dosaImg from '../assets/dosa.png';
import gobiImg from '../assets/gobi.png';
import biryaniImg from '../assets/biryani.png';
import coffeeImg from '../assets/coffee.png';
import thaliImg from '../assets/thali.png';
import tikkaImg from '../assets/tikka.png';
import tiffinImg from '../assets/tiffin.png';
import vadaImg from '../assets/vada.png';
import pongalImg from '../assets/pongal.png';
import pooriImg from '../assets/poori.png';
import plainDosaImg from '../assets/plain_dosa.png';
import oothappamImg from '../assets/oothappam.png';
import manchurianImg from '../assets/manchurian.png';
import springRollImg from '../assets/spring_roll.png';
import teaImg from '../assets/tea.png';
import gheeSambarIdlyImg from '../assets/ghee_sambar_idly.png';
import gheeRoastImg from '../assets/ghee_roast.png';
import gheePodiDosaImg from '../assets/ghee_podi_dosa.png';
import butterMasalaDosaImg from '../assets/butter_masala_dosa.png';
import cashewOothappamImg from '../assets/cashew_oothappam.png';
import chillyMushroomImg from '../assets/chilly_mushroom.png';
import frenchFriesImg from '../assets/french_fries.png';
import paneerButterMasalaImg from '../assets/paneer_butter_masala.png';
import dhallTadkaImg from '../assets/dhall_tadka.png';
import kadaiMushroomImg from '../assets/kadai_mushroom.png';
import butterNaanImg from '../assets/butter_naan.png';
import garlicNaanImg from '../assets/garlic_naan.png';
import hotBadamMilkImg from '../assets/hot_badam_milk.png';
import lemonTeaImg from '../assets/lemon_tea.png';

export const menuData = {
  "Breakfast": [
    { name: "Idly", price: "₹38.00", image: idlyImg },
    { name: "Vada", price: "₹22.00", image: vadaImg },
    { name: "Poori", price: "₹90.00", image: pooriImg },
    { name: "Ghee Pongal", price: "₹80.00", image: pongalImg },
    { name: "Spl. Mini Tiffin", price: "₹99.00", highlight: true, image: tiffinImg },
    { name: "Ghee Sambar Idly", price: "₹100.00", image: gheeSambarIdlyImg },
  ],
  "Dosa & Oothappam": [
    { name: "Plain Dosa", price: "₹70.00", image: plainDosaImg },
    { name: "Masala Dosa", price: "₹90.00", image: dosaImg },
    { name: "Ghee Roast", price: "₹95.00", highlight: true, image: gheeRoastImg },
    { name: "Ghee Podi Dosa", price: "₹110.00", image: gheePodiDosaImg },
    { name: "Butter Masala Dosa", price: "₹130.00", image: butterMasalaDosaImg },
    { name: "Onion Oothappam", price: "₹110.00", image: oothappamImg },
    { name: "Cashew Oothappam", price: "₹130.00", image: cashewOothappamImg },
  ],
  "Starters": [
    { name: "Gobi 65", price: "₹130.00", image: gobiImg },
    { name: "Paneer Manchurian", price: "₹180.00", image: manchurianImg },
    { name: "Chilly Mushroom", price: "₹180.00", image: chillyMushroomImg },
    { name: "Veg Spring Roll", price: "₹30.00", image: springRollImg },
    { name: "French Fries", price: "₹110.00", image: frenchFriesImg },
  ],
  "Main Course": [
    { name: "Arya Bhavan Meals", price: "₹140.00", highlight: true, image: thaliImg },
    { name: "Veg Dum Biryani", price: "₹110.00", image: biryaniImg },
    { name: "Paneer Butter Masala", price: "₹180.00", image: paneerButterMasalaImg },
    { name: "Dhall Tadka", price: "₹120.00", image: dhallTadkaImg },
    { name: "Kadai Mushroom", price: "₹190.00", image: kadaiMushroomImg },
    { name: "Butter Naan", price: "₹60.00", image: butterNaanImg },
    { name: "Garlic Naan", price: "₹70.00", image: garlicNaanImg },
  ],
  "Beverages": [
    { name: "Filter Coffee", price: "₹28.00", highlight: true, image: coffeeImg },
    { name: "Tea", price: "₹20.00", image: teaImg },
    { name: "Hot Badam Milk", price: "₹40.00", image: hotBadamMilkImg },
    { name: "Lemon Tea", price: "₹23.00", image: lemonTeaImg },
  ]
};
