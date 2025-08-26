import ferrous_scrap_image from '../images/ferrous_scrap_image.png'
import stainless_steel_scrap_image from '../images/stainless_steel_scrap_image.png'
import copper_scrap_image from '../images/copper_scrap_image.png'
import aluminum_scrap_image from '../images/aluminum_scrap_image.png'
import gold_nuggets_image from '../images/gold_nuggets_image.png';
import lead_scrap_image from '../images/lead_scrap_image.png'
import coffee_image from '../images/coffee_image.png';
import black_matpe_image from '../images/black_matpe_image.png';
import red_kidney_beans_image from '../images/red_kidney_beans_image.png';
import toor_whole_image from '../images/toor_whole_image.png';
import corn_feed_image from '../images/corn_feed_image.png';
import soybean_image from '../images/soybean_image.png';
import cocoa_image from '../images/cocoa_image.png';
import copra_image from '../images/copra_image.png';

const productData = [

  {
    id: 1,
    product_url: 'Ferrous',
    title: 'Ferrous',
    image: ferrous_scrap_image,
    paragraph: 'Ferrous refers to recyclable iron and steel that is generated from manufacturing processes and discarded steel products.',
    Main_element: 'Iron, Carbon, Manganese, Silicon, Sulfur, Phosphorus.',
    sizes_detail: 'Available in various grades including HMS 1 & 2, shredded, and mixed. Sizes range from small pieces to heavy steel structures.',
    packing_detail: 'Packaged loose in 20 ft. containers or bulk in vessel.'
  },
  {
    id: 2,
    product_url: 'Stainless-Steel',
    title: 'Stainless Steel',
    image: stainless_steel_scrap_image,
    paragraph: 'Stainless steel includes various grades of steel that contain chromium, nickel, and other alloying elements, suitable for recycling.',
    Main_element: 'Iron, Chromium, Nickel, Molybdenum, Carbon, Manganese, Silicon, Phosphorus, Sulfur.',
    sizes_detail: 'Available in forms such as 304, 316, and other stainless steel grades. Sizes range from small chips to large sheets and structural components.',
    packing_detail: 'Packed in bundles or in containers depending on customer specifications.'
  },
  {
    id: 3,
    product_url: 'Copper',
    title: 'Copper',
    image: copper_scrap_image,
    paragraph: 'Copper consists of various grades of copper, including wire, pipe, and sheet, suitable for recycling into new copper products.',
    Main_element: 'Copper, with small amounts of iron, sulfur, and oxygen.',
    sizes_detail: 'Available in forms such as bare bright copper, #1 copper wire, and mixed copper. Sizes vary from fine wires to thick copper bars.',
    packing_detail: 'Packaged in bundles, coils, or as per customer requirements to ensure safe handling and transportation.'
  },
  {
    id: 4,
    product_url: 'Aluminum',
    title: 'Aluminum',
    image: aluminum_scrap_image,
    paragraph: 'Aluminum includes various grades of aluminum, such as extrusions, cans, and castings, suitable for recycling into new aluminum products.',
    Main_element: 'Aluminum, with small amounts of silicon, iron, copper, and other elements.',
    sizes_detail: 'Available in forms like aluminum extrusions, UBC (used beverage cans), and cast aluminum. Sizes range from small pieces to large structural components.',
    packing_detail: 'Packed in bales, bundles, or loose as per customer specifications, ensuring efficient shipping and handling.'
  },
  {
    id: 5,
    product_url: 'Gold-Nuggets',
    title: 'Gold Nuggets',
    image: gold_nuggets_image,
    paragraph: 'Gold nuggets are naturally occurring pieces of native gold typically found in rivers and streams.',
    Main_element: 'Gold, with trace amounts of silver, copper, and other metals.',
    sizes_detail: 'Available in various sizes and shapes as found naturally. Sizes can range from small flakes to larger nuggets.',
    packing_detail: 'Packed securely and safely ensuring protection during transport by air.'
  },
  {
    id: 6,
    product_url: 'Lead',
    title: 'Lead',
    image: lead_scrap_image,
    paragraph: 'Lead includes various forms of recycled lead, such as battery, lead sheets, and lead-based alloys.',
    Main_element: 'Lead, with small amounts of antimony, calcium, and other trace elements.',
    sizes_detail: 'Available in forms like lead-acid batteries, lead sheets, and lead pipes. Sizes vary from small battery cells to large industrial sheets.',
    packing_detail: 'Packed in containers or as per customer requirements, ensuring safe handling and transportation of lead.'
  },
  {
      id: 7,
      product_url: 'Corn-Feed',
    title: "Corn Feed",
    image: corn_feed_image,
    paragraph: "Corn feed is widely used as animal feed and serves as an essential energy source in livestock diets, particularly for poultry, pigs, and cattle.",
    Main_element: 'Starch, Protein, Fiber, Fat, Moisture',
    sizes_detail: 'Available in crushed or whole kernel sizes, typically 2mm-5mm or as per customer requirement.',
    packing_detail: 'Packed in 25kg/50kg PP bags or bulk shipments as per customer requirement.',
  },
  {
    id: 8,
    product_url: 'Soybean',
    title: "Soybean",
    image: soybean_image,
    paragraph: "Soybeans are a major source of protein and oil. They are used in various food products and as animal feed. Soybeans are also utilized in industrial applications.",
    Main_element: 'Protein, Fat, Fiber, Moisture',
    sizes_detail: 'Whole or crushed soybeans, available in 3mm-6mm or as per customer requirement.',
    packing_detail: 'Packed in 25kg/50kg PP bags or bulk as per customer requirement.',
   
  },
  {
    id: 9,
    product_url: 'Cocoa',
    title: "Cocoa",
    image: cocoa_image,
    paragraph: "Cocoa beans are used to produce cocoa powder, cocoa butter, and chocolate. It is a key ingredient in the food industry, especially in confectionery.",
    Main_element: 'Theobromine, Caffeine, Fat, Protein, Moisture',
    sizes_detail: 'Available in raw beans or powdered form. Typical size ranges from 2mm-5mm.',
    packing_detail: 'Commonly packed in 25kg/50kg jute bags or as per customer requirement.',
    
  },
  {
    id: 10,
    product_url: 'Coffee',
    title: "Coffee",
    image: coffee_image,
    paragraph: `Arabica coffee, grown at elevations ranging from 1,000 to 2,000 meters above sea level. Premium single-origin coffees and blends commonly used by roasters and blenders to create medium to dark roast profiles.`,
    Main_element: 'Well-balanced acidity, medium to full body, with pronounced sweetness and distinct flavor notes. Sorted meticulously for uniformity and quality.',
    sizes_detail: 'High-quality Arabica beans with a mix of screen sizes (often around 17/18 screen size).',
    packing_detail: 'Commonly packed in 10/20kg bags. Available in various packaging sizes suitable for retail and wholesale distribution.'
  },
  
  {
    id: 11,
    product_url: 'Black-Matpe-Urad-Dal',
    title: "Black Matpe (Urad Dal)",
    image: black_matpe_image,
    paragraph: "Black Matpe, also known as Urad Dal, is a widely used pulse in Indian cuisine. It is rich in protein and used in a variety of dishes such as dal makhani and dosa batter.",
    Main_element: 'Protein, Fiber, Carbohydrates, Calcium, Iron',
    sizes_detail: 'Available in whole or split form, typically 2mm-5mm in size.',
    packing_detail: 'Packed in 25kg/50kg PP bags or as per customer requirement.',
  
  }, 
  {
    id: 12,
    product_url: 'Red-Kidney-Beans',
    title: "Red Kidney Beans",
    image: red_kidney_beans_image,
    paragraph: "Red Kidney Beans are a popular legume known for their distinct shape and flavor. They are rich in protein, fiber, and various essential nutrients and are commonly used in dishes such as chili and stews.",
    Main_element: 'Protein, Fiber, Carbohydrates, Potassium, Iron',
    sizes_detail: 'Available in whole form, typically 6mm-8mm in size.',
    packing_detail: 'Packed in 25kg/50kg PP bags or as per customer requirement.',

  },
  {
    id: 13,
    product_url: 'Toor-Whole-Pigeon-Peas',
    title: "Toor Whole (Pigeon Peas)",
    image: toor_whole_image,
    paragraph: "Toor Whole, or Pigeon Peas, is a staple pulse in many regions, especially in South Asia. It is high in protein and often used to make dal, soups, and stews.",
    Main_element: 'Protein, Fiber, Carbohydrates, Calcium, Iron, Vitamin B',
    sizes_detail: 'Available in whole or split form, typically 4mm-6mm in size.',
    packing_detail: 'Packed in 25kg/50kg PP bags or as per customer requirement.',

  },
  {
    id: 14,
    product_url: 'Copra',
    title: "Copra",
    image: copra_image,
    paragraph: "Copra is the dried kernel of the coconut, used to extract coconut oil. It is also used in livestock feed due to its high-fat content.",
    Main_element: 'Fat, Protein, Moisture, Fiber',
    sizes_detail: 'Available in 0-30mm sizes or as per customer requirement.',
    packing_detail: 'Packed in 25kg/50kg PP bags or bulk as per customer requirement.',
  
  }
  
      

 
           
          
          
  ];
  
  export default productData;
  