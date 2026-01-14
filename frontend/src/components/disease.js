export const diseaseData = {
  "Apple___Apple_scab": {
    symptoms: ["Olive-green or brown velvety spots on leaves", "Leaves may become distorted", "Dark sunken lesions on fruits"],
    treatment: {
      immediate: ["Remove and destroy infected leaves and fruit"],
      organic: ["Spray with neem oil or sulfur-based fungicide", "Use compost tea as a foliar spray"],
      preventive: ["Plant resistant apple varieties", "Ensure good air circulation", "Prune overcrowded branches"]
    },
    riskFactors: ["Cool and wet spring weather", "Dense foliage"]
  },
  "Apple___Black_rot": {
    symptoms: ["Brown circular leaf spots with purple margins", "Fruit rot with concentric rings", "Canker formation on branches"],
    treatment: {
      immediate: ["Prune out cankered branches", "Remove infected fruits"],
      organic: ["Apply copper-based fungicide", "Use neem oil sprays"],
      preventive: ["Practice crop rotation", "Sanitize pruning tools"]
    },
    riskFactors: ["Warm and humid weather", "Infected plant debris nearby"]
  },
  "Apple___Cedar_apple_rust": {
    symptoms: ["Bright orange spots on leaves", "Spiky orange growths on fruits", "Leaf yellowing and premature drop"],
    treatment: {
      immediate: ["Remove galls from nearby cedar trees"],
      organic: ["Apply sulfur or copper fungicide"],
      preventive: ["Avoid planting apple trees near cedar trees", "Choose resistant varieties"]
    },
    riskFactors: ["Presence of cedar or juniper trees", "Moist spring conditions"]
  },
  "Apple___healthy": {
    symptoms: ["Leaves are green and shiny", "Fruits are firm and spot-free"],
    treatment: { immediate: [], organic: [], preventive: ["Maintain proper watering and fertilization"] },
    riskFactors: []
  },
  "Blueberry___healthy": {
    symptoms: ["Green leaves without spots", "Berries are plump and blue"],
    treatment: { immediate: [], organic: [], preventive: ["Maintain acidic soil", "Ensure proper irrigation"] },
    riskFactors: []
  },
  "Cherry_(including_sour)___Powdery_mildew": {
    symptoms: ["White powdery coating on leaves", "Leaf curling", "Reduced fruit quality"],
    treatment: {
      immediate: ["Remove infected leaves"],
      organic: ["Spray neem oil or potassium bicarbonate"],
      preventive: ["Improve airflow", "Avoid overhead watering"]
    },
    riskFactors: ["Warm, dry climates", "Overcrowded trees"]
  },
  "Cherry_(including_sour)___healthy": {
    symptoms: ["Green, healthy foliage", "Normal fruit set"],
    treatment: { immediate: [], organic: [], preventive: ["Maintain tree health with balanced nutrients"] },
    riskFactors: []
  },
  "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
    symptoms: ["Gray to tan rectangular lesions on leaves", "Premature death of leaf tissue"],
    treatment: {
      immediate: ["Remove infected debris"],
      organic: ["Apply neem oil", "Use resistant hybrids"],
      preventive: ["Crop rotation", "Balanced fertilization"]
    },
    riskFactors: ["High humidity", "Continuous corn planting"]
  },
  "Corn_(maize)___Common_rust": {
    symptoms: ["Reddish-brown pustules on leaves", "Leaf tissue death around pustules"],
    treatment: { immediate: ["Remove infected leaves"], organic: ["Use sulfur sprays"], preventive: ["Plant resistant hybrids"] },
    riskFactors: ["Cool, moist weather", "Susceptible hybrids"]
  },
  "Corn_(maize)___Northern_Leaf_Blight": {
    symptoms: ["Long gray-green lesions on leaves", "Lesions turn tan as they age"],
    treatment: { immediate: ["Remove and destroy crop debris"], organic: ["Neem oil sprays"], preventive: ["Crop rotation", "Resistant hybrids"] },
    riskFactors: ["High humidity", "Monoculture planting"]
  },
  "Corn_(maize)___healthy": { symptoms: ["Green leaves with no lesions", "Healthy ears"], treatment: { immediate: [], organic: [], preventive: ["Maintain good soil fertility"] }, riskFactors: [] },
  "Grape___Black_rot": { symptoms: ["Circular brown spots on leaves", "Shriveled black fruits (mummies)"], treatment: { immediate: ["Remove and destroy infected fruit mummies"], organic: ["Apply copper fungicide"], preventive: ["Ensure airflow by pruning"] }, riskFactors: ["Warm, humid conditions", "Infected plant debris"] },
  "Grape___Esca_(Black_Measles)": { symptoms: ["Tiger-striped leaf patterns", "Dark streaks in wood", "Shriveled berries"], treatment: { immediate: ["Prune infected wood"], organic: ["Use biocontrol agents like Trichoderma"], preventive: ["Avoid pruning in wet conditions"] }, riskFactors: ["Old vines", "Poor vineyard management"] },
  "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": { symptoms: ["Angular brown spots on leaves", "Premature leaf drop"], treatment: { immediate: ["Remove infected leaves"], organic: ["Copper fungicide sprays"], preventive: ["Proper canopy management"] }, riskFactors: ["Wet weather", "Overhead irrigation"] },
  "Grape___healthy": { symptoms: ["Leaves green and full", "No fruit shriveling"], treatment: { immediate: [], organic: [], preventive: ["Balanced irrigation", "Regular pruning"] }, riskFactors: [] },
  "Orange___Haunglongbing_(Citrus_greening)": { symptoms: ["Yellow mottled leaves", "Green misshapen fruits", "Twig dieback"], treatment: { immediate: ["Remove infected trees"], organic: ["Use insecticidal soap against psyllids"], preventive: ["Control citrus psyllid vector", "Use resistant rootstock"] }, riskFactors: ["Presence of citrus psyllids", "Warm climate"] },
  "Peach___Bacterial_spot": { symptoms: ["Dark spots on leaves and fruits", "Cracked fruit skin"], treatment: { immediate: ["Remove infected leaves and fruit"], organic: ["Apply copper sprays"], preventive: ["Plant resistant cultivars"] }, riskFactors: ["Wet, warm weather", "Infected plant material"] },
  "Peach___healthy": { symptoms: ["Healthy leaves and fruits"], treatment: { immediate: [], organic: [], preventive: ["Good orchard sanitation"] }, riskFactors: [] },
  "Pepper,_bell___Bacterial_spot": { symptoms: ["Dark water-soaked spots on leaves", "Lesions on fruit skin"], treatment: { immediate: ["Remove infected fruit"], organic: ["Copper fungicide sprays"], preventive: ["Resistant varieties", "Avoid overhead irrigation"] }, riskFactors: ["Warm, moist climate", "Seed-borne infection"] },
  "Pepper,_bell___healthy": { symptoms: ["Green leaves, no lesions", "Fruits firm and smooth"], treatment: { immediate: [], organic: [], preventive: ["Maintain balanced fertilization"] }, riskFactors: [] },
  "Potato___Early_blight": { symptoms: ["Dark spots on older leaves", "Leaf yellowing"], treatment: { immediate: ["Remove infected leaves"], organic: ["Copper-based fungicide"], preventive: ["Crop rotation", "Avoid overhead irrigation"] }, riskFactors: ["Cool, wet weather", "Dense canopy"] },
  "Potato___Late_blight": { symptoms: ["Brown lesions on leaves", "Water-soaked spots on stems", "Rotting tubers"], treatment: { immediate: ["Remove infected plants"], organic: ["Copper sprays"], preventive: ["Use certified seed tubers", "Avoid wet foliage"] }, riskFactors: ["Cool and humid climate", "Irrigation splash"] },
  "Potato___healthy": { symptoms: ["Green leaves", "Healthy tubers"], treatment: { immediate: [], organic: [], preventive: ["Good soil management"] }, riskFactors: [] },
  "Raspberry___healthy": { symptoms: ["Green leaves", "Healthy canes and fruits"], treatment: { immediate: [], organic: [], preventive: ["Prune dead canes", "Proper irrigation"] }, riskFactors: [] },
  "Soybean___healthy": { symptoms: ["Leaves green and full", "Pods intact"], treatment: { immediate: [], organic: [], preventive: ["Balanced fertilization", "Monitor pests"] }, riskFactors: [] },
  "Squash___Powdery_mildew": { symptoms: ["White powdery spots on leaves and stems"], treatment: { immediate: ["Remove heavily infected leaves"], organic: ["Apply neem oil or potassium bicarbonate"], preventive: ["Ensure good airflow", "Avoid overcrowding"] }, riskFactors: ["Warm days and cool nights", "Poor air circulation"] },
  "Strawberry___Leaf_scorch": { symptoms: ["Small reddish-brown lesions on leaf edges", "Leaf wilting"], treatment: { immediate: ["Remove infected leaves"], organic: ["Apply copper fungicide"], preventive: ["Avoid overhead watering", "Plant resistant varieties"] }, riskFactors: ["Warm, humid weather", "Dense foliage"] },
  "Strawberry___healthy": { symptoms: ["Green leaves", "Healthy berries"], treatment: { immediate: [], organic: [], preventive: ["Maintain soil fertility", "Good irrigation"] }, riskFactors: [] },
  "Tomato___Bacterial_spot": { symptoms: ["Small dark spots on leaves and fruits"], treatment: { immediate: ["Remove infected fruits"], organic: ["Copper sprays"], preventive: ["Resistant cultivars", "Avoid overhead watering"] }, riskFactors: ["Warm, wet climate", "Seed-borne infection"] },
  "Tomato___Early_blight": { symptoms: ["Dark spots with concentric rings on older leaves"], treatment: { immediate: ["Remove infected leaves"], organic: ["Copper fungicide"], preventive: ["Crop rotation", "Resistant varieties"] }, riskFactors: ["Cool, wet weather", "Dense canopy"] },
  "Tomato___Late_blight": { symptoms: ["Large brown lesions on leaves", "Rotting fruit"], treatment: { immediate: ["Remove infected plants"], organic: ["Copper sprays"], preventive: ["Avoid overhead watering", "Use certified seeds"] }, riskFactors: ["Cool, wet weather", "High humidity"] },
  "Tomato___Leaf_Mold": { symptoms: ["Yellow spots on upper leaves", "Moldy growth on underside"], treatment: { immediate: ["Remove infected leaves"], organic: ["Sulfur sprays"], preventive: ["Good ventilation", "Avoid overhead watering"] }, riskFactors: ["High humidity", "Poor airflow"] },
  "Tomato___Septoria_leaf_spot": { symptoms: ["Small circular spots with gray centers on leaves"], treatment: { immediate: ["Remove infected leaves"], organic: ["Copper sprays"], preventive: ["Crop rotation", "Avoid wet foliage"] }, riskFactors: ["Warm, wet weather", "Dense foliage"] },
  "Tomato___Spider_mites Two-spotted_spider_mite": { symptoms: ["Yellow speckling on leaves", "Webbing on leaf underside"], treatment: { immediate: ["Wash leaves with water"], organic: ["Insecticidal soap"], preventive: ["Encourage predatory insects", "Maintain proper irrigation"] }, riskFactors: ["Hot, dry conditions", "Dusty environment"] },
  "Tomato___Target_Spot": { symptoms: ["Target-shaped spots on leaves"], treatment: { immediate: ["Remove infected leaves"], organic: ["Copper sprays"], preventive: ["Crop rotation", "Avoid wet leaves"] }, riskFactors: ["Warm, humid weather", "Dense canopy"] },
  "Tomato___Tomato_Yellow_Leaf_Curl_Virus": { symptoms: ["Yellowing and curling of leaves", "Stunted growth"], treatment: { immediate: ["Remove infected plants"], organic: [], preventive: ["Control whitefly vectors", "Use resistant varieties"] }, riskFactors: ["Whitefly infestation", "Warm climate"] },
  "Tomato___Tomato_mosaic_virus": { symptoms: ["Mosaic pattern on leaves", "Leaf distortion"], treatment: { immediate: ["Remove infected plants"], organic: [], preventive: ["Avoid contact with infected plants", "Use virus-free seeds"] }, riskFactors: ["Contaminated tools", "Infected seeds"] },
  "Tomato___healthy": { symptoms: ["Green leaves", "Healthy fruits"], treatment: { immediate: [], organic: [], preventive: ["Maintain good irrigation", "Proper fertilization"] }, riskFactors: [] }
};
export default diseaseData;